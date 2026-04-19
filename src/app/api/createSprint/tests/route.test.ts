import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('@vercel/postgres', () => ({
  sql: vi.fn(),
}));

import { POST } from '../route';
import { sql } from '@vercel/postgres';


describe('POST /api/createSprint', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (sql as unknown as any).mockResolvedValue({ rows: [] });
  });   

    it('should create a sprint with valid data', async () => { 
        const mockRequest = new Request('http://localhost:3000/api/createSprint', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'Test Project',
                sprintName: 'Test Sprint',
                startDate: '2024-01-01',
                endDate: '2024-01-15',
                taskIds: [1, 2, 3],
            }),
        }); 
        const response = await POST(mockRequest);
        const data = await response.json(); 
        expect(response.status).toBe(201);
        expect(data.success).toBe(true);
    });

    it('should reject if projectTitle is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createSprint', {
            method: 'POST',
            body: JSON.stringify({
                sprintName: 'Test Sprint',
                startDate: '2024-01-01',
                endDate: '2024-01-15',
                taskIds: [1, 2, 3],
            }),
        }); 
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it('should reject if sprintName is missing', async () => { 
        const mockRequest = new Request('http://localhost:3000/api/createSprint', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'Test Project',
                startDate: '2024-01-01',
                endDate: '2024-01-15',
                taskIds: [1, 2, 3],
            }), 
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it('should reject if startDate is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createSprint', {
            method: 'POST',
            body: JSON.stringify({ 
                projectTitle: 'Test Project',
                sprintName: 'Test Sprint',
                endDate: '2024-01-15',
                taskIds: [1, 2, 3],
            }),
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    }
    );

    it('should reject if endDate is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createSprint', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'Test Project',
                sprintName: 'Test Sprint',
                startDate: '2024-01-01',
                taskIds: [1, 2, 3],
            }),
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    }
    );

    it('should reject if taskIds is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createSprint', {
            method: 'POST', 
            body: JSON.stringify({
                projectTitle: 'Test Project',
                sprintName: 'Test Sprint',
                startDate: '2024-01-01',    
                endDate: '2024-01-15',
            }),
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(404);
    }
    );
    
});