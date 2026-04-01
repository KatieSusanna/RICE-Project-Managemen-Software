import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
    const data = await request.json();
    const { projectTitle, sprintName, startDate, endDate } = data;
    if (!projectTitle || !sprintName || !startDate || !endDate) {
        return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
    }

    try { 
        const projectResult = await sql`SELECT id FROM projects WHERE title = ${projectTitle} LIMIT 1`;
        if (projectResult.rows.length === 0) {
            return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
        }
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }

    try { 
        const result = await sql`INSERT INTO sprints (sprint_name, start_date, end_date, project_id) VALUES (${sprintName}, ${startDate}, ${endDate}, (SELECT id FROM projects WHERE title = ${projectTitle} LIMIT 1))`;
    }
    catch (error) {
        console.error("Error creating sprint:", error);
        return new Response(JSON.stringify({ error: 'Failed to create sprint' }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 201 });
}