# Roadmap

## Current Status: ✅ Complete

### What's Done

- [x] Define the Pi↔LAS MCP contract
- [x] Document the "no double orchestration" constraint
- [x] Document `ask_user()` propagation paths
- [x] Create example Pi extension that calls LAS
- [x] Create example LAS graph that works with Pi

### What's Next

Once this thin integration repo is stable, the next question is: what builds on top?

#### Option A: Expand Pi Extension

Add Pi-side affordances:
- `/las` command for manual invocation
- Status widget showing LAS specialist activity
- Session annotation for LAS run_ids

#### Option B: Create New Repos

Each of these deserves its own well-scoped repo:

| Project | Home | Description |
|---------|------|-------------|
| Whetstone | `shanevcantwell/whetstone` | Governance MVP (Codex application) |
| Codex MVP | `shanevcantwell/codex-mvp` | Memory system |
| LAS Patterns | `shanevcantwell/las-patterns` | Graph patterns library |
| Outer Caller | `shanevcantwell/outer-caller` | Scheduled LAS invocations |
| SFT Pipeline | `shanevcantwell/sft-pipeline` | Fine-tuning data pipeline |

## Timeline

### Week 1-2: Complete This Repo
- [ ] Finalize MCP contract documentation
- [ ] Add more examples
- [ ] Add reference implementation of Pi extension
- [ ] Add reference implementation of LAS graph

### Week 3-4: What Builds On Top?
- Decide which of Option A or Option B to pursue
- Create new repos as needed
- Link back to this integration repo

## Design Principles

1. **Narrow scope** - Each repo solves one problem
2. **MCP as contract** - Clean boundaries between components
3. **Context firewalls** - Each repo has clear dependencies
4. **Finishable** - Each repo is small enough to complete
