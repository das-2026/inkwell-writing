// Supabase Configuration
// Get these from your Supabase project settings

const SUPABASE_URL = localStorage.getItem('supabase_url') || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = localStorage.getItem('supabase_key') || 'your-anon-key';

// Initialize Supabase client - wait for library to load if needed
let supabase;
if (window.supabase && window.supabase.createClient) {
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
  // Fallback: retry after a short delay
  setTimeout(() => {
    if (window.supabase && window.supabase.createClient) {
      supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
  }, 100);
}

// Check if configured
function isSupabaseConfigured() {
  return SUPABASE_URL.includes('supabase.co') && SUPABASE_ANON_KEY.length > 0;
}

// For setup page to configure Supabase
function setSupabaseConfig(url, key) {
  localStorage.setItem('supabase_url', url);
  localStorage.setItem('supabase_key', key);
  window.location.reload();
}

// Get current user
async function getCurrentUser() {
  try {
    if (!supabase) return null;
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch (error) {
    return null;
  }
}

// Get user profile
async function getUserProfile(userId) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
}

// Get admin status
async function isAdmin(userId) {
  try {
    const profile = await getUserProfile(userId);
    return profile && profile.role === 'admin';
  } catch (error) {
    return false;
  }
}

// Get all users (admin only)
async function getAllUsers() {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error('Not authenticated');
    
    const admin = await isAdmin(user.id);
    if (!admin) throw new Error('Not authorized');
    
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, full_name, role, created_at, last_login');
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
}

// Get user learning progress
async function getUserProgress(userId) {
  try {
    const { data, error } = await supabase
      .from('progress')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting progress:', error);
    return [];
  }
}

// Save user progress
async function saveUserProgress(userId, moduleIndex, progressData) {
  try {
    const { data, error } = await supabase
      .from('progress')
      .upsert({
        user_id: userId,
        module_id: moduleIndex,
        slides_seen: progressData.slidesSeen ? Array.from(progressData.slidesSeen) : [],
        practices_completed: progressData.practicesCompleted || {},
        module_done: progressData.done || false,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,module_id' });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error saving progress:', error);
    return null;
  }
}

// Get all progress stats for admin dashboard
async function getAllProgressStats() {
  try {
    const user = await getCurrentUser();
    if (!user) throw new Error('Not authenticated');
    
    const admin = await isAdmin(user.id);
    if (!admin) throw new Error('Not authorized');
    
    const { data, error } = await supabase
      .from('progress')
      .select('user_id, module_id, module_done, updated_at');
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting stats:', error);
    return [];
  }
}
