import { describe, it } from 'vitest';
import fc from 'fast-check';
import { validateField } from '../form.js';

describe('Form Validation - Property-Based Tests', () => {
  it('any string without @ should fail email validation', () => {
    fc.assert(
      fc.property(
        fc.string().filter(s => !s.includes('@')),
        (str) => {
          if (str.length === 0) return true; // Empty handled separately
          const result = validateField('email', str);
          return !result.valid;
        }
      )
    );
  });
  
  it('any string with @ and . should potentially pass email validation', () => {
    fc.assert(
      fc.property(
        fc.emailAddress(),
        (email) => {
          const result = validateField('email', email);
          return result.valid === true;
        }
      )
    );
  });
  
  it('any non-empty string with 2+ chars should pass name validation', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 2, maxLength: 100 }),
        (name) => {
          const result = validateField('name', name);
          return result.valid === true;
        }
      )
    );
  });
  
  it('any string with less than 2 chars should fail name validation', () => {
    fc.assert(
      fc.property(
        fc.string({ maxLength: 1 }),
        (name) => {
          const result = validateField('name', name);
          return !result.valid;
        }
      )
    );
  });
  
  it('any string with 10+ chars should pass message validation', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 10, maxLength: 500 }),
        (message) => {
          const result = validateField('message', message);
          return result.valid === true;
        }
      )
    );
  });
  
  it('any string with less than 10 chars should fail message validation', () => {
    fc.assert(
      fc.property(
        fc.string({ maxLength: 9 }),
        (message) => {
          const result = validateField('message', message);
          return !result.valid;
        }
      )
    );
  });
  
  it('any non-empty budget value should pass validation', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('5k-10k', '10k-25k', '25k-50k', '50k+'),
        (budget) => {
          const result = validateField('budget', budget);
          return result.valid === true;
        }
      )
    );
  });
  
  it('empty budget should fail validation', () => {
    const result = validateField('budget', '');
    return !result.valid;
  });
});
