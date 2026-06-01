// Authentication Handler

let isSignupMode = false;

function toggleForm() {
  isSignupMode = !isSignupMode;
  updateFormUI();
}

function switchToSignup() {
  isSignupMode = true;
  updateFormUI();
}

function updateFormUI() {
  const formTitle = document.getElementById('formTitle');
  const formSubtitle = document.getElementById('formSubtitle');
  const nameGroup = document.getElementById('nameGroup');
  const roleSelector = document.getElementById('roleSelector');
  const submitBtn = document.getElementById('submitText');
  const toggleText = document.getElementById('toggleText');
  const toggle = document.querySelector('.toggle-form a');
  
  if (isSignupMode) {
    formTitle.textContent = 'Create Account';
    formSubtitle.textContent = 'Join Inkwell today';
    nameGroup.style.display = 'block';
    roleSelector.classList.add('show');
    submitBtn.textContent = 'Create Account';
    toggleText.textContent = 'Already have an account? ';
    toggle.textContent = 'Sign in here';
  } else {
    formTitle.textContent = 'Sign In';
    formSubtitle.textContent = 'Welcome back to Inkwell';
    nameGroup.style.display = 'none';
    roleSelector.classList.remove('show');
    submitBtn.textContent = 'Sign In';
    toggleText.textContent = "Don't have an account? ";
    toggle.textContent = 'Sign up here';
  }
}

// Handle form submission
document.getElementById('authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Clear errors
  document.querySelectorAll('.error').forEach(el => el.classList.remove('show'));
  document.getElementById('successMsg').classList.remove('show');
  
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const fullname = document.getElementById('fullname').value.trim();
  const role = document.getElementById('role').value;
  
  // Validation
  if (!email) {
    showError('emailError', 'Email is required');
    return;
  }
  
  if (!password || password.length < 6) {
    showError('passwordError', 'Password must be at least 6 characters');
    return;
  }
  
  if (isSignupMode && !fullname) {
    showError('nameError', 'Full name is required');
    return;
  }
  
  // Show loading
  const submitBtn = document.getElementById('submitBtn');
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner"></span>Processing...';
  
  try {
    if (isSignupMode) {
      await signup(email, password, fullname, role);
    } else {
      await signin(email, password);
    }
  } catch (error) {
    showError('generalError', error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});

async function signin(email, password) {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. Please set up database first.');
  }
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  
  if (error) throw error;
  
  // Update last login
  if (data.user) {
    await supabase
      .from('profiles')
      .update({ last_login: new Date().toISOString() })
      .eq('id', data.user.id);
    
    // Check if admin
    const profile = await getUserProfile(data.user.id);
    if (profile && profile.role === 'admin') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'dashboard.html';
    }
  }
}

async function signup(email, password, fullname, role) {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. Please set up database first.');
  }
  
  // Sign up
  const { data, error: signupError } = await supabase.auth.signUp({
    email,
    password
  });
  
  if (signupError) throw signupError;
  
  if (data.user) {
    // Create profile
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        email,
        full_name: fullname,
        role: role || 'student',
        created_at: new Date().toISOString()
      });
    
    if (profileError) throw profileError;
    
    showSuccess('Account created! Redirecting...');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  }
}

async function logout() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    window.location.href = 'landing.html';
  } catch (error) {
    console.error('Error logging out:', error);
  }
}

function showError(elementId, message) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.classList.add('show');
}

function showSuccess(message) {
  const element = document.getElementById('successMsg');
  element.textContent = message;
  element.classList.add('show');
}

// Check if already logged in - wait for functions to be defined
async function checkAuthStatus() {
  if (typeof getCurrentUser === 'undefined') {
    // Retry after a short delay
    setTimeout(checkAuthStatus, 100);
    return;
  }
  
  const user = await getCurrentUser();
  if (user && !window.location.href.includes('auth.html')) {
    // Already logged in, redirect to appropriate dashboard
    const isAdminUser = await isAdmin(user.id);
    if (isAdminUser) {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'dashboard.html';
    }
  }
}

window.addEventListener('load', checkAuthStatus);
