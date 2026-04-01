import { sql } from '@vercel/postgres';
import { getProjectInfo } from '@/app/lib/data';

export async function POST(request: Request) {

    console.log("Received request to create sprint");
    let data;
    try {
        data = await request.json();
    } catch {
        return new Response(JSON.stringify({ error: "Invalid JSON body" }), { status: 400 });
    }
    const { projectTitle, sprintName, startDate, endDate } = data;
    if (!projectTitle || !sprintName || !startDate || !endDate) {
        return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
    }

     const projectInfo = await getProjectInfo(projectTitle);
       if (!projectInfo) {
           return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
       }

       const projectId = projectInfo.project_id;

    try { 
        const result = await sql`INSERT INTO sprint (sprint_name, start_date, end_date, project_id) VALUES (${sprintName}, ${startDate}, ${endDate}, ${projectId})`;
    }
    catch (error) {
        console.error("Error creating sprint:", error);
        return new Response(JSON.stringify({ error: 'Failed to create sprint', details: error instanceof Error ? error.message : String(error) }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 201 });
}