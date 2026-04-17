# Contributing

This repo is intentionally thin: just the MCP contract between Pi and LAS.

## What We're Building

A documentation and examples repo for how Pi talks to LAS over MCP.

## What We're Not Building

- Not a reimplementation of LAS
- Not a new orchestration layer
- Not a replacement for any existing project

## Ground Rules

### 1. Stay Narrow

If your contribution doesn't directly relate to Pi↔LAS MCP communication, it probably belongs elsewhere.

**Good contributions:**
- Example Pi extension that calls LAS
- Documentation of MCP tool schemas
- Example LAS graph that works well with Pi
- Error handling patterns for Pi→LAS calls

**Bad contributions:**
- Whetstone Governance (that's a Codex app)
- Deep Task Decomposer (that's a LAS graph pattern)
- Cathedral Project Tracker (that's a Cathedral concern)
- New orchestration logic (double orchestration is forbidden)

### 2. Follow the Contract

Every example must respect the MCP contract:

- Pi calls LAS via MCP tools
- LAS returns results, not intermediate plans
- User questions flow through elicitation primitive

### 3. No Double Orchestration

If an example shows Pi orchestrating LAS mid-run, it's wrong.

**Test**: Can the example be rewritten as "Pi hands complete task → LAS returns result"? If not, it's double orchestration.

## Development

### Running Examples

Examples should be self-contained and runnable:

```bash
# Example: pi-calls-las-basic
cd examples/pi-calls-las-basic
npm install
npm start
```

### Adding Examples

1. Create a new directory in `examples/`
2. Add `README.md` explaining the pattern
3. Add working code that demonstrates the contract
4. Document what makes this a "good" example (respects contract)
5. Document what would make it a "bad" example (violates contract)

### Updating Documentation

- `README.md` - High-level overview
- `ARCHITECTURE.md` - MCP contract details
- `ROADMAP.md` - What's next (after this thin repo)

## Pull Request Checklist

- [ ] Example demonstrates Pi→LAS call only
- [ ] No double orchestration
- [ ] README explains the pattern
- [ ] Code is runnable and tested
- [ ] Documentation is updated

## When in Doubt

Ask: "Does this directly relate to Pi↔LAS MCP communication?"

If yes → Go ahead
If no → Find the right home elsewhere

## Quick Links

- Pi docs: https://github.com/mariozechner/pi-coding-agent
- LAS docs: https://github.com/shanevcantwell/langgraph-agentic-scaffold
- MCP spec: https://modelcontextprotocol.io

---

Keep it thin. Keep it focused. That's the goal.
