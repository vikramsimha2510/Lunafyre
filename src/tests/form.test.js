import { describe, it, expect } from 'vitest';
import { validateField, validateForm } from '../form.js';

describe('Form Validation', () => {
  describe('validateField', () => {
    it('should validate name field - valid', () => {
      const result = validateField('name', 'John Doe');
      expect(result.valid).toBe(true);
    });
    
    it('should validate name field - empty', () => {
      const result = validateField('name', '');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Name is required');
    });
    
    it('should validate name field - too short', () => {
      const result = validateField('name', 'J');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Name must be at least 2 characters');
    });
    
    it('should validate email field - valid', () => {
      const result = validateField('email', 'test@example.com');
      expect(result.valid).toBe(true);
    });
    
    it('should validate email field - invalid format', () => {
      const result = validateField('email', 'invalid-email');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Please enter a valid email');
    });
    
    it('should validate email field - empty', () => {
      const result = validateField('email', '');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Email is required');
    });
    
    it('should validate message field - valid', () => {
      const result = validateField('message', 'This is a test message');
      expect(result.valid).toBe(true);
    });
    
    it('should validate message field - too short', () => {
      const result = validateField('message', 'Short');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Message must be at least 10 characters');
    });
    
    it('should validate budget field - valid', () => {
      const result = validateField('budget', '5k-10k');
      expect(result.valid).toBe(true);
    });
    
    it('should validate budget field - empty', () => {
      const result = validateField('budget', '');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Please select a budget range');
    });
  });
  
  describe('validateForm', () => {
    it('should validate complete valid form', () => {
      const formData = {
        name: 'John Doe',
        email: 'john@example.com',
        budget: '10k-25k',
        projectType: 'web-design',
        message: 'I need a new website for my business'
      };
      
      const result = validateForm(formData);
      expect(result.valid).toBe(true);
      expect(Object.keys(result.errors).length).toBe(0);
    });
    
    it('should return errors for invalid form', () => {
      const formData = {
        name: '',
        email: 'invalid',
        budget: '',
        projectType: '',
        message: 'Short'
      };
      
      const result = validateForm(formData);
      expect(result.valid).toBe(false);
      expect(Object.keys(result.errors).length).toBeGreaterThan(0);
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
    });
    
    it('should validate form with optional company field', () => {
      const formData = {
        name: 'John Doe',
        email: 'john@example.com',
        company: '', // Optional field
        budget: '10k-25k',
        projectType: 'web-design',
        message: 'I need a new website for my business'
      };
      
      const result = validateForm(formData);
      expect(result.valid).toBe(true);
    });
  });
});
