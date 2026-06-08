# Bouquet-Intelligence Tool

**Unified Cyber Defense, Threat Intelligence, Digital Forensics, and National Resilience Platform**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-black)](https://nextjs.org)

## Overview

**Bouquet-Intelligence Tool** is a production-ready, lawful, and defensive cyber-intelligence and national resilience platform built for:

- **National SOC operations** — centralized alert triage, triaging, and escalation
- **Threat Intelligence** — IOC repository, threat actor profiling, campaign tracking
- **Digital Forensics governance** — evidence intake, chain-of-custody, case management
- **Incident Response** — case management, playbooks, SLAs, post-incident review
- **Critical Infrastructure Protection** — controls assessment, sector risk mapping, dependencies
- **Training & Awareness** — course catalogs, phishing simulations, adoption metrics
- **Executive Oversight** — posture scorecards, top-risk dashboards, strategic briefings
- **Governance & Compliance** — audit logs, sensitive export approvals, privacy controls

## Key Principles

✅ **Lawful** — Only defensive, authorized cyber operations  
✅ **Auditable** — Comprehensive logging of all actions  
✅ **Role-Based** — Permissions aligned to function (SOC analyst, threat intel, forensics, leadership, oversight)  
✅ **Democratic** — Built for transparent, national-level coordination  

## Quick Start

### Prerequisites

- **Node.js 18.18+**
- **npm 9+** (or `pnpm`, `yarn`)

### Installation

```bash
# Clone the repository
git clone https://github.com/wouapit999/bouquet-intelligence-tool.git
cd bouquet-intelligence-tool

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Run development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Build for Production

```bash
# Build the app
npm run build

# Start production server
npm start
```

## Project Structure

```
├── app/                      # Next.js App Router
│   ├── (site)/              # Public website (marketing)
│   │   ├── page.tsx         # Homepage
│   │   ├── features/        # Features page
│   │   ├── solutions/       # Sector solutions
│   │   ├── about/           # About us
│   │   ├── security/        # Security & compliance
│   │   ├── contact/         # Contact form
│   │   ├── privacy/         # Privacy policy
│   │   ├── terms/           # Terms of use
│   │   ├── request-demo/    # Demo request
│   │   └── layout.tsx       # Site chrome (header/footer)
│   ├── app/                 # Secured application
│   │   ├── dashboard/       # National readiness overview
│   │   ├── soc/             # National SOC (alert stream)
│   │   ├── threat-intel/    # Threat Intelligence workbench
│   │   ├── forensics/       # Forensics & evidence
│   │   ├── incidents/       # Incident response
│   │   ├── critical-infrastructure/  # Sector risk
│   │   ├── training/        # Awareness & training
│   │   ├── oversight/       # Audit & approvals
│   │   ├── executive/       # Executive briefings
│   │   ├── settings/        # Admin & org settings
│   │   └── layout.tsx       # App shell (sidebar)
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── sitemap.ts           # SEO sitemap
│   ├── robots.ts            # robots.txt
│   └── opengraph-image.tsx  # Social share image
├── components/
│   ├── app/                 # App-specific (demo banner, sidebar, toggles, charts)
│   ├── site/                # Site-specific (header, footer, marketing)
│   └── ui/                  # Reusable primitives (Button, Card, Input, etc.)
├── config/
│   ├── site.ts              # Site metadata and nav
│   ├── nav.ts               # App sidebar navigation
│   └── roles.ts             # Role-based access model
├── data/
│   ├── sectors.ts           # Sector definitions
│   ├── users.ts             # Demo personnel
│   ├── incidents.ts         # Sample incidents
│   ├── threat-intel.ts      # IOCs, actors, campaigns
│   ├── soc.ts               # Alerts, watchlists
│   ├── forensics.ts         # Evidence, cases
│   ├── controls.ts          # Control assessments
│   ├── training.ts          # Courses, adoption
│   ├── governance.ts        # Audit logs, approvals
│   └── executive.ts         # Metrics, trends
├── lib/
│   ├── utils.ts             # Utility functions
│   └── cn.ts                # Tailwind class merger
├── types/
│   └── index.ts             # TypeScript domain models
├── public/
│   └── favicon.svg          # Icon
├── .github/
│   └── workflows/
│       └── ci.yml           # GitHub Actions CI
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
├── .env.example
├── .gitignore
├── README.md                # This file
├── CONTRIBUTING.md
└── SECURITY.md
```

## Data Model

All data in this build is **DEMO / SAMPLE DATA ONLY**. The following TypeScript interfaces are defined in `types/index.ts`:

- `User` — Personnel with role and sector
- `Incident` — Security incidents with severity, category, SLA
- `IOC` — Indicators of Compromise (IPs, domains, file hashes)
- `ThreatActor` — Threat group profiles
- `Campaign` — Multi-incident coordinated activity
- `EvidenceItem` — Digital forensic evidence with custody chain
- `ControlAssessment` — Control maturity by sector
- `TrainingCourse` — Awareness content and completion metrics
- `AuditLog` — All-actions log for oversight
- `ApprovalRequest` — Sensitive operation approvals

## Features by Module

### Dashboard
- National readiness score (0–100)
- Open incidents by severity
- Alert stream (latest 5)
- Key metrics (incidents, IOCs, containment time)

### SOC National
- Real-time alert ingestion
- Triage filters (severity, sector, status)
- Analyst activity panel
- Watchlists

### Threat Intelligence
- IOC repository with confidence & tags
- Threat actor profiling (motivation, sophistication, TTP)
- Campaign tracking (status, first/last activity, affected sectors)

### Forensics & Evidence
- Structured evidence intake
- Chain-of-custody timeline
- Hash verification & sealing
- Case folders
- Malware sample registry

### Incident Response
- Case management with assignment & SLA
- Playbooks per threat type (phishing, ransomware, DDoS, insider, fraud)
- Post-incident review templates

### Critical Infrastructure
- Sector-by-sector controls checklist (NIST, ISO, national)
- Maturity scorecards
- Dependency mapping
- Disruption log

### Training & Awareness
- Learning paths by role
- Phishing simulation tracker
- Completion analytics by sector
- Certificates & badges

### Oversight & Governance
- Immutable audit log
- Export approvals (evidence, reports)
- Data retention policies
- Redaction & privacy controls

### Executive Briefing
- National posture scorecards
- Top-risk dashboard
- Incident trends (weekly/monthly)
- Sector maturity radar

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
# Public site URL (used for canonical URLs, OG images, sitemap)
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

# Product name
NEXT_PUBLIC_SITE_NAME="Bouquet-Intelligence Tool"

# Demo mode flag (when "true", all data is clearly labeled sample)
NEXT_PUBLIC_DEMO_MODE="true"

# Contact email for requests
CONTACT_INBOX_EMAIL="security@bouquet-innovation.net"

# Optional: analytics ID (leave empty in demo)
NEXT_PUBLIC_ANALYTICS_ID=""
```

## Deployment

### Vercel (Recommended)

The app is built for Vercel and automatically detects the Next.js project.

```bash
# Option 1: Connect your GitHub repo to Vercel
# (recommended — automatic deploys on push)

# Option 2: Deploy via CLI
npm install -g vercel
vercel
vercel --prod
```

### Self-Hosted (Docker)

```bash
# Build production image
docker build -t bouquet-intelligence:latest .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SITE_URL="https://yourdomain.com" \
  bouquet-intelligence:latest
```

### GitHub Pages (Static Export)

**Not recommended** — the app requires dynamic routing and API endpoints. Use Vercel or self-hosted Node.js.

## Git Workflow

```bash
# Initialize local repo
git init

# Add Bouquet Innovation remote
git remote add origin https://github.com/wouapit999/bouquet-intelligence-tool.git

# Create feature branch
git checkout -b feature/module-name

# Commit with clear message
git commit -m "Add SOC alert filtering

- Implement severity and status filters
- Cache watchlist for performance
- Add analyst activity panel"

# Push to GitHub
git push origin feature/module-name

# Create Pull Request on GitHub
```

## Development

### Commands

```bash
npm run dev           # Start dev server on :3000
npm run build         # Build for production
npm start             # Start production server
npm run lint          # Run ESLint
npm run typecheck     # Run TypeScript check
npm run format        # Format code with Prettier
npm run format:check  # Check formatting without changing
```

### Adding a New Page

1. Create `app/app/module-name/page.tsx`
2. Use `PageHeader`, chart, and table components from `components/app/*`
3. Import demo data from `data/*`
4. Register in `config/nav.ts` with icon and module key
5. Update roles in `config/roles.ts` to gate access

### Styling

- **Tailwind CSS** with custom theme (navy, gold, slate, severity colors)
- **Dark mode** via class (stored in localStorage)
- **shadcn/ui-style** components in `components/ui/*`
- **Responsive** grid layouts using `sm:`, `md:`, `lg:` breakpoints

## Security Notes

### Development
- All sample data is clearly labeled "DEMO / SAMPLE DATA ONLY"
- No real secrets or credentials in the repo
- ESLint enforces security best practices
- TypeScript strict mode enabled

### Production
- Use HTTPS (enforced by Vercel)
- Set `NEXT_PUBLIC_SITE_URL` to your production domain
- Implement real authentication (OIDC, SAML, OAuth2) before going live
- Replace mock roles with real RBAC from your identity provider
- Enable audit logging to a secure backend
- Use environment variables for all secrets
- Regularly update dependencies (`npm audit fix`)

## License

Apache License 2.0. See [LICENSE](LICENSE) for details.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on submitting issues and pull requests.

## Support & Security

For security issues, see [SECURITY.md](SECURITY.md).  
For questions, reach out to `security@bouquet-innovation.net`.

---

Built with ❤️ for national resilience. **DEMO / SAMPLE DATA ONLY.**
