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

    const projectId = projectInfo.project_id;



    const projectHistory = await sql `SELECT * FROM task_history JOIN tasks on task_history.task_id = tasks.task_id WHERE tasks.project_id = ${projectId} ORDER BY task_history.task_id, task_history.updated_at ASC`;

    


    const groupedHistory: Record<string, any[]> = {};
    for (const row of projectHistory.rows) {
        if (!groupedHistory[row.task_id]) groupedHistory[row.task_id] = [];
        groupedHistory[row.task_id].push(row);
    }

    console.log("Grouped project history by task:", groupedHistory);


    return new Response(JSON.stringify({ message: 'Project history fetched successfully', data: groupedHistory }), { status: 200 });

}