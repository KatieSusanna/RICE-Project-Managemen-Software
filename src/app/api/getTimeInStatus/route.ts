import { sql } from "@vercel/postgres";
import { getProjectInfo } from "@/app/lib/data";

function computeTimeInStatusForTask(rows: any[]): Record<string, number> {
  const timeInStatus: Record<string, number> = {};
  for (let i = 0; i < rows.length - 1; i++) {
    const current = rows[i];
    const next = rows[i + 1];
    const status = current.status_to;
    const start = new Date(current.updated_at).getTime();
    const end = new Date(next.updated_at).getTime();
    const durationMs = end - start;
    if (!timeInStatus[status]) timeInStatus[status] = 0;
    timeInStatus[status] += durationMs;
  }
  return timeInStatus;
}



export async function POST(request: Request) {
    console.log("Received request to fetch time in status data");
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



    const projectHistory = await sql `SELECT * FROM task_history JOIN tasks on task_history.task_id = tasks.task_id WHERE tasks.project_id = ${projectId} ORDER BY task_history.task_id, task_history.updated_at ASC`;


        
        const groupedHistory: Record<string, any[]> = {};
        for (const row of projectHistory.rows) {
            if (!groupedHistory[row.task_id]) groupedHistory[row.task_id] = [];
            groupedHistory[row.task_id].push(row);
        }

       
        const result: Record<string, Record<string, number>> = {};
        for (const taskId in groupedHistory) {
            result[taskId] = computeTimeInStatusForTask(groupedHistory[taskId]);
        }

        console.log("Calculated time in status for each task:", result);

        return new Response(JSON.stringify({ message: 'Time in status calculated successfully', data: result }), { status: 200 });

}