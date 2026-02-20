import { sql } from '@vercel/postgres';
import saltAndHashPassword from '../../utils/saltAndHashPassword';

export async function POST(request: Request) {
    const data = await request.json();

    const { firstName, surname, email, password, passwordConfirm } = data;

    console.log('Received data:', { firstName, surname, email, password, passwordConfirm });

    if (!firstName || !surname || !email || !password || !passwordConfirm) {
        return new Response(JSON.stringify({ error: 'All fields are required' }), { status: 400 });
    }
    const existingUser = await sql`SELECT email FROM users WHERE email = ${email} LIMIT 1`;
       if (existingUser.rows.length > 0) {
    return new Response(JSON.stringify({ error: 'Email already exists' }), { status: 400 });
    }

    if (password !== passwordConfirm) {
        return new Response(JSON.stringify({ error: 'Passwords do not match' }), { status: 400 });
    }

    const hashedPassword = await saltAndHashPassword(password);

    try {
        await sql`
            INSERT INTO users (user_fname, user_lname, email, password_hash)
            VALUES (${firstName}, ${surname}, ${email}, ${hashedPassword})
        `;
    } catch (error) {
        console.error('Database error:', error);
        return new Response(JSON.stringify({ error: 'Failed to create user' }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 201 });




}
