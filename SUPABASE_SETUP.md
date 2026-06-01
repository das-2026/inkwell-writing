# Supabase Setup Guide

This guide will help you set up Supabase (PostgreSQL + Auth) for the Inkwell learning application.

## Overview

Supabase provides:
- **Authentication**: User sign-up, sign-in, password management
- **Database**: Store user profiles, progress, and learning data
- **Real-time**: Live updates across devices (optional)
- **Storage**: Future file uploads and media (optional)

## Step 1: Create a Supabase Account

1. Go to https://supabase.com
2. Click **"Sign Up"**
3. Sign up with email and password, or use GitHub/Google
4. Verify your email

## Step 2: Create a New Project

1. Click **"New Project"** in your Supabase dashboard
2. Fill in:
   - **Project name**: `inkwell` (or your preference)
   - **Database password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users (e.g., `us-east-1`)
3. Click **"Create new project"**
4. Wait for the project to initialize (2-5 minutes)

## Step 3: Get Your API Keys

Once your project is ready:

1. In the left sidebar, click **"Settings"** → **"API"**
2. Copy these two values:
   - **Project URL** → This is your `SUPABASE_URL`
   - **anon public** key → This is your `SUPABASE_ANON_KEY`
3. Save these for later

## Step 4: Configure Database Schema

1. In the left sidebar, click **"SQL Editor"**
2. Click **"New query"**
3. Copy and paste the entire schema below:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  full_name TEXT,
  role TEXT CHECK (role IN ('student', 'teacher', 'parent', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP
);

-- Create progress table (tracks learning progress)
CREATE TABLE progress (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER CHECK (module_id BETWEEN 0 AND 3),
  slides_seen INTEGER[] DEFAULT ARRAY[]::INTEGER[],
  practices_completed JSONB DEFAULT '{}',
  module_done BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, module_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;

-- Profiles RLS Policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Progress RLS Policies
CREATE POLICY "Users can view their own progress"
  ON progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
  ON progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress"
  ON progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all progress"
  ON progress FOR SELECT
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- Create index for performance
CREATE INDEX idx_progress_user_id ON progress(user_id);
```

4. Click **"Run"** to execute the schema
5. You should see "Query successful" message

## Step 5: Enable Authentication

1. In the left sidebar, click **"Authentication"** → **"Providers"**
2. Make sure **"Email"** is enabled (it should be by default)
3. Click on **"Email"** and ensure:
   - ✅ "Enable email provider" is ON
   - ✅ "Confirm email" is OFF (for testing) - turn ON in production
4. Scroll down to **"Email Templates"** section
5. Keep default templates or customize them

## Step 6: Create Admin User

1. In the left sidebar, click **"Authentication"** → **"Users"**
2. Click **"Invite user"** or wait for someone to sign up
3. Add your admin email
4. Once the user is created, update their role in the database:
   - Click **"SQL Editor"**
   - Click **"New query"**
   - Run this query (replace `admin@example.com`):

```sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'admin@example.com';
```

## Step 7: Configure the App

Now that Supabase is set up, configure the app:

### Option A: Via Admin Dashboard
1. Go to `admin.html` after logging in
2. Scroll to **"Settings"**
3. Enter your:
   - **Supabase URL**: (from Step 3)
   - **Supabase Anon Key**: (from Step 3)
4. Click **"Save Configuration"**

### Option B: Via Browser Console
Open your browser console and run:

```javascript
setSupabaseConfig('https://YOUR_PROJECT_ID.supabase.co', 'YOUR_ANON_KEY');
```

### Option C: Manual LocalStorage
In browser console:

```javascript
localStorage.setItem('supabase_url', 'https://YOUR_PROJECT_ID.supabase.co');
localStorage.setItem('supabase_key', 'YOUR_ANON_KEY');
window.location.reload();
```

## Step 8: Test the Setup

1. Go to `landing.html`
2. Click **"Get Started"** or **"Sign In"**
3. Create a new account with email and password
4. You should be able to:
   - Sign up successfully
   - See your profile in the dashboard
   - Start learning modules
   - See your progress saved

## Troubleshooting

### "Supabase not configured" Error
- Make sure you've entered both the URL and Anon Key
- Clear your browser cache and reload
- Check that the URLs don't have extra spaces or quotes

### "Not authorized" Error
- Make sure your user role is set correctly in the `profiles` table
- For admin features, your role must be `'admin'`

### "RLS policy violation" Error
- This means Row Level Security is blocking access
- Check that your user_id matches in the query
- For admins, make sure their role is set to 'admin'

### Users Can't Sign Up
- Check that Email provider is enabled in Authentication settings
- If "Confirm email" is ON, users must click email link to verify
- Check spam folder for confirmation emails

### Progress Not Saving
- Make sure the progress table exists in your database
- Check that RLS policies are created correctly
- Verify user is authenticated before saving

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Inkwell App                       │
│                                                     │
│  landing.html → auth.html → dashboard.html/admin.html
│                      ↓
│              (Supabase Client)
│                      ↓
└──────────────────────┬──────────────────────────────┘
                       │
       ┌───────────────┼───────────────┐
       ↓               ↓               ↓
    Auth         Database          Storage
  (JWT Token)   (PostgreSQL)    (File Upload)
```

## Important Notes

⚠️ **Security Tips:**
- Never commit `supabase_url` or `supabase_key` to version control
- Use `SUPABASE_URL` for frontend (public)
- Use `SUPABASE_SERVICE_ROLE_KEY` only on backend (private) - not in this app yet
- In production, enable email verification
- Set up password reset emails
- Monitor Row Level Security policies

## Production Checklist

Before going live:
- [ ] Change database password from initial setup
- [ ] Enable email confirmation for sign-ups
- [ ] Set up custom email domain
- [ ] Review and restrict RLS policies
- [ ] Set up backup/recovery
- [ ] Enable HTTPS everywhere
- [ ] Add rate limiting to auth endpoints
- [ ] Monitor database performance
- [ ] Set up user support email
- [ ] Test all user flows thoroughly

## Next Steps

After Supabase is configured:
1. Create an admin user account
2. Test user sign-up and login
3. Verify progress saves when learning
4. Test admin dashboard features
5. Export your data regularly

## Support

- **Supabase Docs**: https://supabase.com/docs
- **Supabase Community**: https://discord.supabase.io
- **Authentication Docs**: https://supabase.com/docs/guides/auth
- **Database Docs**: https://supabase.com/docs/guides/database

## Quick Reference

| Component | Value |
|-----------|-------|
| Project URL | https://YOUR_ID.supabase.co |
| Anon Key | From Settings → API |
| Service Role | From Settings → API (backend only) |
| Database | PostgreSQL (auto-provisioned) |
| Auth Provider | Email/Password + Third-party |

---

Need help? Check the [Supabase Dashboard](https://app.supabase.com) or contact support.
