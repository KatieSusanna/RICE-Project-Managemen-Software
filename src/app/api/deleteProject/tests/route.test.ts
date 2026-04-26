import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@vercel/postgres', () => ({
  sql: vi.fn(),
}));


vi.mock('@/../auth', () => ({
  auth: vi.fn(),
}));


import { DELETE } from '@/app/api/deleteProject/route';
import { sql } from '@vercel/postgres';
import * as authModule from '@/../auth';


describe('DELETE /api/deleteProject', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns 401 if user is not authenticated', async () => {
    vi.mocked(authModule.auth).mockResolvedValueOnce(null as any);

    const req = new Request('http://localhost/api/deleteProject', {
      method: 'DELETE',
      body: JSON.stringify({ projectId: 1 }),
    });

    const res = await DELETE(req);
    const json = await res.json();

    expect(res.status).toBe(401);
    expect(json.error).toBe('Unauthorized');
  });

    it('returns 400 if projectId is missing', async () => {
        vi.mocked(authModule.auth).mockResolvedValueOnce({ user: { id: 1 } } as any);

        const req = new Request('http://localhost/api/deleteProject', {
            method: 'DELETE',
            body: JSON.stringify({}),
        });
        
        const res = await DELETE(req);
        const json = await res.json();
        expect(res.status).toBe(400);
        expect(json.error).toBe('Project ID is required');
    });

    it('deletes project successfully', async () => {
        vi.mocked(authModule.auth).mockResolvedValueOnce({ user: { id: 1 } } as any);
        (sql as unknown as any).mockResolvedValueOnce({ rows: [] });
        const req = new Request('http://localhost/api/deleteProject', {
            method: 'DELETE',
            body: JSON.stringify({ projectId: 1 }),
        });
        const res = await DELETE(req);
        const json = await res.json();
        expect(res.status).toBe(200);
        expect(json.message).toBe('Project deleted successfully');
    });
});