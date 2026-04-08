import { sql } from '@vercel/postgres';
import { getProjectInfo } from '@/app/lib/data';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { projectTitle, sprintName, startDate, endDate, taskIds } = body;

        console.log("Combined sprint creation + assignment request:", body);

        // Validate required fields
        if (!projectTitle || !sprintName || !startDate || !endDate) {
            return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
        }

        if (taskIds && !Array.isArray(taskIds)) {
            return new Response(JSON.stringify({ error: "taskIds must be an array" }), { status: 400 });
        }

        // Get project
        const projectInfo = await getProjectInfo(projectTitle);
        if (!projectInfo) {
            return new Response(JSON.stringify({ error: "Project not found" }), { status: 404 });
        }

        const projectId = projectInfo.project_id;

        // Get next sprint number
        const nextNumRes = await sql`
            SELECT COALESCE(MAX(sprint_number), 0) + 1 AS next_sprint_number
            FROM sprint
            WHERE project_id = ${projectId}
        `;
        const nextSprintNumber = nextNumRes.rows[0].next_sprint_number;

        // Create sprint
        const insertRes = await sql`
            INSERT INTO sprint (sprint_name, start_date, end_date, project_id, sprint_status_id, sprint_number)
            VALUES (${sprintName}, ${startDate}, ${endDate}, ${projectId}, 1, ${nextSprintNumber})
            RETURNING sprint_id, sprint_number
        `;

        const sprintId = insertRes.rows[0].sprint_id;

        console.log("Sprint created:", sprintId);

        // Assign tasks (if provided)
        if (Array.isArray(taskIds) && taskIds.length > 0) {
            console.log("Assigning tasks:", taskIds);

            for (const taskId of taskIds) {
                await sql`
                    UPDATE tasks
                    SET current_sprint = ${sprintId}
                    WHERE task_id = ${taskId}
                `;
            }
        }

        return new Response(JSON.stringify({
            success: true,
            sprintId,
            sprintNumber: insertRes.rows[0].sprint_number,
            assignedTasks: taskIds || []
        }), { status: 201 });

    } catch (error) {
        console.error("Error in combined sprint API:", error);
        return new Response(JSON.stringify({
            error: "Failed to create sprint or assign tasks",
            details: error instanceof Error ? error.message : String(error)
        }), { status: 500 });
    }
}
