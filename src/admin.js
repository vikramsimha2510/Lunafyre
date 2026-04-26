// Admin panel logic

import { getData, saveProjects, savePosts, saveSettings } from './data.js';
import { isAuthenticated, logout } from './secret.js';

export function initAdmin() {
  // Check authentication
  if (!isAuthenticated()) {
    window.location.href = '/index.html';
    return;
  }
  
  renderAdminDashboard();
  setupEventListeners();
}

function renderAdminDashboard() {
  const container = document.querySelector('[data-admin-container]');
  if (!container) return;
  
  const { projects, posts, settings } = getData();
  
  container.innerHTML = `
    <div class="admin-header">
      <h1>LunaFyre Admin</h1>
      <button class="btn btn-ghost" data-logout>Logout</button>
    </div>
    
    <div class="admin-tabs">
      <button class="admin-tab active" data-tab="projects">Portfolio</button>
      <button class="admin-tab" data-tab="posts">Blog</button>
      <button class="admin-tab" data-tab="settings">Settings</button>
    </div>
    
    <div class="admin-content">
      <div class="admin-panel active" data-panel="projects">
        <div class="admin-panel__header">
          <h2>Portfolio Manager</h2>
          <button class="btn btn-primary" data-add-project>Add Project</button>
        </div>
        <div class="admin-table">
          ${renderProjectsTable(projects)}
        </div>
      </div>
      
      <div class="admin-panel" data-panel="posts">
        <div class="admin-panel__header">
          <h2>Blog Manager</h2>
          <button class="btn btn-primary" data-add-post>Add Post</button>
        </div>
        <div class="admin-table">
          ${renderPostsTable(posts)}
        </div>
      </div>
      
      <div class="admin-panel" data-panel="settings">
        <div class="admin-panel__header">
          <h2>Site Settings</h2>
        </div>
        <div class="admin-settings">
          ${renderSettingsForm(settings)}
        </div>
      </div>
    </div>
  `;
}

export function renderProjectsTable(projects) {
  if (projects.length === 0) {
    return '<p class="empty-state">No projects yet. Add your first one!</p>';
  }
  
  return `
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th>Featured</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${projects.map(project => `
          <tr data-project-id="${project.id}">
            <td>${project.title}</td>
            <td><span class="badge">${project.category}</span></td>
            <td>${project.featured ? '⭐' : ''}</td>
            <td class="actions">
              <button class="btn-icon" data-edit-project="${project.id}" title="Edit">✏️</button>
              <button class="btn-icon" data-delete-project="${project.id}" title="Delete">🗑️</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

export function renderPostsTable(posts) {
  if (posts.length === 0) {
    return '<p class="empty-state">No posts yet. Add your first one!</p>';
  }
  
  return `
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${posts.map(post => `
          <tr data-post-id="${post.id}">
            <td>${post.title}</td>
            <td><span class="badge">${post.category}</span></td>
            <td>${post.date}</td>
            <td class="actions">
              <button class="btn-icon" data-edit-post="${post.id}" title="Edit">✏️</button>
              <button class="btn-icon" data-delete-post="${post.id}" title="Delete">🗑️</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function renderSettingsForm(settings) {
  return `
    <form class="settings-form" data-settings-form>
      <div class="form-group">
        <label for="heroHeadline">Hero Headline</label>
        <input type="text" id="heroHeadline" name="heroHeadline" value="${settings.heroHeadline}" />
      </div>
      
      <div class="form-group">
        <label for="heroSubheadline">Hero Subheadline</label>
        <textarea id="heroSubheadline" name="heroSubheadline" rows="3">${settings.heroSubheadline}</textarea>
      </div>
      
      <button type="submit" class="btn btn-primary">Save Settings</button>
    </form>
  `;
}

function setupEventListeners() {
  const container = document.querySelector('[data-admin-container]');
  
  // Tab switching
  container.addEventListener('click', (e) => {
    const tabButton = e.target.closest('[data-tab]');
    if (tabButton) {
      const tabName = tabButton.getAttribute('data-tab');
      switchTab(tabName);
    }
    
    // Logout
    if (e.target.closest('[data-logout]')) {
      logout();
      window.location.href = '/index.html';
    }
    
    // Add project
    if (e.target.closest('[data-add-project]')) {
      showProjectModal();
    }
    
    // Edit project
    const editProjectBtn = e.target.closest('[data-edit-project]');
    if (editProjectBtn) {
      const projectId = editProjectBtn.getAttribute('data-edit-project');
      showProjectModal(projectId);
    }
    
    // Delete project
    const deleteProjectBtn = e.target.closest('[data-delete-project]');
    if (deleteProjectBtn) {
      const projectId = deleteProjectBtn.getAttribute('data-delete-project');
      deleteProject(projectId);
    }
    
    // Add post
    if (e.target.closest('[data-add-post]')) {
      showPostModal();
    }
    
    // Edit post
    const editPostBtn = e.target.closest('[data-edit-post]');
    if (editPostBtn) {
      const postId = editPostBtn.getAttribute('data-edit-post');
      showPostModal(postId);
    }
    
    // Delete post
    const deletePostBtn = e.target.closest('[data-delete-post]');
    if (deletePostBtn) {
      const postId = deletePostBtn.getAttribute('data-delete-post');
      deletePost(postId);
    }
  });
  
  // Settings form
  container.addEventListener('submit', (e) => {
    if (e.target.matches('[data-settings-form]')) {
      e.preventDefault();
      const formData = new FormData(e.target);
      const newSettings = Object.fromEntries(formData);
      saveSettings(newSettings);
      showNotification('Settings saved successfully!');
    }
  });
}

function switchTab(tabName) {
  document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.admin-panel').forEach(panel => panel.classList.remove('active'));
  
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  document.querySelector(`[data-panel="${tabName}"]`).classList.add('active');
}

function showProjectModal(projectId = null) {
  const { projects } = getData();
  const project = projectId ? projects.find(p => p.id === projectId) : null;
  const isEdit = !!project;
  
  const modal = document.createElement('div');
  modal.className = 'admin-modal';
  modal.innerHTML = `
    <div class="admin-modal__backdrop"></div>
    <div class="admin-modal__content">
      <div class="admin-modal__header">
        <h3>${isEdit ? 'Edit Project' : 'Add Project'}</h3>
        <button class="admin-modal__close">&times;</button>
      </div>
      <form class="admin-modal__form" data-project-form>
        <input type="hidden" name="id" value="${project?.id || ''}" />
        
        <div class="form-group">
          <label for="title">Title</label>
          <input type="text" id="title" name="title" value="${project?.title || ''}" required />
        </div>
        
        <div class="form-group">
          <label for="category">Category</label>
          <select id="category" name="category" required>
            <option value="Web" ${project?.category === 'Web' ? 'selected' : ''}>Web</option>
            <option value="Branding" ${project?.category === 'Branding' ? 'selected' : ''}>Branding</option>
            <option value="Products" ${project?.category === 'Products' ? 'selected' : ''}>Products</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="description">Description</label>
          <textarea id="description" name="description" rows="3" required>${project?.description || ''}</textarea>
        </div>
        
        <div class="form-group">
          <label for="color">Color (hex)</label>
          <input type="text" id="color" name="color" value="${project?.color || '#FF4D00'}" placeholder="#FF4D00" required />
        </div>
        
        <div class="form-group">
          <label for="link">Link</label>
          <input type="text" id="link" name="link" value="${project?.link || '#'}" required />
        </div>
        
        <div class="form-group checkbox">
          <label>
            <input type="checkbox" name="featured" ${project?.featured ? 'checked' : ''} />
            Featured Project
          </label>
        </div>
        
        <div class="form-actions">
          <button type="button" class="btn btn-ghost admin-modal__close">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Add'} Project</button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('visible'), 10);
  
  // Close handlers
  modal.querySelectorAll('.admin-modal__close, .admin-modal__backdrop').forEach(el => {
    el.addEventListener('click', () => {
      modal.classList.remove('visible');
      setTimeout(() => modal.remove(), 300);
    });
  });
  
  // Form submit
  modal.querySelector('[data-project-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data.featured = formData.has('featured');
    
    if (isEdit) {
      editProject(projectId, data);
    } else {
      addProject(data);
    }
    
    modal.classList.remove('visible');
    setTimeout(() => modal.remove(), 300);
  });
}

function showPostModal(postId = null) {
  const { posts } = getData();
  const post = postId ? posts.find(p => p.id === postId) : null;
  const isEdit = !!post;
  
  const modal = document.createElement('div');
  modal.className = 'admin-modal';
  modal.innerHTML = `
    <div class="admin-modal__backdrop"></div>
    <div class="admin-modal__content">
      <div class="admin-modal__header">
        <h3>${isEdit ? 'Edit Post' : 'Add Post'}</h3>
        <button class="admin-modal__close">&times;</button>
      </div>
      <form class="admin-modal__form" data-post-form>
        <input type="hidden" name="id" value="${post?.id || ''}" />
        
        <div class="form-group">
          <label for="title">Title</label>
          <input type="text" id="title" name="title" value="${post?.title || ''}" required />
        </div>
        
        <div class="form-group">
          <label for="category">Category</label>
          <select id="category" name="category" required>
            <option value="Design" ${post?.category === 'Design' ? 'selected' : ''}>Design</option>
            <option value="Dev" ${post?.category === 'Dev' ? 'selected' : ''}>Dev</option>
            <option value="Strategy" ${post?.category === 'Strategy' ? 'selected' : ''}>Strategy</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="excerpt">Excerpt</label>
          <textarea id="excerpt" name="excerpt" rows="3" required>${post?.excerpt || ''}</textarea>
        </div>
        
        <div class="form-group">
          <label for="date">Date</label>
          <input type="date" id="date" name="date" value="${post?.date || new Date().toISOString().split('T')[0]}" required />
        </div>
        
        <div class="form-group">
          <label for="readTime">Read Time</label>
          <input type="text" id="readTime" name="readTime" value="${post?.readTime || '5 min'}" placeholder="5 min" required />
        </div>
        
        <div class="form-actions">
          <button type="button" class="btn btn-ghost admin-modal__close">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Add'} Post</button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('visible'), 10);
  
  // Close handlers
  modal.querySelectorAll('.admin-modal__close, .admin-modal__backdrop').forEach(el => {
    el.addEventListener('click', () => {
      modal.classList.remove('visible');
      setTimeout(() => modal.remove(), 300);
    });
  });
  
  // Form submit
  modal.querySelector('[data-post-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    if (isEdit) {
      editPost(postId, data);
    } else {
      addPost(data);
    }
    
    modal.classList.remove('visible');
    setTimeout(() => modal.remove(), 300);
  });
}

export function addProject(data) {
  const { projects } = getData();
  const newProject = {
    ...data,
    id: `proj-${Date.now()}`
  };
  projects.push(newProject);
  saveProjects(projects);
  refreshProjectsTable();
  showNotification('Project added successfully!');
}

export function editProject(id, data) {
  const { projects } = getData();
  const index = projects.findIndex(p => p.id === id);
  if (index !== -1) {
    projects[index] = { ...projects[index], ...data };
    saveProjects(projects);
    refreshProjectsTable();
    showNotification('Project updated successfully!');
  }
}

export function deleteProject(id) {
  if (!confirm('Are you sure you want to delete this project?')) return;
  
  const { projects } = getData();
  const filtered = projects.filter(p => p.id !== id);
  saveProjects(filtered);
  refreshProjectsTable();
  showNotification('Project deleted successfully!');
}

export function addPost(data) {
  const { posts } = getData();
  const newPost = {
    ...data,
    id: `post-${Date.now()}`
  };
  posts.push(newPost);
  savePosts(posts);
  refreshPostsTable();
  showNotification('Post added successfully!');
}

export function editPost(id, data) {
  const { posts } = getData();
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    posts[index] = { ...posts[index], ...data };
    savePosts(posts);
    refreshPostsTable();
    showNotification('Post updated successfully!');
  }
}

export function deletePost(id) {
  if (!confirm('Are you sure you want to delete this post?')) return;
  
  const { posts } = getData();
  const filtered = posts.filter(p => p.id !== id);
  savePosts(filtered);
  refreshPostsTable();
  showNotification('Post deleted successfully!');
}

function refreshProjectsTable() {
  const { projects } = getData();
  const tableContainer = document.querySelector('[data-panel="projects"] .admin-table');
  if (tableContainer) {
    tableContainer.innerHTML = renderProjectsTable(projects);
  }
}

function refreshPostsTable() {
  const { posts } = getData();
  const tableContainer = document.querySelector('[data-panel="posts"] .admin-table');
  if (tableContainer) {
    tableContainer.innerHTML = renderPostsTable(posts);
  }
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => notification.classList.add('visible'), 10);
  setTimeout(() => {
    notification.classList.remove('visible');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}
