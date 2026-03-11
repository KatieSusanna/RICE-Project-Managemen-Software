import { sql } from '@vercel/postgres';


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
    console.log(userID)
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