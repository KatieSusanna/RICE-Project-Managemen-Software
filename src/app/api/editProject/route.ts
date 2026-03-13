import { sql } from '@vercel/postgres';
import { auth } from '@/../auth';
import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
	const session = await auth();

	if (!session?.user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const { projectId, title, description } = await request.json();

		if (!projectId || !title?.trim() || !description?.trim()) {
			return NextResponse.json({ error: 'Project ID, title and description are required' }, { status: 400 });
		}

		const ownerCheck = await sql`
			SELECT 1
			FROM project_members
			WHERE project_id = ${projectId}
			AND user_id = ${Number(session.user.id)}
			AND role_id = 1
			LIMIT 1
		`;

		if (ownerCheck.rows.length === 0) {
			return NextResponse.json({ error: 'Only the project owner can edit this project' }, { status: 403 });
		}

		const result = await sql`
			UPDATE project
			SET project_title = ${title.trim()},
				project_description = ${description.trim()}
			WHERE project_id = ${projectId}
			RETURNING project_id
		`;

		if (result.rows.length === 0) {
			return NextResponse.json({ error: 'Project not found' }, { status: 404 });
		}

		return NextResponse.json({ message: 'Project updated successfully' }, { status: 200 });
	} catch (error) {
		const message = error instanceof Error ? error.message : 'Failed to update project';
		console.error('Error updating project:', message);
		return NextResponse.json({ error: message }, { status: 500 });
	}
}
