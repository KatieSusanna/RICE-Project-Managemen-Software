import { describe, it, expect } from 'vitest';
import { passwordSchema } from '../passwordValidation';

describe('Password Validation', () => {
  it('should accept a valid password', () => {
    const validPassword = 'ValidPass123!';
    expect(() => passwordSchema.parse(validPassword)).not.toThrow();
  });

  it('should reject password without uppercase letter', () => {
    expect(() => passwordSchema.parse('validpass123!')).toThrow('Password must contain at least one uppercase letter');
  });

  it('should reject password that is too short', () => {
    expect(() => passwordSchema.parse('Val1!')).toThrow('Password must be at least 8 characters long');
  });

  it('should reject password without lowercase letter', () => {
    expect(() => passwordSchema.parse('VALIDPASS123!')).toThrow('Password must contain at least one lowercase letter');
  });

  it('should reject password without number', () => {
    expect(() => passwordSchema.parse('ValidPass!')).toThrow('Password must contain at least one number');
  });

  it('should reject password without special character', () => {
    expect(() => passwordSchema.parse('ValidPass123')).toThrow('Password must contain at least one special character');
  });

  it('should reject password with spaces', () => {
    expect(() => passwordSchema.parse('    ')).toThrow('Password must be at least 8 characters long');
  });

  it('should reject password with spaces, even if all other criteria are met', () => {
    expect(() => passwordSchema.parse('Valid Pass123!')).toThrow('Password cannot contain spaces');
  });

  it('should reject empty password', () => {
    expect(() => passwordSchema.parse('')).toThrow('Password must be at least 8 characters long');
  });

});