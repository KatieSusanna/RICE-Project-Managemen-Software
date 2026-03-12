import { auth } from '../../../../../auth';
import { getProjectOwner } from '@/app/lib/data';
import { getProjectInfo } from '@/app/lib/data';
import { NextResponse } from 'next/server';
import { ProjectInfo } from '@/app/project/[project_title]/types';


export async function GET(request: Request, { params }: { params: { projectTitle: string } }) {
    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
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

    

    console.log("Project owner ID:", projectOwnerID.id, "User ID:", userId);
        const isOwner = Number(projectOwnerID.id) === Number(userId);
    console.log("Is user the owner?", isOwner);

    const responseData: ProjectInfo = {
        id: projectInfo.project_id,
        title: projectInfo.project_title,
        description: projectInfo.project_description,
        isOwner: isOwner,
    };

    


    return NextResponse.json(responseData, { status: 200 });    
    









    


}
