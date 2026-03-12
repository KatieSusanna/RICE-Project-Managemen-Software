import { auth } from '../../../../../auth';
import { getProjectOwner } from '@/app/lib/data';
import { getProjectInfo } from '@/app/lib/data';
import { NextResponse } from 'next/server';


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

    console.log("Project owner ID:", projectOwnerID.id);
    

    // console.log(await getProjectOwner(Number(userId)))



    return NextResponse.json({ message: 'Project info fetched successfully' }, { status: 200 });    









    


}
