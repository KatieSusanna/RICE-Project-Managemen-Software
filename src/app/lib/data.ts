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





