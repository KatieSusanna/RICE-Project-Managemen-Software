import { sql } from '@vercel/postgres';
import { auth } from '../../../auth';


export async function getUserByEmail(email: string) {
  try {
    const result = await sql`
      SELECT id, email, password_hash
      FROM users 
      WHERE email = ${email}
    `;
    return result.rows[0];
  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to fetch user');
  }
}

export async function getUserById() {
  const session = await auth();
      if (!session?.user) {
          return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
      }
      const userId = session.user.id;
  try {
    const result = await sql`
      SELECT user_fname, user_lname from users WHERE id = ${userId}
    `;
    return result.rows[0];
  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to fetch user');
  } 
}

  export async function getAllUsers() { 
    try {
      const users = await sql `SELECT id, user_fname, user_lname FROM users`;
      console.log("Fetched users from database:", users.rows);
      return users.rows;
    }
    catch (error) {
      console.error("Database error:", error);
      return null;
    } }

  export async function getUserProjects(userID: number) {
   
    try { 
      const projects = await sql`SELECT * FROM project 
      JOIN project_members ON project.project_id = project_members.project_id 
      WHERE project_members.user_id = ${userID}`;
      return projects.rows;
    } 
    catch (error) {
      console.error('Database error:', error);
      return null;  
      }
    }

    export async function getProjectInfo(projectTitle: string) {
      try {
        const projectInfo = await sql`SELECT * FROM project WHERE project_title = ${projectTitle}`;
        return projectInfo.rows[0];
      }
      catch (error) {
        console.error('Database error:', error);
        return null;
      }
    }

    export async function getProjectOwner(projectId: number) {
      console.log("Getting project owner for project ID:", projectId);
      try {
        const ownerInfo = await sql`SELECT users.id, users.user_fname, users.user_lname 
        FROM users JOIN project_members ON users.id = project_members.user_id WHERE project_members.role_id = 1 AND project_members.project_id = ${projectId}`;
        console.log("Fetched project owner info from database:", ownerInfo.rows[0]);
        return ownerInfo.rows[0];
      } catch (error) {
        console.error('Database error:', error);
        return null;
      } 
    }


    export async function getLatestSprintNumber(projectId: number) {
      try {
        const result = await sql`SELECT MAX(sprint_id) AS latest_sprint FROM sprint WHERE project_id = ${projectId}`;
        return result.rows[0].latest_sprint || 0;
      } catch (error) {
        console.error('Database error:', error);
        return 0;
      } 
    }

    export async function getAllSprintsForProject(projectId: number) {
      try {
        const result = await sql`SELECT * FROM sprint WHERE project_id = ${projectId} ORDER BY sprint_id ASC`;
        return result.rows;
      } catch (error) {
        console.error('Database error:', error);
        return [];
      }
    }

    export async function getSprintInfo(sprintId: number) {
      const result = await sql`SELECT sprint.*, sprint_status.status_name FROM sprint LEFT JOIN sprint_status ON sprint.sprint_status_id = sprint_status.status_id WHERE sprint.sprint_id = ${sprintId}`;
      return result.rows[0];
    }

    export async function getProjectTasks(projectId: number) {
      const result = await sql `SELECT * FROM tasks WHERE project_id = ${projectId}`;
     
      return result.rows;
    }

    export async function getMetricDescriptions(projectId: number) {
      try {
        const result = await sql`SELECT metric_id, metric_description FROM project_value_metrics WHERE project_id = ${projectId}`;
        return result.rows;
      } catch (error) {
        console.error('Database error:', error);
        throw new Error('Failed to fetch metric descriptions. Please try again.');
      }
    }

  