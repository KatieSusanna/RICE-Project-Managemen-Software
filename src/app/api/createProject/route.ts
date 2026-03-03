import { sql } from '@vercel/postgres';


export async function POST(request: Request) {
    const data = await request.json();

    console.log('Received data:', data);

    const { projectTitle, projectDescription, teamMembers, reachDescription, impactDescription, confidenceDescription, effortDescription } = data;

    if (!projectTitle || !projectDescription) {
        return new Response(JSON.stringify({ error: 'Project title and description are required' }), { status: 400 });
    }

    const existingProject = await sql `SELECT project_title FROM project WHERE project_title = ${projectTitle} LIMIT 1`;
    if (existingProject.rows.length > 0) {
        return new Response(JSON.stringify({ error: 'Project title already exists' }), { status: 400 });
    }

    let projectId: number;
    try {
        const result = await sql`INSERT INTO project (project_title, project_description, project_status) VALUES (${projectTitle}, ${projectDescription}, 1) RETURNING project_id`;
        projectId = result.rows[0].project_id;
        console.log('Created project with ID:', projectId);
    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to create project' }), { status: 500 });
    }

    console.log('Received team members:', teamMembers);

    teamMembers.forEach(async (member: string) => {
        try {
            await sql `INSERT INTO project_members (project_id, user_id, role_id) VALUES (${projectId}, ${member}, 2)`;
        } catch (error) {
            console.error('Database error:', error);
            return new Response(JSON.stringify({ error: 'Failed to add team member' }), { status: 500 });
        }
    });



    return new Response(JSON.stringify({ success: true }), { status: 201 });
}