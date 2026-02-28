import { describe, it, expect } from 'vitest';
import saltAndHashPassword from '../saltAndHashPassword';

describe('saltAndHashPassword', () => {
  it('should return a hashed password', async () => {
    const password = 'ValidPass123!';
    const hashedPassword = await saltAndHashPassword(password);
    expect(typeof hashedPassword).toBe('string');
    expect(hashedPassword).not.toBe(password);
  });

  it('should produce different hashes for the same password', async () => {
    const password = 'ValidPass123!';
    const hash1 = await saltAndHashPassword(password);
    const hash2 = await saltAndHashPassword(password);
    expect(hash1).not.toBe(hash2);
  });
});     