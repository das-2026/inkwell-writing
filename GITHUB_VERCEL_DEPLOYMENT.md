# GitHub + Vercel Deployment Guide

## Overview

This guide will deploy Inkwell to production using GitHub + Vercel. Vercel handles both static files and the Python serverless API.

## Architecture

```
Your Local Machine
    ↓
GitHub Repository
    ↓
Vercel (CI/CD)
    ├─ api/index.py → Serverless Functions
    └─ *.html, *.json, *.js, *.css → Static Files
```

## Step 1: Prepare Your Local Repository

### 1.1 Initialize Git (if not already done)

```bash
cd /Users/user/Desktop/das-aitutor-app

# Check if git is initialized
ls -la | grep .git

# If not initialized:
git init
```

### 1.2 Verify All Files are Ready

Check that these critical files exist:
```bash
ls -la vercel.json         # ✓ Vercel configuration
ls -la api/index.py        # ✓ API backend
ls -la requirements.txt     # ✓ Python dependencies
ls -la index.html          # ✓ Main learning app
ls -la modules.json        # ✓ Course content
```

### 1.3 Stage and Commit Files

```bash
# Add all files
git add .

# Verify changes
git status

# Commit with a message
git commit -m "Initial Inkwell deployment - modules, API, and frontend"
```

## Step 2: Create GitHub Repository

### 2.1 Create a New Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `inkwell-ai-tutor`
3. **Description**: "AI-powered English writing tutor with personalized feedback"
4. **Visibility**: Public (required for free Vercel deployment)
5. Click **Create repository**

### 2.2 Push Your Local Code to GitHub

After creating the repo, GitHub shows you these commands. Run them:

```bash
cd /Users/user/Desktop/das-aitutor-app

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 2.3 Verify on GitHub

1. Go to your repository: `https://github.com/YOUR_USERNAME/inkwell-ai-tutor`
2. Verify all files are there:
   - `index.html`
   - `api/index.py`
   - `vercel.json`
   - `modules.json`

## Step 3: Deploy to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com/signup](https://vercel.com/signup)
2. Click **Continue with GitHub**
3. Authorize Vercel to access your GitHub account

### 3.2 Import Your Repository

1. After authorizing, you're in Vercel dashboard
2. Click **Add New...** → **Project**
3. Click **Import Git Repository**
4. Search for `inkwell-ai-tutor` and click **Import**

### 3.3 Configure Build Settings

Vercel should auto-detect your settings, but verify:

- **Framework**: Other
- **Build Command**: Leave empty (we don't need a build)
- **Output Directory**: Leave empty
- **Install Command**: `pip install -r requirements.txt`

**Important**: Make sure **"Auto-detect Python runtime"** is enabled.

### 3.4 Add Environment Variables

This is **critical** - without these, your API won't work:

1. In Vercel project settings, go to **Environment Variables**
2. Add these variables:

| Variable | Value | Get from |
|----------|-------|----------|
| `ANTHROPIC_API_KEY` | (from your .env file) | Your local .env |
| `ELEVENLABS_API_KEY` | (from your .env file) | Your local .env |
| `OPENAI_API_KEY` | (if available) | Your local .env |

**Do NOT paste your keys in code! Only in Vercel Environment Variables.**

### 3.5 Deploy

1. Click **Deploy**
2. Wait for deployment to complete (2-3 minutes)
3. You'll see: "Congratulations! Your project has been successfully deployed"

## Step 4: Configure Supabase for Production

After deployment, your app will be at: `https://inkwell-ai-tutor.vercel.app`

### 4.1 Open Setup Page

Visit: `https://inkwell-ai-tutor.vercel.app/setup.html`

### 4.2 Enter Supabase Details

- **Project URL**: `https://pafydyozxhumpkckxtww.supabase.co`
- **Anon Public Key**: `sb_publishable_ZTPZMSplwZl4IthhipKbQQ_2PEXBc96`

Click **Save Configuration**

## Step 5: Test Your Deployment

### 5.1 Test Homepage
Visit: `https://inkwell-ai-tutor.vercel.app/home.html`

You should see:
- ✓ Marketing homepage loads
- ✓ Feature cards display
- ✓ "Start Free" button works

### 5.2 Test Signup
Visit: `https://inkwell-ai-tutor.vercel.app/auth.html?mode=signup`

You should see:
- ✓ Signup form loads
- ✓ Can enter email/password
- ✓ Can select role

### 5.3 Test Learning Modules
After signup, visit: `https://inkwell-ai-tutor.vercel.app/index.html`

You should see:
- ✓ Modules dropdown shows all 4 modules
- ✓ Clicking a module loads the content
- ✓ Slides display with text and examples
- ✓ "✦ More examples" button appears
- ✓ Clicking button generates AI content
- ✓ Audio controls appear

### 5.4 Troubleshooting Modules Not Showing

If modules don't load:

1. **Check Console Errors** (F12 in browser)
   - Look for errors in red
   - Common: "API Error 500", "Fetch failed"

2. **Check API Status**
   - Visit: `https://inkwell-ai-tutor.vercel.app/api/health`
   - You should see: `{"status":"ok"}`

3. **Check Environment Variables**
   - In Vercel dashboard → Settings → Environment Variables
   - Verify all 3 variables are set
   - Redeploy if you made changes: **Deployments** → **... menu** → **Redeploy**

4. **Check Vercel Logs**
   - In Vercel dashboard → **Logs** tab
   - Look for Python errors

## Step 6: Updates and Maintenance

### Making Changes

After you make changes locally:

```bash
git add .
git commit -m "Your message"
git push origin main
```

Vercel will automatically redeploy!

### Checking Deployment Status

1. Go to your Vercel project dashboard
2. Click **Deployments** tab
3. Check status of your latest push

### Viewing Logs

To see what's happening during execution:

1. Click your latest deployment
2. Go to **Logs** tab
3. Expand any function to see details

## Common Issues & Solutions

### Issue: API returns 500 error

**Solution**: 
- Check environment variables in Vercel are set
- Redeploy: **Deployments** → select latest → click **... menu** → **Redeploy**

### Issue: Modules show as empty

**Solution**:
- Check browser console (F12) for fetch errors
- Verify modules.json exists in repo
- Check API_BASE_URL helper in index.html is working

### Issue: "Supabase not configured" message

**Solution**:
- Visit /setup.html on your deployed app
- Enter Supabase credentials
- Credentials are stored in localStorage (survives page refresh)

### Issue: Pages load as blank

**Solution**:
- Check browser console for JavaScript errors
- Verify all scripts load (check Network tab in F12)
- Try hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

## Custom Domain (Optional)

1. In Vercel dashboard → **Settings** → **Domains**
2. Click **Add** and enter your domain
3. Follow DNS configuration instructions
4. DNS changes can take 24-48 hours to propagate

## Performance Tips

- Vercel serves static files from global CDN (fast)
- Python functions cold-start ~1-2 seconds first time
- Subsequent calls are fast (< 100ms)
- For production, consider caching AI responses

## Monitoring

Check these regularly:

1. **Vercel Dashboard** → Logs for errors
2. **Supabase Dashboard** → User growth, API usage
3. **Browser Console** (on your app) → Client errors

## File Structure on Vercel

After deployment, Vercel's file structure is:

```
/
├── api/
│   └── index.py           ← Flask app
├── *.html                 ← Static files
├── modules.json           ← Static content
├── js/
│   ├── supabase-config.js
│   ├── auth.js
│   ├── admin.js
│   └── ...
├── css/
│   └── ...
└── vercel.json            ← Configuration
```

The `vercel.json` tells Vercel:
- Route `/api/*` to Python function
- Serve all other files as static

## Support

- **Vercel Issues**: https://vercel.com/docs
- **Python on Vercel**: https://vercel.com/docs/concepts/functions/serverless-functions/supported-languages#python
- **Supabase Issues**: https://supabase.com/docs

---

**Deployment Complete!** 🎉

Your app is now live and will automatically update when you push to GitHub.
