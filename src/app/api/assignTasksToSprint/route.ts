import { sql } from '@vercel/postgres';

export async function POST(request: Request) {
  try {
    const { taskIds, sprintId } = await request.json();

    if (!Array.isArray(taskIds) || typeof sprintId !== "number") {
      return new Response(JSON.stringify({ error: "Invalid input" }), { status: 400 });
    }

    
    for (const taskId of taskIds) {
      await sql`UPDATE tasks SET current_sprint = ${sprintId} WHERE task_id = ${taskId}`;
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to assign tasks to sprint" }), { status: 500 });
  }
}