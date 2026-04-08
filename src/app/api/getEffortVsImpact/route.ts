import { sql } from '@vercel/postgres';
import { getProjectInfo } from "@/app/lib/data"

function groupBySprint(historyRows: any[]) {
  const grouped: Record<number, any[]> = {};

  for (const row of historyRows) {
    const sprintId = row.sprint_id as number;

    if (!grouped[sprintId]) {
      grouped[sprintId] = [];
    }

    grouped[sprintId].push(row);
  }

  return grouped;
}


function extractTaskIds(groupedHistory: Record<number, any[]>) {
  const committedTaskIds: Record<number, number[]> = {};
  const completedTaskIds: Record<number, number[]> = {};

  for (const sprintId in groupedHistory) {
    const rows = groupedHistory[sprintId];
    console.log(rows);

    for (const row of rows) {
      console.log(row);
      if (!committedTaskIds[row.sprint_id]) {
        committedTaskIds[row.sprint_id] = [];
      }
      if (!committedTaskIds[row.sprint_id].includes(row.task_id)) {
        committedTaskIds[row.sprint_id].push(row.task_id);
      }
    }
  }

  return { committedTaskIds};
}


export async function POST(request: Request) {
console.log("Received request to fetch effort vs impact data");

        const body = await request.json();
    const projectTitle = body.projectTitle;
    console.log("Project title from request:", projectTitle);
  if (!projectTitle) {
    return new Response(JSON.stringify({ error: 'Missing projectTitle' }), { status: 400 });
  }

    let projectInfo;
    let projectId;

    try {
        projectInfo = await getProjectInfo(projectTitle);
        if (!projectInfo) {
            return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
        }
        projectId = projectInfo.project_id;

        const project_history = await sql`SELECT * FROM task_history JOIN tasks ON task_history.task_id = tasks.task_id WHERE project_id = ${projectId}`;
        
        const groupedHistory = groupBySprint(project_history.rows);
        // console.log("Grouped project history by sprint:", groupedHistory);

        const { committedTaskIds} = extractTaskIds(groupedHistory);
        console.log("Committed task IDs:", committedTaskIds);

        for (const taskId in committedTaskIds) {
            await sql `SELECT task_id, task_status FROM tasks JOIN task_value_metric_score ON tasks.task_id = task_value_metric_score.task_id WHERE tasks.task_id = ${taskId}`;
//need to do this for every task in every sprint then calculate the average effort and impact scores for the committed tasks in each sprint, and return that data to the frontend to be displayed in the metrics dashboard
        }
        

        return new Response(JSON.stringify(groupedHistory), { status: 200 });
    } catch (error) {
        console.error('API error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }
}