import { describe, it } from 'vitest';
import fc from 'fast-check';
import { filterPortfolio, renderCard } from '../portfolio.js';

describe('Portfolio Functions - Property-Based Tests', () => {
  // Arbitrary for generating project objects
  const projectArbitrary = fc.record({
    id: fc.string({ minLength: 1 }),
    title: fc.string({ minLength: 1, maxLength: 100 }),
    category: fc.constantFrom('Web', 'Branding', 'Products'),
    description: fc.string({ minLength: 10, maxLength: 200 }),
    color: fc.hexaString({ minLength: 6, maxLength: 6 }).map(s => `#${s}`),
    link: fc.webUrl(),
    featured: fc.boolean()
  });
  
  describe('filterPortfolio properties', () => {
    it('filtering by "All" always returns the same length as input', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 0, maxLength: 20 }),
          (projects) => {
            const result = filterPortfolio(projects, 'All');
            return result.length === projects.length;
          }
        )
      );
    });
    
    it('filtering by any valid category returns a subset or equal set', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 0, maxLength: 20 }),
          fc.constantFrom('Web', 'Branding', 'Products'),
          (projects, category) => {
            const result = filterPortfolio(projects, category);
            return result.length <= projects.length;
          }
        )
      );
    });
    
    it('filtering by category only returns projects of that category', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 1, maxLength: 20 }),
          fc.constantFrom('Web', 'Branding', 'Products'),
          (projects, category) => {
            const result = filterPortfolio(projects, category);
            return result.every(p => p.category === category);
          }
        )
      );
    });
    
    it('filtering does not mutate the original array', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 1, maxLength: 20 }),
          fc.constantFrom('Web', 'Branding', 'Products', 'All'),
          (projects, category) => {
            const originalLength = projects.length;
            const originalFirst = projects[0];
            filterPortfolio(projects, category);
            return projects.length === originalLength && projects[0] === originalFirst;
          }
        )
      );
    });
    
    it('filtering by non-existent category returns empty array', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 0, maxLength: 20 }),
          fc.string().filter(s => !['Web', 'Branding', 'Products', 'All'].includes(s)),
          (projects, category) => {
            const result = filterPortfolio(projects, category);
            return result.length === 0;
          }
        )
      );
    });
  });
  
  describe('renderCard properties', () => {
    it('renderCard always returns a non-empty string for any valid project', () => {
      fc.assert(
        fc.property(
          projectArbitrary,
          (project) => {
            const html = renderCard(project);
            return typeof html === 'string' && html.length > 0;
          }
        )
      );
    });
    
    it('renderCard output always contains the project title', () => {
      fc.assert(
        fc.property(
          projectArbitrary,
          (project) => {
            const html = renderCard(project);
            return html.includes(project.title);
          }
        )
      );
    });
    
    it('renderCard output always contains the project category', () => {
      fc.assert(
        fc.property(
          projectArbitrary,
          (project) => {
            const html = renderCard(project);
            return html.includes(project.category);
          }
        )
      );
    });
    
    it('renderCard output always contains portfolio-card class', () => {
      fc.assert(
        fc.property(
          projectArbitrary,
          (project) => {
            const html = renderCard(project);
            return html.includes('portfolio-card');
          }
        )
      );
    });
    
    it('renderCard with different projects produces different output', () => {
      fc.assert(
        fc.property(
          projectArbitrary,
          projectArbitrary,
          (project1, project2) => {
            // Only test if projects are actually different
            if (project1.title === project2.title) return true;
            
            const html1 = renderCard(project1);
            const html2 = renderCard(project2);
            return html1 !== html2;
          }
        )
      );
    });
  });
});
