import { db, sql } from '@vercel/postgres';
import { auth } from '@/../auth';


export async function POST(request: Request) {
    const data = await request.json();

    const session = await auth();

    if (!session?.user) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

 
     const userId = session.user.id;
     

    const { projectTitle, projectDescription, teamMembers, reachDescription, impactDescription, confidenceDescription, effortDescription } = data;

    if (!projectTitle.trim() || !projectDescription.trim() || !reachDescription.trim() || !impactDescription.trim() || !confidenceDescription.trim() || !effortDescription.trim()) {
        return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
    }

    try {
        const existingProject = await sql `SELECT project_title FROM project WHERE project_title = ${projectTitle} LIMIT 1`;
        if (existingProject.rows.length > 0) {
            return new Response(JSON.stringify({ error: 'Project title already exists' }), { status: 400 });
        }
    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to check for existing project' }), { status: 500 });
    }
    let projectId: number;

    const client = await db.connect();
    await client.sql`BEGIN`;



    try {
        const result = await client.sql`INSERT INTO project (project_title, project_description, project_status) VALUES (${projectTitle}, ${projectDescription}, 1) RETURNING project_id`;
        projectId = result.rows[0].project_id;
        
    } catch (error) {
        await client.sql`ROLLBACK`;
        client.release();
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to create project' }), { status: 500 });
    }

    
// Inserting team members
    try {
        await Promise.all(
            teamMembers.map(async (member: string) => {
                await client.sql`INSERT INTO project_members (project_id, user_id, role_id) VALUES (${projectId}, ${member}, 2)`;
            })
        );
    } catch (error) {
        await client.sql`ROLLBACK`;
        client.release();
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to add team member' }), { status: 500 });
    }


//Inserting project owner 
        try {
            await client.sql `INSERT INTO project_members (project_id, user_id, role_id) VALUES (${projectId}, ${userId}, 1)`;
        } catch (error) {
            await client.sql`ROLLBACK`;
            client.release();
            console.error('Database error:', error);
            return new Response(JSON.stringify({ error: 'Failed to add project owner as team member' }), { status: 500 });
        }

        try { 
            await client.sql `INSERT INTO project_value_metrics (project_id, metric_id, metric_description) VALUES (${projectId}, 1, ${reachDescription})`;
            await client.sql `INSERT INTO project_value_metrics (project_id, metric_id, metric_description) VALUES (${projectId}, 2, ${impactDescription})`;
            await client.sql `INSERT INTO project_value_metrics (project_id, metric_id, metric_description) VALUES (${projectId}, 3, ${confidenceDescription})`;
            await client.sql `INSERT INTO project_value_metrics (project_id, metric_id, metric_description) VALUES (${projectId}, 4, ${effortDescription})`;
        } catch (error) {
            await client.sql`ROLLBACK`;
            client.release();
            console.error('Database error:', error);
            return new Response(JSON.stringify({ error: 'Failed to create project value metrics' }), { status: 500 });
        }


    await client.sql`COMMIT`;
    client.release();



    return new Response(JSON.stringify({ success: true }), { status: 201 });
}