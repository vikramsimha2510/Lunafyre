// Contact form validation and submission

export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate
    const validation = validateForm(data);
    
    // Clear previous errors
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    form.querySelectorAll('.field-error').forEach(el => el.classList.remove('field-error'));
    
    if (!validation.valid) {
      // Show errors
      Object.keys(validation.errors).forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (field) {
          field.classList.add('field-error');
          const errorEl = document.createElement('span');
          errorEl.className = 'error-message';
          errorEl.textContent = validation.errors[fieldName];
          field.parentElement.appendChild(errorEl);
        }
      });
      return;
    }
    
    // Submit
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    try {
      await submitForm(data);
      showSuccessMessage(form);
      form.reset();
    } catch (error) {
      showErrorMessage(form, error.message);
    } finally {
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  });
  
  // Real-time validation
  const fields = form.querySelectorAll('input, textarea, select');
  fields.forEach(field => {
    field.addEventListener('blur', () => {
      const validation = validateField(field.name, field.value);
      const existingError = field.parentElement.querySelector('.error-message');
      
      if (existingError) existingError.remove();
      field.classList.remove('field-error');
      
      if (!validation.valid) {
        field.classList.add('field-error');
        const errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.textContent = validation.error;
        field.parentElement.appendChild(errorEl);
      }
    });
  });
}

export function validateField(name, value) {
  const validators = {
    name: (val) => {
      if (!val || val.trim().length === 0) return { valid: false, error: 'Name is required' };
      if (val.trim().length < 2) return { valid: false, error: 'Name must be at least 2 characters' };
      return { valid: true };
    },
    email: (val) => {
      if (!val || val.trim().length === 0) return { valid: false, error: 'Email is required' };
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) return { valid: false, error: 'Please enter a valid email' };
      return { valid: true };
    },
    budget: (val) => {
      if (!val) return { valid: false, error: 'Please select a budget range' };
      return { valid: true };
    },
    projectType: (val) => {
      if (!val) return { valid: false, error: 'Please select a project type' };
      return { valid: true };
    },
    message: (val) => {
      if (!val || val.trim().length === 0) return { valid: false, error: 'Message is required' };
      if (val.trim().length < 10) return { valid: false, error: 'Message must be at least 10 characters' };
      return { valid: true };
    }
  };
  
  const validator = validators[name];
  if (!validator) return { valid: true };
  
  return validator(value);
}

export function validateForm(formData) {
  const errors = {};
  
  Object.keys(formData).forEach(fieldName => {
    const validation = validateField(fieldName, formData[fieldName]);
    if (!validation.valid) {
      errors[fieldName] = validation.error;
    }
  });
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function submitForm(data) {
  // Simulate async submission
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Form submitted:', data);
      resolve({ success: true });
    }, 1500);
  });
}

function showSuccessMessage(form) {
  const successEl = document.createElement('div');
  successEl.className = 'form-success';
  successEl.innerHTML = `
    <div class="success-icon">✓</div>
    <h3>Message Sent!</h3>
    <p>We'll get back to you within 24 hours.</p>
  `;
  form.style.display = 'none';
  form.parentElement.appendChild(successEl);
  
  setTimeout(() => {
    successEl.classList.add('visible');
  }, 100);
}

function showErrorMessage(form, message) {
  const errorEl = document.createElement('div');
  errorEl.className = 'form-error';
  errorEl.textContent = message || 'Something went wrong. Please try again.';
  form.prepend(errorEl);
  
  setTimeout(() => {
    errorEl.remove();
  }, 5000);
}
