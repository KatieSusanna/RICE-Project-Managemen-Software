import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('@vercel/postgres', () => ({
  sql: vi.fn(),
  db: {
    connect: vi.fn(),
  },
}));

vi.mock('@/../auth', () => ({
  auth: vi.fn(),
}));

import { POST } from '../route';
import { sql, db } from '@vercel/postgres';
import { auth } from '@/../auth';

describe('POST /api/createProject', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        (sql as unknown as any).mockResolvedValue({ rows: [] });
        (auth as unknown as any).mockResolvedValue({ user: { id: '1' } });
        const mockClient = {
            sql: vi.fn().mockResolvedValue({ rows: [{ project_id: 1 }] }),
            release: vi.fn(),
        };
        (db.connect as unknown as any).mockResolvedValue(mockClient);
    });

    it ('should create a project with valid data', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'test Project',
                projectDescription: 'this is a test project',
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: 'this is what the effort score means',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(201);
    }); 

    it ('should return an error 400 if projectTitle is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: '',
                projectDescription: 'this is a test project', 
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: 'this is what the effort score means',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

     it ('should return an error 400 if projectDescription is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'project title',
                projectDescription: '', 
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: 'this is what the effort score means',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it ('should return an error 400 if reachDescription is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'project title',
                projectDescription: 'this is a test project', 
                teamMembers: ['1', '2'],
                reachDescription: '',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: 'this is what the effort score means',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    
    it ('should return an error 400 if impactDescription is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'project title',
                projectDescription: 'this is a test project', 
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: '',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: 'this is what the effort score means',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it ('should return an error 400 if confidenceDescription is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'project title',
                projectDescription: 'this is a test project', 
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: '',
                effortDescription: 'this is what the effort score means',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it ('should return an error 400 if effortDescription is missing', async () => {
        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'project title',
                projectDescription: 'this is a test project', 
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: '',
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

    it ('should return an error 400 if project title already exists', async () => {
        (sql as unknown as any).mockResolvedValue({ rows: [{ projectTitle: 'project title' }] });

        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify({
                projectTitle: 'test Project',
                projectDescription: 'this is a test project',
                teamMembers: ['1', '2'],
                reachDescription: 'this is what the reach score means',
                impactDescription: 'this is what the impact score means',
                confidenceDescription: 'this is what the confidence score means',
                effortDescription: 'this is what the effort score means', 
            })
        });
        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });

      it('should return 500 on database error', async () => {
    (sql as unknown as any).mockRejectedValueOnce(new Error('Database error'));

    const mockRequest = new Request('http://localhost:3000/api/createProject', {
      method: 'POST',
      body: JSON.stringify({
        projectTitle: 'test Project',
        projectDescription: 'this is a test project',
        teamMembers: ['1', '2'],
        reachDescription: 'this is what the reach score means',
        impactDescription: 'this is what the impact score means',
        confidenceDescription: 'this is what the confidence score means',
        effortDescription: 'this is what the effort score means',
        
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(500);
  });

    it.each([
        'projectTitle',
        'projectDescription',
        'reachDescription',
        'impactDescription',
        'confidenceDescription',
        'effortDescription',
    ])('should return 400 if %s is whitespace only', async (field) => {
        const textFields = {
            projectTitle: 'test Project',
            projectDescription: 'this is a test project',
            reachDescription: 'reach',
            impactDescription: 'impact',
            confidenceDescription: 'confidence',
            effortDescription: 'effort',
        };

        textFields[field as keyof typeof textFields] = '   ';

        const requestBody = {
            ...textFields,
            teamMembers: ['1', '2'],
        };

        const mockRequest = new Request('http://localhost:3000/api/createProject', {
            method: 'POST',
            body: JSON.stringify(requestBody),
        });

        const response = await POST(mockRequest);
        expect(response.status).toBe(400);
    });
});
