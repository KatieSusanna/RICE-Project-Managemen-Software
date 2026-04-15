import { sql } from '@vercel/postgres';
import { getProjectInfo } from "@/app/lib/data"


interface TaskHistoryRow {
  sprint_id: number;
  task_id: number;
  [key: string]: unknown;
}

function groupBySprint(historyRows: TaskHistoryRow[]): Record<number, TaskHistoryRow[]> {
  const grouped: Record<number, TaskHistoryRow[]> = {};
  for (const row of historyRows) {
    const sprintId = row.sprint_id;
    if (!grouped[sprintId]) {
      grouped[sprintId] = [];
    }
    grouped[sprintId].push(row);
  }
  return grouped;
}

function extractTaskIds(groupedHistory: Record<number, TaskHistoryRow[]>) {
  const committedTaskIds: Record<number, number[]> = {};
  for (const sprintId in groupedHistory) {
    const rows = groupedHistory[sprintId];
    for (const row of rows) {
      if (!committedTaskIds[row.sprint_id]) {
        committedTaskIds[row.sprint_id] = [];
      }
      if (!committedTaskIds[row.sprint_id].includes(row.task_id)) {
        committedTaskIds[row.sprint_id].push(row.task_id);
      }
    }
  }
  return { committedTaskIds };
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
        

        const sprintEffortImpact: Record<number, { averageEffort: number, averageImpact: number }> = {};
        const completedSprintEffortImpact: Record<number, { averageEffort: number, averageImpact: number }> = {};

    for (const sprintId in committedTaskIds) {
      const taskIds = committedTaskIds[sprintId];
      if (taskIds.length === 0) continue;

      const scores = await sql`
        SELECT
          t.task_id,
          t.task_status,
          MAX(CASE WHEN tvms.metric_id = 2 THEN tvms.score END) AS effort_score,
          MAX(CASE WHEN tvms.metric_id = 4 THEN tvms.score END) AS impact_score
        FROM tasks t
        JOIN task_value_metrics_score tvms ON t.task_id = tvms.task_id
        WHERE t.task_id = ANY(${taskIds as number[]})
        GROUP BY t.task_id, t.task_status
      `;

      const effortScores = scores.rows.map((row: any) => row.effort_score);
      const impactScores = scores.rows.map((row: any) => row.impact_score);

      const averageEffort = effortScores.length
        ? effortScores.reduce((a: number, b: number) => a + b, 0) / effortScores.length
        : 0;
      const averageImpact = impactScores.length
        ? impactScores.reduce((a: number, b: number) => a + b, 0) / impactScores.length
        : 0;

      const completedEffortScores = scores.rows
        .filter((row: any) => row.task_status === 4)
        .map((row: any) => row.effort_score);
      const completedImpactScores = scores.rows
        .filter((row: any) => row.task_status === 4)
        .map((row: any) => row.impact_score);

      const averageCompletedEffort = completedEffortScores.length
        ? completedEffortScores.reduce((a: number, b: number) => a + b, 0) / completedEffortScores.length
        : 0;
      const scores = await sql`
        SELECT
          t.task_id,
          t.task_status,
          MAX(CASE WHEN tvms.metric_id = 2 THEN tvms.score END) AS effort_score,
          MAX(CASE WHEN tvms.metric_id = 4 THEN tvms.score END) AS impact_score
        FROM tasks t
        JOIN task_value_metrics_score tvms ON t.task_id = tvms.task_id
        WHERE t.task_id = ANY(${taskIds as number[]})
        GROUP BY t.task_id, t.task_status
      `;

      type ScoreRow = {
        task_id: number;
        task_status: number;
        effort_score: number;
        impact_score: number;
      };

      const effortScores = scores.rows.map((row: ScoreRow) => row.effort_score);
      const impactScores = scores.rows.map((row: ScoreRow) => row.impact_score);

      const averageEffort = effortScores.length
        ? effortScores.reduce((a: number, b: number) => a + b, 0) / effortScores.length
        : 0;
      const averageImpact = impactScores.length
        ? impactScores.reduce((a: number, b: number) => a + b, 0) / impactScores.length
        : 0;

      const completedEffortScores = scores.rows
        .filter((row: ScoreRow) => row.task_status === 4)
        .map((row: ScoreRow) => row.effort_score);
      const completedImpactScores = scores.rows
        .filter((row: ScoreRow) => row.task_status === 4)
        .map((row: ScoreRow) => row.impact_score);

      const averageCompletedEffort = completedEffortScores.length
        ? completedEffortScores.reduce((a: number, b: number) => a + b, 0) / completedEffortScores.length
        : 0;
      const averageCompletedImpact = completedImpactScores.length
        ? completedImpactScores.reduce((a: number, b: number) => a + b, 0) / completedImpactScores.length
        : 0;

      sprintEffortImpact[sprintId] = {
        averageEffort,
        averageImpact,
      };
      
      if (completedEffortScores.length > 0 || completedImpactScores.length > 0) {
        completedSprintEffortImpact[sprintId] = {
          averageEffort: averageCompletedEffort,
          averageImpact: averageCompletedImpact,
        };
      }
    }
        
      // console.log("Calculated average effort and impact for each sprint:", sprintEffortImpact); 
      // console.log("Calculated average effort and impact for completed sprints:", completedSprintEffortImpact);
      return new Response(
        JSON.stringify({
          allSprints: sprintEffortImpact,
          completedSprints: completedSprintEffortImpact,
        }),
        { status: 200 }
      );
    } catch (error) {
        console.error('API error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }
}