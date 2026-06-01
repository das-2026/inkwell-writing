// Admin Dashboard Logic

let currentUser = null;

// Initialize admin dashboard
window.addEventListener('load', async () => {
  try {
    // Check authentication
    const user = await getCurrentUser();
    if (!user) {
      window.location.href = 'auth.html';
      return;
    }
    
    currentUser = user;
    
    // Check admin status
    const admin = await isAdmin(user.id);
    if (!admin) {
      window.location.href = 'dashboard.html';
      return;
    }
    
    // Load user profile
    const profile = await getUserProfile(user.id);
    if (profile) {
      document.getElementById('userName').textContent = `${profile.full_name} (Admin)`;
    }
    
    // Load initial data
    await loadDashboardStats();
    
    // Setup navigation
    setupNavigation();
    
    // Load Supabase config if exists
    loadSupabaseConfig();
  } catch (error) {
    console.error('Error initializing admin dashboard:', error);
  }
});

async function loadDashboardStats() {
  try {
    const users = await getAllUsers();
    const allProgress = await getAllProgressStats();
    
    // Calculate stats
    const totalUsers = users.length;
    const activeToday = users.filter(u => {
      const lastLogin = new Date(u.last_login);
      const today = new Date();
      return lastLogin.toDateString() === today.toDateString();
    }).length;
    
    let modulesCompleted = 0;
    let totalProgress = 0;
    
    allProgress.forEach(p => {
      if (p.module_done) modulesCompleted++;
      if (p.module_id !== null) totalProgress += (p.module_done ? 100 : 0);
    });
    
    const avgProgress = allProgress.length > 0 ? Math.round(totalProgress / (allProgress.length * 100) * 100) : 0;
    
    // Update stats display
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('activeToday').textContent = activeToday;
    document.getElementById('modulesCompleted').textContent = modulesCompleted;
    document.getElementById('avgProgress').textContent = avgProgress + '%';
  } catch (error) {
    console.error('Error loading dashboard stats:', error);
  }
}

function setupNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      
      // Update active link
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      // Hide all sections
      document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
      
      // Show selected section
      const sectionEl = document.getElementById(section);
      if (sectionEl) {
        sectionEl.style.display = 'block';
        
        // Load section data
        if (section === 'users') loadUsers();
        if (section === 'progress') loadProgressStats();
        if (section === 'dashboard') loadDashboardStats();
      }
    });
  });
}

async function loadUsers() {
  try {
    const usersContent = document.getElementById('usersContent');
    const users = await getAllUsers();
    
    if (users.length === 0) {
      usersContent.innerHTML = '<p style="color: var(--ink-soft);">No users found.</p>';
      return;
    }
    
    let html = `
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
            <th>Last Login</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    users.forEach(user => {
      const joined = new Date(user.created_at).toLocaleDateString();
      const lastLogin = user.last_login ? new Date(user.last_login).toLocaleDateString() : 'Never';
      
      html += `
        <tr>
          <td>${user.full_name || 'N/A'}</td>
          <td>${user.email}</td>
          <td><span class="badge badge-${user.role}">${user.role}</span></td>
          <td>${joined}</td>
          <td>${lastLogin}</td>
        </tr>
      `;
    });
    
    html += '</tbody></table>';
    usersContent.innerHTML = html;
  } catch (error) {
    console.error('Error loading users:', error);
    document.getElementById('usersContent').innerHTML = `<div class="error">Error loading users: ${error.message}</div>`;
  }
}

async function loadProgressStats() {
  try {
    const progressContent = document.getElementById('progressContent');
    const allProgress = await getAllProgressStats();
    const users = await getAllUsers();
    
    // Group progress by user
    const progressByUser = {};
    users.forEach(u => {
      progressByUser[u.id] = { name: u.full_name, email: u.email, modules: 0, progress: 0 };
    });
    
    allProgress.forEach(p => {
      if (progressByUser[p.user_id]) {
        if (p.module_done) progressByUser[p.user_id].modules++;
        progressByUser[p.user_id].progress += 25; // 4 modules = 100%
      }
    });
    
    const userStats = Object.entries(progressByUser).map(([id, data]) => ({
      id,
      ...data,
      progress: Math.min(100, Math.round(data.progress))
    }));
    
    if (userStats.length === 0) {
      progressContent.innerHTML = '<p style="color: var(--ink-soft);">No progress data yet.</p>';
      return;
    }
    
    let html = `
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Modules Done</th>
            <th>Overall Progress</th>
          </tr>
        </thead>
        <tbody>
    `;
    
    userStats.forEach(user => {
      html += `
        <tr>
          <td>
            <div>${user.name || 'N/A'}</div>
            <div style="font-size: 0.85rem; color: var(--ink-soft);">${user.email}</div>
          </td>
          <td>${user.modules}/4</td>
          <td>
            <div style="background: var(--line); border-radius: 8px; height: 20px; overflow: hidden;">
              <div style="background: var(--green); height: 100%; width: ${user.progress}%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #fff;">
                ${user.progress}%
              </div>
            </div>
          </td>
        </tr>
      `;
    });
    
    html += '</tbody></table>';
    progressContent.innerHTML = html;
  } catch (error) {
    console.error('Error loading progress stats:', error);
    document.getElementById('progressContent').innerHTML = `<div class="error">Error loading stats: ${error.message}</div>`;
  }
}

function loadSupabaseConfig() {
  const url = localStorage.getItem('supabase_url') || '';
  const key = localStorage.getItem('supabase_key') || '';
  
  document.getElementById('supabaseUrl').value = url;
  document.getElementById('supabaseKey').value = key;
}

function saveSupabaseConfig() {
  const url = document.getElementById('supabaseUrl').value.trim();
  const key = document.getElementById('supabaseKey').value.trim();
  
  if (!url || !key) {
    showConfigMessage('Please fill in both fields', 'error');
    return;
  }
  
  localStorage.setItem('supabase_url', url);
  localStorage.setItem('supabase_key', key);
  
  showConfigMessage('Configuration saved! Reloading...', 'success');
  setTimeout(() => {
    window.location.reload();
  }, 1500);
}

function showConfigMessage(message, type) {
  const el = document.getElementById('configMessage');
  el.textContent = message;
  el.style.display = 'block';
  el.style.color = type === 'error' ? 'var(--coral)' : 'var(--ok)';
  el.style.background = type === 'error' ? '#ffe6e6' : '#e8f5e9';
  el.style.padding = '10px';
  el.style.borderRadius = '6px';
}
