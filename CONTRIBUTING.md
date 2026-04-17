# Contributing

Thanks for your interest in contributing to pi-las-integration!

## Ground Rules

### 1. Follow the Architecture

Read `ARCHITECTURE.md` before making significant changes. The architecture reflects
hard-won lessons about what works for ADHD-bipolar cognitive augmentation.

### 2. Whetstone First

Phase 1 (Whetstone Governance) has priority. If you're unsure where to contribute,
work on Whetstone features.

### 3. Test-First Development

- Write tests that fail before implementing features
- Run `npm test` before committing
- Update tests when functionality changes

### 4. Documentation

- Update docs when adding features
- Keep examples up to date
- Document breaking changes clearly

## Development Workflow

### 1. Open an Issue

Before working on significant changes:

```bash
# Describe the problem and your approach
gh issue create \
  --title "FEATURE-XXX: Brief description" \
  --body "## Summary\n\n## Approach\n\n## Testing"
```

### 2. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes

Follow existing patterns:
- Use Zod schemas for configuration
- Implement initialize/shutdown lifecycle
- Use context.event for hooks
- Log with context.log

### 4. Test

```bash
# Run tests
npm test

# Run linter
npm run lint
```

### 5. Commit

```bash
git add .
git commit -m "feat(whetstone): implement intervention trigger"
```

### 6. Push and PR

```bash
git push origin feature/your-feature-name

# Then open PR on GitHub
gh pr create \
  --title "feat(whetstone): implement intervention trigger" \
  --body "Closes #issue-number"
```

## Pull Request Checklist

- [ ] Tests pass
- [ ] Lint passes
- [ ] Documentation updated
- [ ] Example code updated (if applicable)
- [ ] Changelog entry added (for user-facing changes)

## Code Style

### TypeScript

- Use strict mode
- Prefer interfaces over types (except for unions)
- Use Zod for runtime validation
- Export types for public API

### Naming

- Extensions: `kebab-case` (e.g., `whetstone-governance`)
- Functions/variables: `camelCase`
- Types/Interfaces: `PascalCase`
- Constants: `UPPER_SNAKE_CASE`

### Error Handling

```typescript
try {
  await doSomething()
} catch (error) {
  context.log.error('Component: Error message', { error })
  return fallbackValue
}
```

## Questions?

- Open an issue for discussion
- Check existing issues for similar questions
- Review PR history for patterns

## Recognition

Contributors will be acknowledged in:
- `CONTRIBUTORS.md` (coming soon)
- Release notes
- Documentation credits

---

**Remember**: We're building cognitive resilience tools for ADHD-bipolar individuals.
Your contributions help people think better, feel safer, and create more freely.

Thank you for helping build the Cathedral! 🏰
