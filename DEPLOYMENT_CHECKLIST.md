# Vercel Deployment Checklist

## Pre-Deployment ✓ Check These First

- [ ] All files are in the project folder
- [ ] `.env` file has valid API keys (Anthropic, ElevenLabs, OpenAI)
- [ ] `requirements.txt` has all dependencies
- [ ] `vercel.json` configuration file exists
- [ ] `api/index.py` serverless function exists

## GitHub Setup

- [ ] GitHub account created
- [ ] New repository created (e.g., `inkwell-ai-tutor`)
- [ ] Git initialized locally: `git init`
- [ ] Files committed: `git add .` then `git commit -m "Initial commit"`
- [ ] Remote added: `git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git`
- [ ] Pushed to main: `git push -u origin main`

## Vercel Deployment

### Option A: Using GitHub Integration (Recommended)

- [ ] Visit [vercel.com/new](https://vercel.com/new)
- [ ] Click "Import Project"
- [ ] Connect GitHub account
- [ ] Select `inkwell-ai-tutor` repository
- [ ] Click "Import"
- [ ] Set environment variables (see below)
- [ ] Click "Deploy"

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI if not already installed
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd /Users/user/Desktop/das-aitutor-app
vercel --prod
```

## Environment Variables in Vercel

In your Vercel project settings, add these variables:

| Variable | Value | Source |
|----------|-------|--------|
| `ANTHROPIC_API_KEY` | Your key | [console.anthropic.com](https://console.anthropic.com) |
| `OPENAI_API_KEY` | Your key | [platform.openai.com](https://platform.openai.com/api-keys) |
| `ELEVENLABS_API_KEY` | Your key | [elevenlabs.io](https://elevenlabs.io) |

## Post-Deployment

- [ ] Visit deployed app homepage: `https://your-app.vercel.app/home.html`
- [ ] Test signup: `https://your-app.vercel.app/auth.html?mode=signup`
- [ ] Configure Supabase at: `https://your-app.vercel.app/setup.html`
- [ ] Create test account and login
- [ ] Start a module to test API functionality
- [ ] Check Vercel logs for any errors: `vercel logs <project-name>`

## Supabase Configuration (Production)

1. Visit your deployed app's setup page
2. Enter Supabase details:
   - Project URL: `https://pafydyozxhumpkckxtww.supabase.co`
   - Anon Key: `sb_publishable_ZTPZMSplwZl4IthhipKbQQ_2PEXBc96`

## Troubleshooting

If you see errors:

1. Check Vercel logs: `vercel logs <project-name> --follow`
2. Verify environment variables are set correctly
3. Check that your API keys are valid and active
4. Check browser console for frontend errors (F12)
5. Verify Supabase configuration is saved

## Custom Domain (Optional)

- [ ] Go to Vercel Project → Settings → Domains
- [ ] Add your custom domain
- [ ] Update DNS records with provided values
- [ ] Wait for DNS propagation (up to 48 hours)

## Success Indicators

✅ Homepage loads with marketing content
✅ Signup form works and creates users in Supabase
✅ Login redirects to dashboard
✅ Dashboard shows user profile
✅ Modules load with content
✅ Audio narration plays (using ElevenLabs)
✅ AI feedback works on practice tasks (using Anthropic)

## Resources

- [Vercel Python Docs](https://vercel.com/docs/concepts/functions/serverless-functions/supported-languages#python)
- [Vercel Deployment Docs](https://vercel.com/docs/deployments/overview)
- [Environment Variables in Vercel](https://vercel.com/docs/concepts/projects/environment-variables)
