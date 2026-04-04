import {sql }  from '@vercel/postgres';
import { getProjectInfo } from "@/app/lib/data"
import { getLatestSprintNumber } from "@/app/lib/data";
import { getSprintInfo } from "@/app/lib/data";

export async function POST(request: Request) {
    let project_title;
    try {
        const body = await request.json();
        project_title = body.projectTitle;
    } catch {
        return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
    }

    console.log("Received request to end sprint for project:", project_title);

    if (!project_title) {
        return new Response(JSON.stringify({ error: 'Missing projectTitle in body' }), { status: 400 });
    }

    try { 
        const projectInfo = await getProjectInfo(project_title);
        if (!projectInfo) {
            return new Response(JSON.stringify({ error: 'Project not found or invalid project ID' }), { status: 404 });
        }
        const projectID = projectInfo.project_id;

        const latestSprint = await getLatestSprintNumber(projectID);
        if (latestSprint === 0) {
            return new Response(JSON.stringify({ error: 'No sprints found for this project' }), { status: 404 });
        }

        console.log("Latest sprint ID:", latestSprint); 

        await sql`UPDATE sprint SET sprint_status_id = 2 WHERE sprint_id = ${latestSprint}`;
        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to end sprint' }), { status: 500 });    
    }
}