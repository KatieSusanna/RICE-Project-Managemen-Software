import { db, sql } from '@vercel/postgres';
import { auth } from '@/../auth';
import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
	const session = await auth();

	if (!session?.user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	const currentUserId = Number(session.user.id);

	try {
		const { projectId, title, description, teamMembers = [] } = await request.json();

		if (!projectId || !title?.trim() || !description?.trim()) {
			return NextResponse.json({ error: 'Project ID, title and description are required' }, { status: 400 });
		}

		if (!Array.isArray(teamMembers)) {
			return NextResponse.json({ error: 'teamMembers must be an array' }, { status: 400 });
		}

		const normalizedTeamMembers = [
			...new Set(
				teamMembers
					.map((member) => Number(member))
					.filter((member) => Number.isFinite(member) && member > 0)
			),
		].filter((member) => member !== currentUserId);

		const ownerCheck = await sql`
			SELECT 1
			FROM project_members
			WHERE project_id = ${projectId}
			AND user_id = ${currentUserId}
			AND role_id = 1
			LIMIT 1
		`;

		if (ownerCheck.rows.length === 0) {
			return NextResponse.json({ error: 'Only the project owner can edit this project' }, { status: 403 });
		}

		const client = await db.connect();
		await client.sql`BEGIN`;

		const result = await client.sql`
				UPDATE project
				SET project_title = ${title.trim()},
					project_description = ${description.trim()}
				WHERE project_id = ${projectId}
				RETURNING project_id
			`;

		if (result.rows.length === 0) {
			await client.sql`ROLLBACK`;
			client.release();
			return NextResponse.json({ error: 'Project not found' }, { status: 404 });
		}

		await client.sql`
			DELETE FROM project_members
			WHERE project_id = ${projectId}
			AND role_id = 2
		`;

		for (const memberId of normalizedTeamMembers) {
			await client.sql`
				INSERT INTO project_members (project_id, user_id, role_id)
				VALUES (${projectId}, ${memberId}, 2)
			`;
		}

		await client.sql`COMMIT`;
		client.release();

		return NextResponse.json({ message: 'Project updated successfully' }, { status: 200 });
	} catch (error) {
		const message = error instanceof Error ? error.message : 'Failed to update project';
		console.error('Error updating project:', message);
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
