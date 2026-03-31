import { db, sql } from '@vercel/postgres';
import { getProjectInfo } from '@/app/lib/data';

export async function POST(request: Request) {
    const data = await request.json();
    const { title, description, scoreR, scoreI, scoreC, scoreE, projectTitle, taskStatus } = data;
    if (!title.trim() || !description.trim()) {
        return new Response(JSON.stringify({ error: 'Title and description are required' }), { status: 400 });
    }  

    const projectInfo = await getProjectInfo(projectTitle);
    if (!projectInfo) {
        return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
    }

    const projectId = projectInfo.project_id;

    try { 
        const taskResult = await sql `INSERT INTO tasks (task_title, task_description, project_id, task_status) VALUES (${title}, ${description}, ${projectId}, ${taskStatus}) RETURNING task_id`;
        const taskID = taskResult.rows[0].task_id;
        await sql `INSERT INTO task_value_metrics_score (task_id, metric_id, score) VALUES (${taskID}, 1, ${scoreR})`
        await sql `INSERT INTO task_value_metrics_score (task_id, metric_id, score) VALUES (${taskID}, 2, ${scoreI})`
        await sql `INSERT INTO task_value_metrics_score (task_id, metric_id, score) VALUES (${taskID}, 3, ${scoreC})`
        await sql `INSERT INTO task_value_metrics_score (task_id, metric_id, score) VALUES (${taskID}, 4, ${scoreE})`
    } catch (error) {
        console.error("Error creating task:", error);
        return new Response(JSON.stringify({ error: 'Failed to create task' }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
}
