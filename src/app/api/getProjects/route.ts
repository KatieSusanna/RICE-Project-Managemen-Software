import { auth } from '../../../../auth';
import { getUserProjects } from '@/app/lib/data';
import { NextResponse } from 'next/server'
  
  export async function GET() {
    const session = await auth();
    if (!session?.user) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }
    const userId = session.user.id;

    try { 
      const projects = await getUserProjects(Number(userId));
      
      return NextResponse.json(projects, { status: 200 })

    }

    catch (error) {
      console.error('Database error:', error);
      return new Response(JSON.stringify({ error: 'Failed to fetch projects' }), { status: 500 });
    }
  }
