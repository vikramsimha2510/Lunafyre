import { describe, it, expect } from 'vitest';
import { filterPortfolio, renderCard } from '../portfolio.js';

describe('Portfolio Functions', () => {
  const mockProjects = [
    {
      id: 'proj-1',
      title: 'Project One',
      category: 'Web',
      description: 'A web project',
      color: '#FF4D00',
      link: '#',
      featured: true
    },
    {
      id: 'proj-2',
      title: 'Project Two',
      category: 'Branding',
      description: 'A branding project',
      color: '#7B61FF',
      link: '#',
      featured: false
    },
    {
      id: 'proj-3',
      title: 'Project Three',
      category: 'Web',
      description: 'Another web project',
      color: '#FFB800',
      link: '#',
      featured: true
    }
  ];
  
  describe('filterPortfolio', () => {
    it('should return all projects when filter is "All"', () => {
      const result = filterPortfolio(mockProjects, 'All');
      expect(result.length).toBe(3);
    });
    
    it('should filter projects by Web category', () => {
      const result = filterPortfolio(mockProjects, 'Web');
      expect(result.length).toBe(2);
      expect(result.every(p => p.category === 'Web')).toBe(true);
    });
    
    it('should filter projects by Branding category', () => {
      const result = filterPortfolio(mockProjects, 'Branding');
      expect(result.length).toBe(1);
      expect(result[0].category).toBe('Branding');
    });
    
    it('should return empty array for non-existent category', () => {
      const result = filterPortfolio(mockProjects, 'NonExistent');
      expect(result.length).toBe(0);
    });
    
    it('should not mutate original array', () => {
      const originalLength = mockProjects.length;
      filterPortfolio(mockProjects, 'Web');
      expect(mockProjects.length).toBe(originalLength);
    });
  });
  
  describe('renderCard', () => {
    it('should render card HTML with project data', () => {
      const project = mockProjects[0];
      const html = renderCard(project);
      
      expect(html).toContain(project.title);
      expect(html).toContain(project.category);
      expect(html).toContain(project.description);
      expect(html).toContain(project.color);
    });
    
    it('should include portfolio-card class', () => {
      const html = renderCard(mockProjects[0]);
      expect(html).toContain('portfolio-card');
    });
    
    it('should include data-category attribute', () => {
      const project = mockProjects[0];
      const html = renderCard(project);
      expect(html).toContain(`data-category="${project.category}"`);
    });
    
    it('should include View Case Study link', () => {
      const html = renderCard(mockProjects[0]);
      expect(html).toContain('View Case Study');
    });
    
    it('should render different projects with different data', () => {
      const html1 = renderCard(mockProjects[0]);
      const html2 = renderCard(mockProjects[1]);
      
      expect(html1).not.toBe(html2);
      expect(html1).toContain('Project One');
      expect(html2).toContain('Project Two');
    });
  });
});
