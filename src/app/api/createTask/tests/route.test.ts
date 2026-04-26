import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('@/app/lib/data', () => ({
    getProjectInfo: vi.fn().mockResolvedValue({ project_id: 123 })
}));


vi.mock('@vercel/postgres', () => {
    const sql = vi.fn();
    sql.mockResolvedValueOnce({ rows: [{ task_id: 1 }] })
       .mockResolvedValue({ rows: [] });
    return { sql };
});

import { POST } from '../route';
import { sql } from '@vercel/postgres';

describe('POST /api/createTask', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        (sql as unknown as any).mockResolvedValue({ rows: [] });
    }); 

    it('should create a task with valid data', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createTask', {
            method: 'POST', 
            body: JSON.stringify({
                title: 'Test Task',
                description: 'This is a test task',
                scoreR: 3,
                scoreI: 4,
                scoreC: 5,
                scoreE: 2,
            }),
        }); 
        const response = await POST(mockRequest);   
        const data = await response.json();
        expect(response.status).toBe(200);
        expect(data.success).toBe(true);
    });

    it('should reject if title is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createTask', {
            method: 'POST',
            body: JSON.stringify({
                description: 'This is a test task',
                scoreR: 3,
                scoreI: 4,
                scoreC: 5,
                scoreE: 2,
            }),
        }); 
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it('should reject if description is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createTask', {
            method: 'POST',
            body: JSON.stringify({
                title: 'Test Task',
                scoreR: 3,
                scoreI: 4,
                scoreC: 5,
                scoreE: 2,            }),
        }); 
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

});