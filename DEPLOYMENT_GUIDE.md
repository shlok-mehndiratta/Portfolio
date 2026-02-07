# DEPLOYMENT GUIDE - VERCEL

## Prerequisites
1. ✅ All code complete and tested locally
2. ✅ GitHub account
3. ✅ Vercel account (free tier is fine)

---

## Step 1: Create GitHub Repository

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Portfolio website"

# Create GitHub repo at github.com
# Then push:
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy to Vercel

### Option A: Vercel Dashboard (Easiest)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: (leave default)
6. Click "Deploy"
7. Wait 2-3 minutes
8. **Done! Your site is live!** 🎉

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts, then:
vercel --prod
```

---

## Step 3: Configure Custom Domain (Optional)

1. Buy domain (e.g., shlok-mehndiratta.com)
2. In Vercel dashboard → Settings → Domains
3. Add your domain
4. Update DNS records (Vercel provides instructions)
5. Wait for SSL certificate (automatic)
6. **Custom domain live!**

---

## Step 4: Post-Deployment Setup

### Enable Analytics
1. Vercel Dashboard → Analytics → Enable
2. Free tier: 100k requests/month

### Set Environment Variables
1. Dashboard → Settings → Environment Variables
2. Add FORMSPREE_ENDPOINT (if using)

### Enable Web Vitals
1. Already enabled by default in Vercel
2. View in Dashboard → Analytics → Web Vitals

---

## Step 5: Verify Deployment

Visit your live site and check:
- [ ] All sections load
- [ ] Navigation works
- [ ] Forms work
- [ ] Animations smooth
- [ ] Mobile responsive
- [ ] Fast loading
- [ ] No console errors

---

## Step 6: SEO Verification

### Submit to Google
1. Go to https://search.google.com/search-console
2. Add property (your domain)
3. Verify ownership
4. Submit sitemap: `https://your-domain.com/sitemap.xml`

### Submit to Bing
1. Go to https://www.bing.com/webmasters
2. Add site
3. Verify
4. Submit sitemap

---

## Continuous Deployment

After initial setup:
- Push to main branch → Auto-deploys to production
- Push to other branches → Creates preview deployments
- Pull requests → Automatic preview URLs

---

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Run `npm run build` locally to reproduce
- Fix errors, commit, push

### 404 Errors
- Check file paths
- Verify next.config.js
- Check case sensitivity

### Slow Loading
- Run Lighthouse audit
- Check image sizes
- Review bundle size

---

## Updates & Maintenance

```bash
# Make changes locally
git add .
git commit -m "Update: description"
git push

# Vercel automatically deploys!
```

---

## Success Checklist

- [ ] Site deployed to Vercel
- [ ] HTTPS enabled (automatic)
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled
- [ ] Sitemap submitted to Google
- [ ] Performance verified (Lighthouse)
- [ ] Mobile tested
- [ ] All features working

---

**Congratulations! Your portfolio is LIVE!** 🚀🎉
