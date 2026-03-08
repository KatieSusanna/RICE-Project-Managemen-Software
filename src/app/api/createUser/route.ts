import { sql } from '@vercel/postgres';
import saltAndHashPassword from '../../utils/saltAndHashPassword';
import * as z from 'zod';
import { passwordSchema } from '../../utils/passwordValidation';

export async function POST(request: Request) {
    const data = await request.json();
    let validatedEmail: string;

    const { firstName, surname, email, password, passwordConfirm } = data;


    if (!firstName || !surname || !email || !password || !passwordConfirm) {
        return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
    }

    try {
        validatedEmail = z.email({ pattern: z.regexes.email }).parse(email);
    } catch (error) {
        
        return new Response(JSON.stringify({ error: 'Invalid email format' }), { status: 400 });
    }

    const space = /\s/.test(password)
    if (space) {
        return new Response(JSON.stringify({ error: 'Password cannot contain spaces' }), { status: 400 });
    }

  try {
    passwordSchema.parse(password); 
} catch (error) {
    if (error instanceof z.ZodError) {
        return new Response(JSON.stringify({ error: error.issues[0]?.message ?? 'Invalid password' }), { status: 400 });
    }
    return new Response(JSON.stringify({ error: 'Invalid password' }), { status: 400 });
}

    try {
        const existingUser = await sql`SELECT email FROM users WHERE email = ${validatedEmail} LIMIT 1`;
        if (existingUser.rows.length > 0) {
            return new Response(JSON.stringify({ error: 'Email already exists' }), { status: 400 });
        }
    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to create user' }), { status: 500 });
    }

    if (password !== passwordConfirm) {
        return new Response(JSON.stringify({ error: 'Passwords do not match' }), { status: 400 });
    }

    const hashedPassword = await saltAndHashPassword(password);

    try {
        await sql`
            INSERT INTO users (user_fname, user_lname, email, password_hash)
            VALUES (${firstName}, ${surname}, ${validatedEmail}, ${hashedPassword})
        `;
    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to create user' }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 201 });




}
