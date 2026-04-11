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
        console.log("Fetched sprints:", sprints);

        const projectHistory = {} as Record<string, number>;

        for (const sprint of sprints) {
            const sprintHistory = await sql`SELECT * FROM task_history WHERE sprint_id = ${sprint.sprint_id} AND status_to = 4`;

            const alreadyCountedTaskIds = [] as number[];

            for (const row of sprintHistory.rows) {
                const taskId = row.task_id;
                let alreadyCounted = false;
                if (alreadyCountedTaskIds.includes(taskId)) {
                    alreadyCounted = true;
                } else {
                    alreadyCountedTaskIds.push(taskId);
                    console.log(alreadyCountedTaskIds);
                }
            }

            projectHistory[sprint.sprint_id] = alreadyCountedTaskIds.length;

            if (alreadyCountedTaskIds.length > 0) {
                for (const taskId of alreadyCountedTaskIds) {
                    const metrics = await sql`SELECT task_id, metric_id, score FROM task_value_metrics_score WHERE task_id = ${taskId} AND metric_id IN (1, 2, 3)`;
                    console.log({ taskId, metrics: metrics.rows });
                }
            }
        }

        console.log("Calculated throughput for each sprint:", projectHistory);
        return new Response(JSON.stringify({ success: true, projectHistory }), { status: 200 });
    } catch (error) {
        console.error('API error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }
}
