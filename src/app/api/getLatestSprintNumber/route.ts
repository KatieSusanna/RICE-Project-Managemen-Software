import { sql } from '@vercel/postgres';
import { getProjectInfo } from '@/app/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectTitle = searchParams.get('projectTitle');
  if (!projectTitle) {
    return new Response(JSON.stringify({ error: 'Missing projectTitle' }), { status: 400 });
  }
  const projectInfo = await getProjectInfo(projectTitle);
  if (!projectInfo) {
    return new Response(JSON.stringify({ error: 'Project not found' }), { status: 404 });
  }
  const projectId = projectInfo.project_id;
  const result = await sql`
    SELECT MAX(sprint_number) as latestSprintNumber
    FROM sprint
    WHERE project_id = ${projectId}
  `;
  return new Response(JSON.stringify({ latestSprintNumber: result.rows[0].latestsprintnumber || 0 }), { status: 200 });
}
