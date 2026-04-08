import { getProjectInfo } from "@/app/lib/data"
import { getLatestSprintNumber } from "@/app/lib/data";
import { getSprintInfo } from "@/app/lib/data";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const project_title = searchParams.get("project_title");

    if (!project_title) {
        return new Response(JSON.stringify({ error: 'Missing project_title parameter' }), { status: 400 });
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
        const sprintInfo = await getSprintInfo(latestSprint);

        return new Response(JSON.stringify({sprintInfo}), { status: 200 });

    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to fetch project info' }), { status: 500 });
    }

  
  
}