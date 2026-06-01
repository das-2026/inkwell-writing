#!/bin/bash
# Simple Deployment Script for GitHub + Vercel
# Follow the prompts to deploy Inkwell

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  🚀 Inkwell - GitHub + Vercel Deployment Script           ║"
echo "║  This will help you deploy to Vercel in 5 steps           ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Verify files
echo "${BLUE}Step 1: Verifying required files...${NC}"
echo ""

REQUIRED_FILES=(
  "index.html"
  "home.html"
  "api/index.py"
  "vercel.json"
  "requirements.txt"
  "modules.json"
  ".env"
)

ALL_GOOD=true
for file in "${REQUIRED_FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "${GREEN}✓${NC} $file"
  else
    echo "${YELLOW}✗${NC} $file (MISSING!)"
    ALL_GOOD=false
  fi
done

echo ""
if [ "$ALL_GOOD" = false ]; then
  echo "${YELLOW}⚠️  Some files are missing. Check the output above.${NC}"
  exit 1
fi

echo "${GREEN}✓ All required files present!${NC}"
echo ""

# Step 2: Git setup
echo "${BLUE}Step 2: Setting up Git...${NC}"
echo ""

if [ -d ".git" ]; then
  echo "${GREEN}✓${NC} Git repository already initialized"
else
  echo "Initializing Git repository..."
  git init
  echo "${GREEN}✓${NC} Git initialized"
fi

# Step 3: Stage and commit
echo ""
echo "${BLUE}Step 3: Staging files for commit...${NC}"
echo ""

git add .

CHANGES=$(git diff --cached --name-only | wc -l)
if [ "$CHANGES" -gt 0 ]; then
  echo "Found $CHANGES file(s) to commit"
  echo ""
  echo "Committing changes..."
  git commit -m "Deploy Inkwell to Vercel - fixed API endpoints for production"
  echo "${GREEN}✓${NC} Files committed"
else
  echo "${YELLOW}⚠️  No changes to commit${NC}"
fi

echo ""
echo "${BLUE}Step 4: Verify Git setup${NC}"
echo ""

ORIGIN=$(git remote get-url origin 2>/dev/null)
if [ -z "$ORIGIN" ]; then
  echo "${YELLOW}⚠️  Git remote not configured${NC}"
  echo ""
  echo "To add remote:"
  echo "  git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git"
  echo "  git branch -M main"
  echo "  git push -u origin main"
else
  echo "${GREEN}✓${NC} Remote configured: $ORIGIN"
fi

echo ""
echo "${BLUE}Step 5: Next steps${NC}"
echo ""
echo "1. Create GitHub repository at: https://github.com/new"
echo "   - Name it: inkwell-ai-tutor"
echo "   - Set to PUBLIC"
echo ""
echo "2. Add remote and push (if not already done):"
echo "   git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Go to Vercel: https://vercel.com/new"
echo "   - Click 'Import Git Repository'"
echo "   - Select inkwell-ai-tutor"
echo ""
echo "4. Add Environment Variables in Vercel:"
echo "   - ANTHROPIC_API_KEY: (from your .env file)"
echo "   - ELEVENLABS_API_KEY: (from your .env file)"
echo "   - OPENAI_API_KEY: (optional)"
echo ""
echo "5. Click Deploy!"
echo ""
echo "6. After deployment, visit: /setup.html to configure Supabase"
echo ""
echo "${GREEN}✓ All done!${NC}"
echo ""
echo "For detailed instructions, see: GITHUB_VERCEL_DEPLOYMENT.md"
echo ""
