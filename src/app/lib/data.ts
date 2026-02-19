import { sql } from '@vercel/postgres';

export async function getUserByEmail(email: string) {
  try {
    const result = await sql`
      SELECT id, email
      FROM users 
      WHERE email = ${email}
    `;
    return result.rows[0];
  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to fetch user');
  }
}