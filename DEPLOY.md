# Deployment Guide — Bouquet-Intelligence Tool

## Pre-Deployment Checklist

- [ ] Node.js 18.18+ installed
- [ ] GitHub account created (wouapit999)
- [ ] Vercel account created
- [ ] `.env.local` configured (see `.env.example`)
- [ ] Local build tested: `npm install && npm run build`
- [ ] Linting & types pass: `npm run lint && npm run typecheck`

---

## Step 1: Initialize Git Repository

```bash
cd "C:\Users\wouap\OneDrive\BOUQUET TOOLS\SISE-BI"

# Initialize local git repo
git init

# Add Bouquet Innovation remote (GitHub)
git remote add origin https://github.com/wouapit999/bouquet-intelligence-tool.git

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Bouquet-Intelligence Tool

- Public marketing website with landing, features, solutions, contact pages
- Secured app shell with dashboard, SOC, threat intel, forensics, incidents, critical infrastructure, training, governance, executive modules
- Role-based access control (RBAC) with 9 demo roles
- Mock data (DEMO / SAMPLE DATA ONLY) for all sectors
- TypeScript, Next.js App Router, Tailwind CSS
- GitHub Actions CI for linting, type-checking, build
- Production-ready for Vercel deployment

Co-Authored-By: Claude Haiku <noreply@anthropic.com>"

# Verify commit
git log --oneline | head -5
```

---

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Enter:
   - **Owner:** wouapit999
   - **Repository name:** bouquet-intelligence-tool
   - **Description:** "Unified Cyber Defense, Threat Intelligence, Digital Forensics, and National Resilience Platform"
   - **Visibility:** Public (or Private if sensitive)
   - **Initialize:** No (you already have a local repo)
3. Click **Create repository**
4. Copy the new repo URL (HTTPS or SSH)

---

## Step 3: Push to GitHub

```bash
# Set upstream branch
git branch -M main

# Push to GitHub (first time)
git push -u origin main

# Verify on GitHub
# https://github.com/wouapit999/bouquet-intelligence-tool
```

---

## Step 4: Deploy to Vercel

### Option A: GitHub-Connected Deployment (Recommended)

1. Go to https://vercel.com/new
2. Click **Continue with GitHub**
3. Authorize & select the `bouquet-intelligence-tool` repository
4. Click **Import**
5. **Configure project:**
   - Framework: *Next.js* (auto-detected)
   - Root Directory: `./` (default)
   - Environment Variables:
     ```
     NEXT_PUBLIC_SITE_URL = https://bouquet-intelligence-tool.vercel.app
     NEXT_PUBLIC_SITE_NAME = Bouquet-Intelligence Tool
     NEXT_PUBLIC_DEMO_MODE = true
     CONTACT_INBOX_EMAIL = security@bouquet-innovation.net
     ```
6. Click **Deploy**
7. Wait for build (2–5 minutes)
8. Visit the live URL once ready

**Future deploys:** Vercel will automatically redeploy on every push to `main`.

### Option B: Vercel CLI Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (creates a preview URL each time)
vercel

# Deploy to production
vercel --prod

# View deployment info
vercel inspect
```

---

## Step 5: Custom Domain (Optional)

In Vercel project settings:
1. Go to **Settings → Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `bouquet-intelligence.gov.mz`)
4. Follow DNS setup instructions (add CNAME or A record)
5. Verify domain ownership

---

## Step 6: Environment Variables in Production

Vercel stores env vars securely in **Settings → Environment Variables**.

For production, update:
```bash
NEXT_PUBLIC_SITE_URL = https://yourdomain.com
NEXT_PUBLIC_DEMO_MODE = false  # (When real data is wired)
```

**Secrets** (server-only, not exposed to browser):
- Database connection strings
- API keys
- Session secrets

Use `.env.local` locally; Vercel dashboard for production.

---

## Step 7: Enable CI Checks

In GitHub repository:

1. **Settings → Branches → main**
2. Under *Branch protection rules*, create rule for `main`:
   - Require status checks to pass before merging
   - Select: `CI / lint-and-build`
3. Require PR reviews before merge (recommended)

Now every push triggers `npm run lint && npm run build`, and PRs are blocked if CI fails.

---

## Monitoring & Maintenance

### Vercel Analytics
- **Visits, regions, performance** in Vercel dashboard

### Error Tracking
- Vercel captures 500s and client errors
- Go to **Monitoring → Errors** in Vercel dashboard

### Update Dependencies
```bash
# Weekly
npm audit

# Monthly
npm outdated
npm update

# Commit & push
git add package-lock.json
git commit -m "chore: update dependencies"
git push
```

### Database / Backend (Future)
When replacing mock data with real backend:
1. Deploy database (PostgreSQL, MongoDB, etc.)
2. Set `DATABASE_URL` in Vercel env vars
3. Update `data/*.ts` files to fetch from backend
4. Set `NEXT_PUBLIC_DEMO_MODE = false`
5. Re-deploy

---

## Troubleshooting

### Build Fails
```bash
# Clear build cache and retry
npm run build
npm run lint
npm run typecheck
```

### 404 on `/app/dashboard`
- Ensure you're accessing `https://yourdomain.com/app/dashboard`
- Not `https://yourdomain.com/app` (no trailing slash for index)

### Environment Variables Not Set
- Verify `.env.local` exists locally
- For Vercel: check **Settings → Environment Variables**
- Rebuild after changing Vercel env vars: **Settings → Git → Redeploy**

### Authentication Errors
- The demo build uses role switcher (no real auth)
- For production, integrate OIDC/SAML:
  - Update `components/providers.tsx`
  - Replace `defaultRole` logic with real auth flow

---

## Next Steps After Deployment

1. **Share the live URL:**
   - `https://bouquet-intelligence-tool.vercel.app`
   - `https://yourdomain.com`

2. **Invite stakeholders:**
   - Test the demo
   - Switch between roles (SOC Analyst → Executive Viewer)
   - Explore modules

3. **Iterate:**
   - File issues on GitHub (`Issues` tab)
   - Create feature branches (`git checkout -b feature/x`)
   - Open PRs for review
   - Merge to `main` → auto-deploys to Vercel

4. **Production Readiness:**
   - Add real authentication (OIDC, SAML, OAuth2)
   - Connect to real backend (database, audit logging)
   - Enable encryption (TLS, disk, at-rest for sensitive data)
   - Implement real RBAC (roles from identity provider)
   - Set up monitoring & alerting
   - Document runbooks & SLAs

---

## Support

- **Questions:** `security@bouquet-innovation.net`
- **Issues:** GitHub Issues in the repo
- **Security:** See `SECURITY.md`

---

**Status:** Production-ready for demo / evaluation.  
**Data:** All sample data (DEMO / SAMPLE DATA ONLY).  
**License:** Apache 2.0

Good luck! 🛡️
