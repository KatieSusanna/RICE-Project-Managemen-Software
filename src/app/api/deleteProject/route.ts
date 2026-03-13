import { sql } from '@vercel/postgres';
import { auth } from '@/../auth';
import { NextResponse } from 'next/server';

export async function DELETE(request: Request) {
    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { projectId } = await request.json();
        if (!projectId) {
            return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
        }

        await sql`DELETE FROM project WHERE project_id = ${projectId}`;

        return NextResponse.json({ message: 'Project deleted successfully' }, { status: 200 });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error deleting project:', message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
