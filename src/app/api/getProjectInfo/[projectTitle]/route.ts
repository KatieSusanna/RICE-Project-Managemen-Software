import { auth } from '../../../../../auth';
import { getProjectOwner } from '@/app/lib/data';
import { getProjectInfo } from '@/app/lib/data';
import { NextRequest, NextResponse } from 'next/server';
import { ProjectInfo } from '@/app/project/[project_title]/types';
import { sql } from '@vercel/postgres';


export async function GET(
    request: NextRequest,
    context: { params: Promise<{ projectTitle: string }> }
) {
    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
    const { params } = context;
    const { projectTitle: encodedTitle } = await params;
    const projectTitle = decodeURIComponent(encodedTitle);
    const projectInfo = await getProjectInfo(projectTitle);
    console.log("Project info fetched for title:", projectTitle, projectInfo);

    if (!projectInfo) {
        return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const projectOwnerID = await getProjectOwner(projectInfo.project_id);

    if (!projectOwnerID) {
        return NextResponse.json({ error: 'Project owner not found' }, { status: 404 });
    }

    const isOwner = Number(projectOwnerID.id) === Number(userId);
    const projectMembers = await sql`
        SELECT user_id
        FROM project_members
        WHERE project_id = ${projectInfo.project_id}
        AND role_id = 2
    `;

    const responseData: ProjectInfo = {
        id: projectInfo.project_id,
        title: projectInfo.project_title,
        description: projectInfo.project_description,
        teamMembers: projectMembers.rows.map((row) => Number(row.user_id)),
        isOwner: isOwner,
    };

    return NextResponse.json(responseData, { status: 200 });    
    









    


}
