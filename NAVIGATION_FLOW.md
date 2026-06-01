# Inkwell App Navigation Flow

## New User Journey

The app now has a complete user onboarding and navigation flow:

### 1. **Home Page** (`home.html`) - Entry Point
**Status**: Public (no authentication required)
**Purpose**: Advertise the app and get users excited

**Features**:
- 🎯 Hero section with compelling headline
- ✨ Feature preview cards
- 📊 Statistics showing app value
- 💡 Value propositions
- 🚀 Clear "Start Free" call-to-action
- Beautiful gradient background with animations

**What happens**:
- If user is NOT logged in: Shows home page
- If user IS logged in: Automatically redirects to dashboard.html

**Navigation**:
- "Start Free" button → landing.html
- "Learn More" button → landing.html
- Logo click → back to home.html

---

### 2. **Landing Page** (`landing.html`) - Features & Sign-up
**Status**: Public (no authentication required)
**Purpose**: Show features and convince user to sign up

**Features**:
- 📚 Detailed feature descriptions
- 🏆 Social proof and stats
- 🔗 Navigation to sign up/login
- "Back" button to home.html

**Navigation**:
- "Sign In" → auth.html (login mode)
- "Get Started" → auth.html?mode=signup (signup mode)
- "← Back" → home.html
- Logo click → home.html

---

### 3. **Auth Page** (`auth.html`) - Login/Signup
**Status**: Public (no authentication required)
**Purpose**: Handle user authentication with Supabase

**Features**:
- 📝 Login form
- ✍️ Signup form with name and role selection
- 🔐 Email/password authentication
- 🔄 Toggle between login/signup

**After successful login/signup**:
- Student/Teacher/Parent → redirects to `dashboard.html`
- Admin → redirects to `admin.html`

---

### 4. **User Dashboard** (`dashboard.html`) - User Area
**Status**: Protected (requires authentication)
**Purpose**: Show user progress and quick access to learning

**Features**:
- 👤 User profile info
- 📈 Learning progress visualization
- 🎯 Quick action cards to continue learning
- 📊 Progress statistics
- Logout button

**Navigation**:
- "Continue Learning" → index.html
- "Open App" → index.html
- "Logout" → home.html

---

### 5. **Admin Dashboard** (`admin.html`) - Admin Area
**Status**: Protected (requires authentication + admin role)
**Purpose**: Manage users and view statistics

**Features**:
- 👥 User management
- 📊 Learning statistics
- ⚙️ Supabase configuration
- 📈 Progress tracking

**Navigation**:
- "Logout" → home.html
- Settings → Configure Supabase

---

### 6. **Learning App** (`index.html`) - Main Application
**Status**: Protected (requires authentication)
**Purpose**: Core learning experience with lessons and practice

**Features**:
- 📚 4 core modules
- 📖 32+ interactive slides
- ✏️ 100+ practice tasks
- 🎙️ Audio narration
- ✦ AI feedback
- 📊 Progress tracking
- 🖥️ Offline-capable (PWA)

**Auth Check**:
- If user is NOT logged in: Redirects to `home.html`
- If user IS logged in: Shows learning app

---

## Complete User Flow Chart

```
┌─────────────────────────────────────────────────────────┐
│  UNAUTHENTICATED USER (Not logged in)                   │
└─────────────┬───────────────────────────────────────────┘
              │
              ▼
        [home.html] ◄─────── Entry Point
         ↙        ↘
   (Logged in?)   (Not logged in)
    Redirect        │
   to dashboard     ▼
              [landing.html]
                 ↙      ↘
            (Features)  (Sign Up/Login)
               │          │
               └────┬─────┘
                    ▼
              [auth.html]
          (Email + Password)
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
      Login      Signup      Forgot
        │           │        Password
        └───┬───────┘
            ▼
        [Verify credentials]
            │
    ┌───────┴────────┐
    ▼                ▼
 [dashboard.html]  [admin.html]
 (User View)       (Admin View)
    │                │
    │ "Start         │ "Manage
    │  Learning"     │  Users"
    │                │
    ▼                ▼
[index.html] ◄──── Learning App
 (Main App)    (Protected)
 - Modules
 - Practice
 - AI Feedback
 - Progress
```

---

## Authentication Flow Details

### Login Flow
1. User visits app → home.html
2. System checks if logged in (via Supabase)
3. If logged in → redirect to dashboard.html
4. If not logged in → show home page
5. User clicks "Start Free" → landing.html
6. User clicks "Sign In" → auth.html
7. User enters email/password → Supabase authenticates
8. Success → redirect to dashboard.html
9. Click "Continue Learning" → index.html

### Signup Flow
1. User visits app → home.html
2. User clicks "Get Started" → landing.html
3. User clicks "Get Started" → auth.html?mode=signup
4. User fills form (email, password, name, role)
5. Supabase creates account and profile
6. User auto-logged in → redirect to dashboard.html
7. Click "Continue Learning" → index.html

### Logout Flow
1. User in dashboard.html or admin.html
2. Clicks "Logout" button
3. Clears authentication session
4. Redirected to home.html
5. Authentication check fails
6. Shows home page

---

## Key Files

| File | Purpose | Status | Auth Required |
|------|---------|--------|----------------|
| home.html | Homepage/entry point | Public | No |
| landing.html | Features & marketing | Public | No |
| auth.html | Login/signup | Public | No |
| dashboard.html | User progress area | Protected | Yes |
| admin.html | Admin panel | Protected | Yes (+ admin role) |
| index.html | Learning app | Protected | Yes |

---

## Authentication Implementation

### Supabase Integration
- `js/supabase-config.js` - Client config and database queries
- `js/auth.js` - Authentication form handlers
- `js/admin.js` - Admin dashboard logic

### Key Functions
- `getCurrentUser()` - Get logged-in user
- `signin(email, password)` - Login
- `signup(email, password, name, role)` - Create account
- `logout()` - Clear session

### Session Management
- JWT tokens from Supabase
- Auto token refresh
- Automatic role-based redirects

---

## Testing the Flow

### Test Unauthenticated
1. Start servers: `python3 api_server.py` & `python3 -m http.server 8001`
2. Visit: http://localhost:8001/home.html
3. See homepage (no auth required)
4. Click "Start Free"
5. See landing page

### Test Authentication
1. From landing.html, click "Get Started"
2. Fill signup form (test@example.com, password, name, select role)
3. Should redirect to dashboard.html
4. See user info and progress

### Test Protected Page
1. Try to visit http://localhost:8001/index.html directly
2. Should redirect to home.html (not logged in)
3. Login via auth flow
4. Now can access index.html
5. Should show learning app

### Test Admin
1. Signup as normal user
2. Go to Supabase dashboard
3. Update user role to 'admin'
4. Logout and login again
5. Should redirect to admin.html instead of dashboard.html

---

## Customization Options

### Change Entry Point
Currently: home.html
To use landing.html as entry: Change all home.html links to landing.html

### Disable Auth Requirement
Remove auth check in index.html head section if you want public app

### Add Forgot Password
Extend auth.html with forgot password form and Supabase recovery endpoints

### Add Social Login
Configure Supabase OAuth providers (Google, GitHub, etc.) in auth.html

---

## Security Notes

✅ **Current Security**:
- Row Level Security on all database tables
- JWT token-based auth
- Automatic token refresh
- Admin role verification
- Logout clears session

⚠️ **For Production**:
- Enable email verification on signup
- Set up password reset emails
- Configure HTTPS only
- Add rate limiting on auth endpoints
- Monitor auth logs for suspicious activity
- Use environment variables for Supabase keys

---

## Mobile Responsiveness

All pages are fully responsive:
- ✓ Mobile phones (320px+)
- ✓ Tablets (768px+)
- ✓ Desktops (1024px+)
- ✓ PWA support (installable on mobile)

---

## Browser Support

Works on:
- ✓ Chrome/Edge 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Mobile browsers (iOS Safari, Chrome Mobile)

---

**Ready to launch!** Users now see a beautiful, engaging homepage before accessing the app. 🚀
