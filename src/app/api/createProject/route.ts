import { sql } from '@vercel/postgres';

async function POST(request: Request) {
    const data = await request.json();

    const { projectTitle, projectDescription, teamMembers, reachDescription, impactDescription, confidenceDescription, effortDescription } = data;

    const existingProject = await sql `SELECT project_title FROM project WHERE project_title = ${projectTitle} LIMIT 1`;
    if (existingProject.rows.length > 0) {
        return new Response(JSON.stringify({ error: 'Project title already exists' }), { status: 400 });

    }

    
}