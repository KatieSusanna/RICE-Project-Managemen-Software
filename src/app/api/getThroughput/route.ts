import { getProjectInfo } from "@/app/lib/data";
import { getAllSprintsForProject } from "@/app/lib/data";
import { sql } from "@vercel/postgres"



export async function POST(request: Request) {
    try {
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
        const sprints = await getAllSprintsForProject(projectId);

        const throughputData = [];

        for (const sprint of sprints) {
            const sprintHistory = await sql`SELECT * FROM task_history WHERE sprint_id = ${sprint.sprint_id} AND status_to = 4`;

            const alreadyCountedTaskIds: number[] = [];
            for (const row of sprintHistory.rows) {
                const taskId = row.task_id;
                if (!alreadyCountedTaskIds.includes(taskId)) {
                    alreadyCountedTaskIds.push(taskId);
                }
            }

            let totalEffortPoints = 0;
            let totalImpactPoints = 0;
            let totalReachPoints = 0;

            if (alreadyCountedTaskIds.length > 0) {
                    SELECT task_id, metric_id, score 
                    FROM task_value_metrics_score 
                    WHERE task_id = ANY(${alreadyCountedTaskIds as any}) AND metric_id IN (1, 2, 3)
                `;
                for (const metric of metricsResult.rows) {
                    if (metric.metric_id === 1) totalEffortPoints += metric.score;
                    if (metric.metric_id === 2) totalImpactPoints += metric.score;
                    if (metric.metric_id === 3) totalReachPoints += metric.score;
                }
            }
                const metricsResult = await sql`
                    SELECT task_id, metric_id, score 
                    FROM task_value_metrics_score 
                    WHERE task_id = ANY(${alreadyCountedTaskIds as number[]}) AND metric_id IN (1, 2, 3)
                `;
                for (const metric of metricsResult.rows) {
                    if (metric.metric_id === 1) totalEffortPoints += metric.score;
                    if (metric.metric_id === 2) totalImpactPoints += metric.score;
                    if (metric.metric_id === 3) totalReachPoints += metric.score;
                }
            }

            throughputData.push({
                sprint: sprint.sprint_id,
                numberOfTasks: alreadyCountedTaskIds.length,
                totalEffortPoints,
                totalImpactPoints,
                totalReachPoints
            });
        }

        return new Response(JSON.stringify({ throughputData }), { status: 200 });
    } catch (error) {
        console.error('API error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }
}
