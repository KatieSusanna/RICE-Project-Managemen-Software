import { getProjectInfo } from "@/app/lib/data";

export async function POST(request: Request) {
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




        //get all completed tasks for a sprint for a project - this will probably need to be limited to the last 5 sprints or so, otherwise it will be too much data
        //get all the reach, impact and effort points for those tasks 
        //put them into a format of [ sprint[numberOfTasks, totalEffortPoints, totalImpactPoints, totalReachPoints] ]
        //return to client 


    
}