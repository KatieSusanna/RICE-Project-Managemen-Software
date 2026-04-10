import { sql } from "@vercel/postgres";
import { getProjectInfo } from "@/app/lib/data";


export async function POST(request: Request) {
    console.log("Received request to fetch time in status data");
    const body = await request.json();
    const projectTitle = body.projectTitle;

    

    if (!projectTitle) {
        return new Response(JSON.stringify({ error: 'Missing projectTitle' }), { status: 400 });
    }

    const projectInfo = await getProjectInfo(projectTitle);

    if (!projectInfo) {
        return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
    }   

    const projectId = projectInfo.id;

    const projectHistory = await sql `SELECT task_history.* FROM task_history JOIN tasks ON task_history.task_id = tasks.task_id WHERE tasks.project_id = ${projectId} ORDER BY task_history.task_id, task_history.updated_at`;



    console.log("Fetched project history:", projectHistory.rows);


    return new Response(JSON.stringify({ message: 'Project history fetched successfully', data: projectHistory.rows }), { status: 200 });

}