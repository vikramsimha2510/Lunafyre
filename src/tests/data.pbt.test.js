import { describe, it, expect, beforeEach } from 'vitest';
import fc from 'fast-check';
import { saveProjects, savePosts, saveSettings, getData } from '../data.js';

describe('Data Management - Property-Based Tests', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });
  
  const projectArbitrary = fc.record({
    id: fc.string({ minLength: 1 }),
    title: fc.string({ minLength: 1, maxLength: 100 }),
    category: fc.constantFrom('Web', 'Branding', 'Products'),
    description: fc.string({ minLength: 10, maxLength: 200 }),
    color: fc.hexaString({ minLength: 6, maxLength: 6 }).map(s => `#${s}`),
    link: fc.webUrl(),
    featured: fc.boolean()
  });
  
  const postArbitrary = fc.record({
    id: fc.string({ minLength: 1 }),
    title: fc.string({ minLength: 1, maxLength: 100 }),
    category: fc.constantFrom('Design', 'Dev', 'Strategy'),
    excerpt: fc.string({ minLength: 10, maxLength: 200 }),
    date: fc.date().map(d => d.toISOString().split('T')[0]),
    readTime: fc.integer({ min: 1, max: 30 }).map(n => `${n} min`)
  });
  
  const settingsArbitrary = fc.record({
    heroHeadline: fc.string({ minLength: 10, maxLength: 100 }),
    heroSubheadline: fc.string({ minLength: 20, maxLength: 200 }),
    comingSoon: fc.record({})
  });
  
  describe('saveProjects and getData roundtrip', () => {
    it('saving and retrieving projects preserves data', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 0, maxLength: 10 }),
          (projects) => {
            saveProjects(projects);
            const retrieved = getData().projects;
            return JSON.stringify(retrieved) === JSON.stringify(projects);
          }
        )
      );
    });
    
    it('saving empty array works correctly', () => {
      saveProjects([]);
      const retrieved = getData().projects;
      expect(retrieved).toEqual([]);
    });
  });
  
  describe('savePosts and getData roundtrip', () => {
    it('saving and retrieving posts preserves data', () => {
      fc.assert(
        fc.property(
          fc.array(postArbitrary, { minLength: 0, maxLength: 10 }),
          (posts) => {
            savePosts(posts);
            const retrieved = getData().posts;
            return JSON.stringify(retrieved) === JSON.stringify(posts);
          }
        )
      );
    });
  });
  
  describe('saveSettings and getData roundtrip', () => {
    it('saving and retrieving settings preserves data', () => {
      fc.assert(
        fc.property(
          settingsArbitrary,
          (settings) => {
            saveSettings(settings);
            const retrieved = getData().settings;
            return JSON.stringify(retrieved) === JSON.stringify(settings);
          }
        )
      );
    });
  });
  
  describe('getData fallback behavior', () => {
    it('getData returns default data when localStorage is empty', () => {
      localStorage.clear();
      const data = getData();
      
      expect(data.projects).toBeDefined();
      expect(data.posts).toBeDefined();
      expect(data.settings).toBeDefined();
      expect(Array.isArray(data.projects)).toBe(true);
      expect(Array.isArray(data.posts)).toBe(true);
      expect(typeof data.settings).toBe('object');
    });
  });
  
  describe('multiple save operations', () => {
    it('last save wins for projects', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 1, maxLength: 5 }),
          fc.array(projectArbitrary, { minLength: 1, maxLength: 5 }),
          (projects1, projects2) => {
            saveProjects(projects1);
            saveProjects(projects2);
            const retrieved = getData().projects;
            return JSON.stringify(retrieved) === JSON.stringify(projects2);
          }
        )
      );
    });
  });
  
  describe('data independence', () => {
    it('saving projects does not affect posts', () => {
      fc.assert(
        fc.property(
          fc.array(projectArbitrary, { minLength: 1, maxLength: 5 }),
          fc.array(postArbitrary, { minLength: 1, maxLength: 5 }),
          (projects, posts) => {
            savePosts(posts);
            const postsBefore = JSON.stringify(getData().posts);
            saveProjects(projects);
            const postsAfter = JSON.stringify(getData().posts);
            return postsBefore === postsAfter;
          }
        )
      );
    });
  });
});
