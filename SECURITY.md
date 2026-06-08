# Security Policy

## Scope & Principles

**Bouquet-Intelligence Tool** is built for **lawful, defensive cyber operations only**. We prioritize:

- **Confidentiality** — Protecting sensitive IOCs, incidents, forensic evidence
- **Integrity** — Audit logs, chain-of-custody, immutability
- **Availability** — Resilience and uptime for national operations

## Supported Versions

| Version | Status | Security Updates |
|---------|--------|-------------------|
| 1.x     | LTS    | Until end of 2027 |
| 0.x     | Beta   | No further updates|

## Reporting Security Issues

**DO NOT** open public GitHub issues for security vulnerabilities.

Instead, email `security@bouquet-innovation.net` with:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We will:
1. Acknowledge receipt within 48 hours
2. Assess severity
3. Develop and test a fix privately
4. Release a patch
5. Credit you (if desired)

## Security Best Practices

### For Developers

- **Never commit secrets** — use `.env.local` and `.env.example`
- **Use strict TypeScript** — catch errors at compile time
- **Validate input** — sanitize URLs, JSON, user uploads
- **Protect sensitive logs** — never log credentials, tokens, or IOCs unencrypted
- **Use HTTPS only** — enforce in production (`Strict-Transport-Security`)
- **Regular updates** — `npm audit` weekly, update dependencies monthly

### For Operators

- **Require HTTPS** — certificate from trusted CA
- **Enable audit logging** — log all security-relevant actions to immutable store
- **Implement RBAC** — map users to roles, roles to permissions
- **Rotate secrets** — API keys, database passwords every 90 days
- **Backup data** — encrypted, off-site, tested for recovery
- **Monitor access** — alert on failed logins, privilege escalation, data exports
- **Patch systems** — Node.js, OS, dependencies within 30 days of release

### For Incident Response

When a security incident is suspected:

1. **Preserve evidence** — don't delete logs or affected systems
2. **Isolate** — disconnect from network if necessary
3. **Notify leadership** — escalate to CISO / oversight
4. **Investigate** — use forensics module to capture artifacts
5. **Audit trail** — review logs for extent of compromise
6. **Remediate** — patch, change credentials, monitor for recurrence
7. **Communicate** — brief stakeholders, prepare public statement if needed
8. **Learn** — post-incident review, update playbooks

## Compliance

The platform is designed to align with:

- **NIST Cybersecurity Framework (CSF)** — detect, respond, recover
- **ISO/IEC 27001** — information security management
- **National cyber resilience baselines** — e.g., Mozambique's NIST adoption
- **GDPR & data protection** — privacy controls, audit trails, data minimization

## Data Classification

| Level | Examples | Protection |
|-------|----------|-----------|
| **Public** | Marketing, general docs | None |
| **Internal** | Features, bug reports | Access logs |
| **Confidential** | IOCs, audit logs | Encryption + RBAC |
| **Restricted** | Forensic evidence, PII | Encryption + RBAC + approval |

All data in this **beta build** is sample. Production must classify and protect accordingly.

## Known Limitations

- **No real authentication** — uses demo role switcher only (implement OIDC/SAML in production)
- **No backend** — all data is in-memory; add persistent database for real use
- **No encryption** — add TLS (production) and disk encryption (sensitive servers)
- **No audit backend** — logs are in-memory; use syslog, CloudWatch, or ELK in production

## Secure Deployment Checklist

- [ ] HTTPS enabled with valid certificate
- [ ] Real authentication integrated (OIDC, SAML, OAuth2)
- [ ] Database encrypted and backed up
- [ ] Audit logging to immutable backend
- [ ] Role-based access control (RBAC) wired to identity provider
- [ ] API authentication & rate limiting
- [ ] Secrets rotated
- [ ] Dependencies updated
- [ ] Network segmentation (app, DB, audit log servers on separate subnets)
- [ ] Monitoring & alerting enabled
- [ ] Incident response playbooks ready
- [ ] Backup tested for recovery

## Third-Party Dependencies

We periodically audit dependencies for vulnerabilities:

```bash
npm audit        # Check current state
npm audit fix    # Auto-fix low/moderate severity
npm outdated     # Check for updates
```

Suspicious packages are removed immediately. See `package.json` for current dependencies.

## Responsible Disclosure

We welcome security research. If you discover a vulnerability:

1. **Email** `security@bouquet-innovation.net` with details
2. **Wait** for acknowledgment (48 hours)
3. **Allow 90 days** for a fix before public disclosure (unless urgent)
4. **Coordinate** with us on timing of public announcements

## Questions?

Contact: `security@bouquet-innovation.net`

---

**Last Updated:** June 2026  
**Status:** Production-Ready for Defensive Operations Only
