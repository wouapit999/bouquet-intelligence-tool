# Contributing to Bouquet-Intelligence Tool

Thank you for your interest in contributing! This document outlines how to contribute to the project.

## Code of Conduct

- Be respectful and inclusive
- Focus on lawful, defensive cyber operations
- No offensive security tooling or weaponized exploits
- Respect privacy and data protection

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a feature branch: `git checkout -b feature/description`
4. Make your changes
5. Run linting and tests: `npm run lint && npm run typecheck`
6. Commit with clear messages
7. Push to your fork and open a Pull Request

## Branch Naming

- `feature/module-name` — New modules or large features
- `fix/issue-description` — Bug fixes
- `docs/description` — Documentation updates
- `refactor/description` — Refactoring without behavior change

## Commit Message Style

```
[Type] Brief summary (under 50 chars)

Longer explanation of what changed and why.
- Bullet 1
- Bullet 2

Closes #123 (if applicable)
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## Code Standards

### TypeScript
- Strict mode enabled (`tsconfig.json`)
- Use explicit types (no `any` unless unavoidable)
- Prefer interfaces over types for objects
- Use enums for fixed option sets

### React Components
- Functional components only
- Use `const Component = () => {}` syntax
- Props as destructured argument
- Client components use `"use client"` directive when needed
- Memoize expensive renders with `React.memo` if needed

### Naming
- Components: `PascalCase`
- Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE` (or `camelCase` for theme colors)
- File names: kebab-case or match component name

### File Organization
- One component per file (unless tightly coupled)
- Group related utilities in `lib/utils.ts`
- Place mock data in `data/*.ts`
- Types in `types/index.ts`

### Styling
- Tailwind CSS only (no CSS modules or CSS-in-JS)
- Use design system tokens (colors, spacing in `tailwind.config.ts`)
- Dark mode via `dark:` prefix
- Responsive breakpoints: `sm:`, `md:`, `lg:`

## Testing

- Add tests for critical logic
- Unit tests in `__tests__/` directories
- Use Jest and React Testing Library
- Run tests before pushing: `npm test`

## Documentation

- Update `README.md` if changing project scope
- Add JSDoc comments to exported functions
- Document complex algorithms
- Include examples in component stories if relevant

## Pull Request Process

1. **Title**: Clear, descriptive (e.g., "Add forensics evidence sealing")
2. **Description**: Explain the change, why it matters, testing done
3. **Screenshots**: For UI changes, include before/after
4. **Checklist**:
   - [ ] Code follows style guidelines
   - [ ] No `console.log` or debug statements
   - [ ] Tests pass (`npm run lint && npm run typecheck`)
   - [ ] README updated (if needed)
   - [ ] Security implications considered

## Security Considerations

When adding new features:

- ✅ Validate all user input
- ✅ Protect sensitive data (IOCs, audit logs, evidence)
- ✅ Log all security-relevant actions
- ✅ Use role-based access control (RBAC)
- ✅ Never log secrets or credentials
- ✅ Encrypt sensitive fields at rest (production only)
- ❌ Don't add offensive capabilities
- ❌ Don't bypass audit logging
- ❌ Don't weaken access controls

## Review Process

- All PRs must pass CI (linting, type checking)
- At least one code review required
- Maintainers have final approval

## Questions?

Open a Discussion or contact `security@bouquet-innovation.net`.

Thank you for helping build a safer, more resilient future! 🛡️
