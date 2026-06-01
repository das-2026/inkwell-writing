# Inkwell - Complete Authentication & Database Guide

## Overview

The Inkwell learning app now includes a complete authentication system with Supabase for user management and progress tracking.

## New Components

### 1. **landing.html** - Public Landing Page
- Marketing/showcase page
- Sign In and Get Started buttons
- Information about features
- No authentication required

### 2. **auth.html** - Authentication Page
- Login and signup forms
- Email/password authentication
- Role selection for new users (student/teacher/parent)
- Redirects to appropriate dashboard after auth

### 3. **dashboard.html** - User Dashboard
- Shows user profile and progress
- Quick links to learning app
- Progress visualization
- Only accessible to authenticated students/teachers/parents

### 4. **admin.html** - Admin Dashboard
- User management
- Learning statistics
- Progress tracking
- Configuration page for Supabase settings
- Only accessible to admin users

### 5. **setup.html** - Setup Guide
- Step-by-step Supabase configuration
- Form to enter API keys
- Easy onboarding for new installations

## Architecture

```
┌─────────────────────────────────────────────┐
│         Public (No Auth Required)           │
│  landing.html  →  setup.html                │
└────────────────┬────────────────────────────┘
                 ↓
        ┌─────────────────────┐
        │   auth.html         │
        │ (Email/Password)    │
        │  + Supabase Auth    │
        └────────┬────────────┘
                 ↓
    ┌────────────┴────────────┐
    ↓                         ↓
┌──────────────┐      ┌──────────────┐
│ dashboard.html│      │ admin.html   │
│ (User View)  │      │ (Admin View) │
└──────────────┘      └──────────────┘
    ↓                         ↓
  index.html            (Stats & Users)
  (Learning App)
```

## File Structure

```
das-aitutor-app/
├── landing.html              ← Public landing page
├── auth.html                 ← Authentication UI
├── dashboard.html            ← User progress dashboard
├── admin.html                ← Admin dashboard
├── setup.html                ← Setup wizard
├── index.html                ← Main learning app
├── modules.json              ← Course content
├── js/
│   ├── auth.js              ← Auth form handlers
│   ├── supabase-config.js   ← Supabase client & queries
│   └── admin.js             ← Admin dashboard logic
├── SUPABASE_SETUP.md        ← Detailed Supabase guide
└── API_SETUP_GUIDE.md       ← AI API configuration
```

## Quick Start

### For Users

1. Visit **landing.html** - See features and benefits
2. Click **"Get Started"** → Goes to **auth.html** in signup mode
3. Create account with email, password, and name
4. Select role (student/teacher/parent)
5. Redirected to **dashboard.html** to see progress
6. Click **"Continue Learning"** to go to **index.html**

### For Admins

1. Go to **setup.html** first
2. Follow the Supabase setup steps
3. Enter Supabase API keys and click **"Save Configuration"**
4. Create admin account in auth system
5. Update their role to `admin` in Supabase
6. Access **admin.html** to see user statistics

## Database Schema

### profiles table
```
id (UUID)              → User ID from auth
email (TEXT)           → User email
full_name (TEXT)       → Display name
role (TEXT)            → 'student', 'teacher', 'parent', 'admin'
created_at (TIMESTAMP) → Account creation time
last_login (TIMESTAMP) → Last login time
```

### progress table
```
id (SERIAL)                    → Unique record ID
user_id (UUID)                 → Links to profiles.id
module_id (INTEGER)            → 0-3 (4 modules)
slides_seen (INTEGER[])        → Array of viewed slides
practices_completed (JSONB)    → JSON object of completed practices
module_done (BOOLEAN)          → Is module completed?
created_at (TIMESTAMP)         → When progress started
updated_at (TIMESTAMP)         → Last update
```

## Authentication Flow

```
User visits app
      ↓
Check authentication status
      ├─ NOT authenticated → redirect to landing.html
      ├─ Student/Teacher → redirect to dashboard.html
      └─ Admin → redirect to admin.html
      
Sign Up Flow:
1. User enters email, password, name, role
2. Supabase creates auth user
3. App creates profile record with role
4. User automatically logged in
5. Redirected to dashboard.html

Sign In Flow:
1. User enters email and password
2. Supabase authenticates
3. App checks role from profile
4. Redirected to dashboard.html or admin.html
```

## Configuration

### Option 1: Setup Wizard (Recommended)
1. Open **setup.html**
2. Follow the steps to create Supabase project
3. Enter API keys in the form
4. Configuration automatically saved to localStorage

### Option 2: Manual Configuration
In browser console:
```javascript
localStorage.setItem('supabase_url', 'https://YOUR_PROJECT_ID.supabase.co');
localStorage.setItem('supabase_key', 'YOUR_ANON_KEY');
window.location.reload();
```

### Option 3: Admin Dashboard
1. Login as admin
2. Go to admin.html → Settings
3. Enter API keys and save

## Security Features

✅ **Row Level Security (RLS)**
- Users can only see their own data
- Admins can see all data
- Enforced at database level

✅ **Password Security**
- Minimum 6 characters
- Hashed by Supabase
- No passwords stored in localStorage

✅ **Session Management**
- JWT tokens from Supabase
- Automatic token refresh
- Logout clears all data

✅ **API Key Protection**
- Anon key (limited permissions)
- Service role key kept private
- Keys not committed to version control

## Common Tasks

### Create an Admin User

1. Sign up normally through auth.html
2. Go to Supabase dashboard → SQL Editor
3. Run:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'user@example.com';
```
4. Logout and login again
5. You'll be redirected to admin.html

### Check User Progress

In admin dashboard → Progress Stats:
- See modules completed per user
- View overall progress percentage
- Track which users are active

### Reset User Password

1. User clicks "Forgot Password" (if implemented)
2. Or manually in Supabase dashboard:
   - Go to Authentication → Users
   - Click user email
   - Click "Reset password"

### Delete User Account

In Supabase:
1. Authentication → Users
2. Click user
3. Click "Delete user"
4. All user data deleted due to CASCADE

## Troubleshooting

### "Supabase not configured" Error
**Solution:**
- Go to setup.html
- Enter Project URL and Anon Key
- Refresh page

### Can't create account
**Check:**
- Email format is valid
- Password is at least 6 characters
- Email not already registered
- Email provider enabled in Supabase

### Progress not saving
**Check:**
- User is authenticated
- Browser localStorage is enabled
- Network connection active
- Supabase project is active

### Admin dashboard not showing
**Check:**
- Your role is set to 'admin' in profiles table
- Clear browser cache
- Logout and login again

## Browser Compatibility

✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14+
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Local Development

### Test Locally
```bash
# Terminal 1: Start Python API server
python3 api_server.py

# Terminal 2: Start web server
python3 -m http.server 8001
```

Then visit:
- http://localhost:8001/landing.html
- http://localhost:8001/setup.html
- http://localhost:8001/auth.html

### Test Different Users
- Use incognito/private window for different user
- Or clear localStorage: `localStorage.clear()`

## Production Deployment

Before going live:

1. **Supabase**
   - [ ] Enable email confirmation
   - [ ] Set up password reset emails
   - [ ] Configure custom email domain
   - [ ] Review RLS policies
   - [ ] Set up backups

2. **App**
   - [ ] Use HTTPS only
   - [ ] Move API keys to environment variables
   - [ ] Update CORS settings
   - [ ] Test all user flows
   - [ ] Setup error logging
   - [ ] Add rate limiting

3. **Security**
   - [ ] Remove debug mode
   - [ ] Enable security headers
   - [ ] Setup SSL certificate
   - [ ] Configure firewall rules
   - [ ] Monitor failed auth attempts

## API Reference

### Supabase Config (js/supabase-config.js)

```javascript
getCurrentUser()              // Get logged-in user
getUserProfile(userId)        // Get user profile data
isAdmin(userId)               // Check if user is admin
getAllUsers()                 // Get all users (admin)
getUserProgress(userId)       // Get user learning progress
saveUserProgress(userId, mod, data)  // Save progress
getAllProgressStats()         // Get all stats (admin)
```

### Authentication (js/auth.js)

```javascript
signin(email, password)       // Login user
signup(email, password, name, role)  // Create account
logout()                      // Logout current user
```

## Next Steps

1. **Complete Supabase Setup**
   - Follow SUPABASE_SETUP.md
   - Create project and schema

2. **Test Authentication**
   - Create test accounts
   - Verify progress saves
   - Test admin features

3. **Customize (Optional)**
   - Add password reset
   - Add email verification
   - Add profile picture uploads
   - Add social login (Google/GitHub)

4. **Deploy**
   - Follow production checklist
   - Deploy to production server
   - Monitor for errors

## Support Resources

- **Supabase Docs**: https://supabase.com/docs
- **JavaScript Client**: https://supabase.com/docs/reference/javascript
- **Auth Guide**: https://supabase.com/docs/guides/auth
- **Database Guide**: https://supabase.com/docs/guides/database

## Files Changed

### New Files
- `auth.html` - Authentication interface
- `dashboard.html` - User dashboard
- `admin.html` - Admin interface
- `setup.html` - Setup wizard
- `js/auth.js` - Auth logic
- `js/supabase-config.js` - Supabase configuration
- `js/admin.js` - Admin dashboard logic
- `SUPABASE_SETUP.md` - Detailed setup guide
- `AUTH_GUIDE.md` - This file

### Modified Files
- `landing.html` - Links to auth.html
- `index.html` - (Future: Add auth check)

## Version History

**v1.0.0** - Initial authentication system
- Supabase authentication with email/password
- User roles: student, teacher, parent, admin
- User and admin dashboards
- Progress tracking in database
- Row Level Security policies

## License

Same as main Inkwell project

---

**Questions?** Check the SUPABASE_SETUP.md file or see troubleshooting section above.
