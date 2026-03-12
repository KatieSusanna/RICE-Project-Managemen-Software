import { sql } from '@vercel/postgres';

export async function DELETE(request: Request) {
    try {
        const { projectId } = await request.json();
        if (!projectId) {
            return new Response(JSON.stringify({ error: 'Project ID is required' }), { status: 400 });
        }

        await sql`DELETE FROM projects WHERE project_id = ${projectId}`;

        return new Response(JSON.stringify({ message: 'Project deleted successfully' }), { status: 200 });
    } catch (error) {
        console.error('Error deleting project:', error);
        return new Response(JSON.stringify({ error: 'Failed to delete project' }), { status: 500 });
        }   
    }        
        