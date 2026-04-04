import { sql } from '@vercel/postgres';
import { getProjectInfo } from '@/app/lib/data';

export async function POST(request: Request) {

    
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

    // Get next sprint_number for this project
    let nextSprintNumber = 1;
    try {
        const nextNumRes = await sql`
            SELECT COALESCE(MAX(sprint_number), 0) + 1 AS next_sprint_number
            FROM sprint
            WHERE project_id = ${projectId}
        `;
        nextSprintNumber = nextNumRes.rows[0].next_sprint_number;
    } catch (error) {
        console.error("Error getting next sprint number:", error);
        return new Response(JSON.stringify({ error: 'Failed to get next sprint number', details: error instanceof Error ? error.message : String(error) }), { status: 500 });
    }

    try {
        const insertRes = await sql`
            INSERT INTO sprint (sprint_name, start_date, end_date, project_id, sprint_status_id, sprint_number)
            VALUES (${sprintName}, ${startDate}, ${endDate}, ${projectId}, 1, ${nextSprintNumber})
            RETURNING sprint_id, sprint_number
        `;
        return new Response(JSON.stringify({
            success: true,
            sprintId: insertRes.rows[0].sprint_id,
            sprintNumber: insertRes.rows[0].sprint_number
        }), { status: 201 });
    } catch (error) {
        console.error("Error creating sprint:", error);
        return new Response(JSON.stringify({ error: 'Failed to create sprint', details: error instanceof Error ? error.message : String(error) }), { status: 500 });
    }
}