# Deploying Inkwell to Vercel

This guide will help you deploy the Inkwell AI Tutor app to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Account**: Push your code to GitHub (Vercel integrates best with GitHub)
3. **API Keys**: Have your API keys ready:
   - Anthropic API Key
   - OpenAI API Key (optional)
   - ElevenLabs API Key
4. **Vercel CLI** (optional): `npm install -g vercel`

## Step-by-Step Deployment

### Step 1: Prepare Your Repository

```bash
cd /Users/user/Desktop/das-aitutor-app

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial Inkwell deployment"
```

### Step 2: Push to GitHub

1. Create a new repository on [github.com](https://github.com/new)
2. Follow GitHub's instructions to push your local repo:

```bash
git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git
git branch -M main
git push -u origin main
```

### Step 3: Connect to Vercel

**Option A: Using GitHub (Recommended)**
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Project"
3. Select "Import Git Repository"
4. Connect your GitHub account and select the `inkwell-ai-tutor` repository
5. Click "Import"

**Option B: Using Vercel CLI**
```bash
vercel --prod
```

### Step 4: Set Environment Variables

In Vercel Dashboard:
1. Go to your project settings
2. Click "Environment Variables"
3. Add these variables:

| Key | Value |
|-----|-------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key |
| `OPENAI_API_KEY` | Your OpenAI API key |
| `ELEVENLABS_API_KEY` | Your ElevenLabs API key |

### Step 5: Deploy

If using GitHub integration:
- Your project will deploy automatically when you push to main

If using Vercel CLI:
```bash
vercel --prod
```

### Step 6: Configure Supabase in Production

After deployment, update your Supabase configuration:

1. Visit your deployed app at `https://your-project.vercel.app`
2. Go to `/setup.html`
3. Enter:
   - **Project URL**: `https://pafydyozxhumpkckxtww.supabase.co`
   - **Anon Public Key**: `sb_publishable_ZTPZMSplwZl4IthhipKbQQ_2PEXBc96`
4. Click "Save Configuration"

## File Structure for Vercel

```
inkwell-ai-tutor/
├── api/
│   └── index.py           # Serverless backend
├── *.html                 # Frontend files
├── css/                   # Stylesheets
├── js/                    # JavaScript files
├── modules.json           # Course content
├── vercel.json           # Vercel configuration
├── requirements.txt      # Python dependencies
└── .vercelignore         # Files to ignore
```

## Testing Your Deployment

1. **Homepage**: Visit `https://your-project.vercel.app/home.html`
2. **Signup**: Create an account via `https://your-project.vercel.app/auth.html?mode=signup`
3. **Learning**: Access modules at `https://your-project.vercel.app/index.html`
4. **Dashboard**: View progress at `https://your-project.vercel.app/dashboard.html`

## Troubleshooting

### API Errors
- Check that all environment variables are set in Vercel
- Verify API keys are correct and have proper permissions

### Authentication Issues
- Ensure Supabase is configured with correct URL and keys
- Check browser console for specific error messages

### Cold Starts
- First request after deployment may take 5-10 seconds
- Subsequent requests are much faster

## Custom Domain

1. Go to Vercel Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Monitoring

- Check logs: `vercel logs <project-name>`
- View real-time logs in Vercel Dashboard
- Check error rates and performance metrics

## Updates

To update your deployed app:

```bash
# Make changes locally
git add .
git commit -m "Your message"
git push origin main
# Vercel will automatically redeploy
```

## Support

For more information:
- [Vercel Documentation](https://vercel.com/docs)
- [Python on Vercel](https://vercel.com/docs/concepts/functions/serverless-functions/supported-languages#python)
- [Supabase Docs](https://supabase.com/docs)
