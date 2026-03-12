import { auth } from "@../../../auth";


export async function GET() {
    const session = await auth();
    if (!session?.user) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const userId = session.user.id;

    



    


}
