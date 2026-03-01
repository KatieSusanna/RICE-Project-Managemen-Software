import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('@vercel/postgres', () => ({
  sql: vi.fn(),
}));

vi.mock('../../../utils/saltAndHashPassword', () => ({
  default: vi.fn(),
}));

import { POST } from '../route';
import { sql } from '@vercel/postgres';
import saltAndHashPassword from '../../../utils/saltAndHashPassword';

describe('POST /api/createUser', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (sql as unknown as any).mockResolvedValue({ rows: [] });
    vi.mocked(saltAndHashPassword).mockResolvedValue('hashed_password');
  });

  it('should create a user with valid data', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.success).toBe(true);
  });

  it('should reject if firstName is missing', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        surname: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should reject if surname is missing', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        email: 'john@example.com',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should reject if email is missing', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should reject invalid email format', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        email: 'notanemail',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should reject if password is missing', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should reject if passwords don\'t match', async () => {
    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123!',
        passwordConfirm: 'DifferentPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should reject if email already exists', async () => {
    (sql as unknown as any).mockResolvedValueOnce({ rows: [{ email: 'john@example.com' }] });

    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(400);
  });

  it('should return 500 on database error', async () => {
    (sql as unknown as any).mockRejectedValueOnce(new Error('Database error'));

    const mockRequest = new Request('http://localhost:3000/api/createUser', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        surname: 'Doe',
        email: 'john@example.com',
        password: 'ValidPass123!',
        passwordConfirm: 'ValidPass123!',
      }),
    });

    const response = await POST(mockRequest);
    expect(response.status).toBe(500);
  });
});