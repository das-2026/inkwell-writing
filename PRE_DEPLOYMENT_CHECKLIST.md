# Pre-Deployment Checklist ✓

Run this checklist before pushing to GitHub and deploying to Vercel.

## Files Verification

- [x] `index.html` - Main learning app (API calls fixed)
- [x] `home.html` - Marketing homepage
- [x] `auth.html` - Login/signup
- [x] `dashboard.html` - User dashboard
- [x] `admin.html` - Admin panel
- [x] `setup.html` - Supabase configuration
- [x] `modules.json` - Course content
- [x] `manifest.json` - PWA manifest
- [x] `sw.js` - Service worker
- [x] `api/index.py` - Python Flask backend (Vercel serverless)
- [x] `vercel.json` - Vercel configuration
- [x] `requirements.txt` - Python dependencies
- [x] `.env.example` - Environment variable template
- [x] `.gitignore` - Git ignore rules
- [x] `js/` folder with:
  - [x] `supabase-config.js`
  - [x] `auth.js`
  - [x] `admin.js`

## Code Changes

- [x] **index.html**: Added `API_BASE_URL` helper function
- [x] **index.html**: Fixed hardcoded `localhost:5000` → `${API_BASE_URL}/api/grade-essay`
- [x] **api/index.py**: Added CORS configuration for Vercel
- [x] **api/index.py**: Added error handling for missing API keys
- [x] **vercel.json**: Updated routes for static + API files

## Environment Setup

- [x] `.env` file contains:
  - ANTHROPIC_API_KEY: ✓ (from your file)
  - ELEVENLABS_API_KEY: ✓ (from your file)
  - OPENAI_API_KEY: ✓ (placeholder is fine)

## API Configuration

- [x] Anthropic API key valid
- [x] ElevenLabs API key valid
- [x] API endpoints working on localhost
- [x] CORS headers properly configured

## Supabase Configuration

- [x] Supabase project URL: `https://pafydyozxhumpkckxtww.supabase.co`
- [x] Supabase anon key: `sb_publishable_ZTPZMSplwZl4IthhipKbQQ_2PEXBc96`
- [x] Note: These will be set in Vercel environment variables

## GitHub Repository

- [ ] Create GitHub account (if not already)
- [ ] Create new repository: `inkwell-ai-tutor`
- [ ] Set to **Public** (required for free Vercel)

## Local Git Setup

```bash
cd /Users/user/Desktop/das-aitutor-app

# Check git status
git status

# Stage all files
git add .

# Commit
git commit -m "Initial Inkwell deployment - fixed API endpoints"

# Push to GitHub (after adding remote)
git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git
git branch -M main
git push -u origin main
```

## Vercel Setup

- [ ] Create Vercel account
- [ ] Connect GitHub account to Vercel
- [ ] Import `inkwell-ai-tutor` repository
- [ ] Vercel should auto-detect Python runtime
- [ ] Add environment variables:
  - [ ] `ANTHROPIC_API_KEY`
  - [ ] `ELEVENLABS_API_KEY`
  - [ ] `OPENAI_API_KEY` (optional)
- [ ] Click Deploy
- [ ] Wait for deployment to complete

## Post-Deployment Testing

After Vercel deployment:

- [ ] Homepage loads: `https://your-app.vercel.app/home.html`
- [ ] Signup form works: `https://your-app.vercel.app/auth.html?mode=signup`
- [ ] Learning app loads: `https://your-app.vercel.app/index.html` (after signup)
- [ ] Modules dropdown shows all 4 modules
- [ ] Clicking a module loads content
- [ ] Slides display correctly
- [ ] AI feedback button works (calls `/api/grade-essay`)
- [ ] Setup page accessible: `https://your-app.vercel.app/setup.html`
- [ ] Supabase configuration saves

## Debugging Commands

If something doesn't work:

```bash
# Check Vercel logs
vercel logs <project-name> --follow

# Check API health
curl https://your-app.vercel.app/api/health

# Test API locally (before deployment)
curl -X POST http://localhost:5000/api/health
```

## Known Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| Modules don't show | API not found | Check Environment Variables in Vercel |
| API Error 500 | Missing API key | Set all env vars, redeploy |
| CORS error | Improper headers | Verify CORS config in api/index.py |
| Blank page | JS error | Check browser console (F12) |
| Offline not working | Service worker issue | Hard refresh (Ctrl+Shift+R) |

## Quick Commands Reference

```bash
# Commit changes
git add .
git commit -m "Description"
git push origin main  # Vercel auto-deploys

# Check git status
git status

# View git log
git log --oneline

# Undo last commit (if needed)
git reset --soft HEAD~1
```

## Success Indicators ✓

When everything works:

1. ✓ `/home.html` shows marketing homepage
2. ✓ `/auth.html` shows signup form
3. ✓ After signup, redirects to dashboard
4. ✓ `/index.html` loads modules
5. ✓ Modules dropdown shows 4 items
6. ✓ Clicking module opens lessons
7. ✓ Lessons display with text
8. ✓ Audio narration available
9. ✓ AI feedback button works
10. ✓ `/api/health` returns `{"status":"ok"}`

---

**Ready to Deploy?** Follow steps in `GITHUB_VERCEL_DEPLOYMENT.md`
