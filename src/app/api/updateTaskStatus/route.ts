import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
    try {
        console.log("Received request to update task status");
        const data = await request.json();
        const { taskId, fromColumnId, toColumnId } = data;

        console.log("Parsed request data:", { taskId, fromColumnId, toColumnId });




    
        let projectResult;
        try {
            projectResult = await sql`SELECT project_id FROM project WHERE project_id = 9`;
        } catch (error) {
            console.error('Database error (project lookup):', error);
            return new Response(JSON.stringify({ error: 'Failed to lookup project' }), { status: 500 });
        }

        if (!projectResult || projectResult.rowCount === 0) {
            return new Response(JSON.stringify({ error: "Project not found" }), { status: 404 });
        }

        let sprintID;
        try {
            sprintID = await sql`SELECT sprint_id FROM sprint WHERE project_id = ${projectResult.rows[0].project_id} AND sprint_status_id = 1`;
        } catch (error) {
            console.error('Database error (sprint lookup):', error);
            return new Response(JSON.stringify({ error: 'Failed to lookup sprint' }), { status: 500 });
        }

        console.log("Active sprint lookup result:", sprintID);

        if (!sprintID || sprintID.rowCount === 0) {
            return new Response(JSON.stringify({ error: "No active sprint found for this project" }), { status: 404 });
        }

        const columnMap: Record<string, number> = {
            'todo': 1,
            'in-progress': 2,
            'blocked': 3,
            'done': 4,
        };

        const fromStatusId = typeof fromColumnId === 'string' ? columnMap[fromColumnId] : fromColumnId;
        const toStatusId = typeof toColumnId === 'string' ? columnMap[toColumnId] : toColumnId;

        console.log("Mapped column IDs to status IDs:", { fromStatusId, toStatusId });  

        if (!taskId || fromStatusId == null || toStatusId == null) {
            return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
        }

        try {
            await sql`UPDATE tasks SET task_status = ${toStatusId} WHERE task_id = ${taskId}`;
        } catch (error) {
            console.error('Database error (update task):', error);
            return new Response(JSON.stringify({ error: 'Failed to update task status' }), { status: 500 });
        }

        try {
            await sql`INSERT INTO task_history (task_id, status_from, status_to, updated_at, sprint_id) VALUES (${taskId}, ${fromStatusId}, ${toStatusId}, NOW(), ${sprintID.rows[0].sprint_id})`;
        } catch (error) {
            console.error('Database error (insert history):', error);
            return new Response(JSON.stringify({ error: 'Failed to update task history' }), { status: 500 });
        }

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
        console.error('Unexpected error:', error);
        return new Response(JSON.stringify({ error: 'Unexpected server error' }), { status: 500 });
    }
}