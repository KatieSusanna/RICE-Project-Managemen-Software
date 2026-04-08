import { sql } from '@vercel/postgres';
import { getProjectInfo } from "@/app/lib/data"

export async function POST(request: Request) {
console.log("Received request to fetch effort vs impact data");

    const body = await request.json();
    const projectTitle = body.projectTitle;
    console.log("Project title from request:", projectTitle);
  if (!projectTitle) {
    return new Response(JSON.stringify({ error: 'Missing projectTitle' }), { status: 400 });
  }

    let projectInfo;
    let projectId;

    try {
        projectInfo = await getProjectInfo(projectTitle);
        if (!projectInfo) {
            return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
        }
        projectId = projectInfo.project_id;

        const project_history = await sql`SELECT * FROM task_history JOIN tasks ON task_history.task_id = tasks.task_id WHERE project_id = ${projectId}`;
        console.log("Fetched project history from database:", project_history.rows);
        return new Response(JSON.stringify({ projectHistory: project_history.rows }), { status: 200 });
    } catch (error) {
        console.error('API error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }
}