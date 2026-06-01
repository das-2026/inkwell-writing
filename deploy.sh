#!/bin/bash
# Vercel Deployment Script
# This script helps you deploy Inkwell to Vercel

echo "🚀 Inkwell Vercel Deployment Script"
echo "===================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📍 Initializing Git repository..."
    git init
    echo "✓ Git initialized"
else
    echo "✓ Git repository already initialized"
fi

echo ""
echo "📋 Step 1: Staging files"
git add .
echo "✓ Files staged"

echo ""
echo "📋 Step 2: Committing changes"
if git diff --cached --quiet; then
    echo "ℹ️  No changes to commit"
else
    git commit -m "Deploy Inkwell to Vercel"
    echo "✓ Changes committed"
fi

echo ""
echo "📋 Step 3: GitHub Setup Required"
echo ""
echo "To deploy to Vercel, you need to push to GitHub first."
echo ""
echo "1. Create a new repository on GitHub: https://github.com/new"
echo "   Name it: inkwell-ai-tutor"
echo ""
echo "2. After creating the repo, run these commands:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/inkwell-ai-tutor.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Then go to: https://vercel.com/new"
echo "   - Click 'Import Project'"
echo "   - Select your GitHub repository"
echo "   - Add environment variables (see DEPLOYMENT.md)"
echo "   - Click Deploy!"
echo ""
echo "📝 Need help? See DEPLOYMENT.md for detailed instructions"
echo ""
