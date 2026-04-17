# Implementation Roadmap

Phase-by-phase implementation plan for pi-las-integration.

## Phase 1: Whetstone Governance (Current)

**Goal**: Implement Socratic friction for cognitive resilience

**Duration**: 10 days

### Tasks

#### Week 1

- [x] Create repo structure
- [x] Write Whetstone extension skeleton
- [x] Implement resonance analysis
- [ ] Implement intervention logic
- [ ] Add /whetstone commands
- [ ] Write extension README

#### Week 2

- [ ] Implement ContrarianSpecialist subagent
- [ ] Add tiered intervention UI
- [ ] Write integration tests
- [ ] Create simple-hybrid-agent example
- [ ] Document integration patterns

### Deliverables

- [ ] `/whetstone status` command
- [ ] `/whetstone activate <level>` command
- [ ] `/whetstone reset` command
- [ ] Automatic intervention detection
- [ ] ContrarianSpecialist spawning
- [ ] Resonance metrics display

### Acceptance Criteria

1. Whetstone detects echo chamber patterns at 70%+ threshold
2. Intervention triggers at 3+ turns with 70% resonance
3. Level 1, 2, and 3 interventions work correctly
4. ContrarianSpecialist spawns on Level 2+ interventions
5. All commands work as documented

---

## Phase 2: Deep Task Decomposer

**Goal**: DAG-based task planning with recursive reasoning

**Duration**: 12 days

### Tasks

#### Week 1

- [ ] Task analyzer (DAG decomposition)
- [ ] Dependency graph generation
- [ ] Parallel execution detection

#### Week 2

- [ ] Recursive planning (LLM-based)
- [ ] Task refinement and validation
- [ ] Execution plan generation

### Deliverables

- [ ] Task → DAG decomposition
- [ ] Dependency visualization
- [ ] Parallel execution support
- [ ] Recursive LLM planning
- [ ] Execution plan validation

---

## Phase 3: Cathedral Project Tracker

**Goal**: Phase-based construction management

**Duration**: 12 days

### Tasks

#### Week 1

- [ ] Phase tracking system
- [ ] Cathedral construction phases
- [ ] Progress reporting

#### Week 2

- [ ] Case Law generation
- [ ] Charter evolution tracking
- [ ] Historical case storage

### Deliverables

- [ ] Phase tracking UI
- [ ] Case Law storage
- [ ] Charter evolution tracking
- [ ] Strategic wargaming specialist

---

## Phase 4: Cognitive Cycle

**Goal**: Async task processing and memory consolidation

**Duration**: 14 days

### Tasks

#### Week 1

- [ ] Sleeptime compute (async tasks)
- [ ] Background task queue
- [ ] Priority scheduling

#### Week 2

- [ ] Memory consolidation
- [ ] Specialist coordination
- [ ] Session continuity

#### Week 3

- [ ] Speculative reasoning
- [ ] Subagent exploration
- [ ] Hypothesis testing

### Deliverables

- [ ] Async task processing
- [ ] Memory consolidation system
- [ ] Speculative reasoning agents
- [ ] Session continuity

---

## Phase 5: Advanced Integrations

**Goal**: Full LAS integration and advanced features

**Duration**: 14 days

### Tasks

#### Week 1

- [ ] MCP Gateway implementation
- [ ] LAS safety layer connection
- [ ] Specialist routing

#### Week 2

- [ ] Semantic memory bridge
- [ ] Cross-session knowledge
- [ ] Persistent specialists

### Deliverables

- [ ] Full LAS integration
- [ ] Semantic memory sync
- [ ] Advanced specialist coordination

---

## Quick Start: Try Whetstone Now

```bash
# 1. Clone the repo
git clone https://github.com/your-org/pi-las-integration.git
cd pi-las-integration

# 2. Link extension to pi
ln -s $(pwd)/extensions/whetstone-governance \
    ~/.pi/agent/extensions/whetstone-governance

# 3. Restart pi
pi

# 4. Test Whetstone commands
/whetstone status
```

---

## Development Status

| Phase | Status | Progress |
|-------|--------|----------|
| Phase 1: Whetstone | 🚧 In Progress | 60% |
| Phase 2: Task Decomposer | 📝 Planned | 0% |
| Phase 3: Cathedral Tracker | 📝 Planned | 0% |
| Phase 4: Cognitive Cycle | 📝 Planned | 0% |
| Phase 5: Advanced Integrations | 📝 Planned | 0% |

---

## Next Steps

1. **Complete Phase 1** - Whetstone Governance
   - Implement ContrarianSpecialist
   - Add /whetstone commands
   - Write tests

2. **Document Patterns** - Integration examples
   - Copy from Whetstone for new extensions
   - Document best practices

3. **Start Phase 2** - Deep Task Decomposer
   - Task analyzer implementation
   - DAG decomposition

4. **Community Engagement** - Share progress
   - Post updates in LAS repo
   - Gather feedback from ADHD-bipolar users

---

## Contributing

Want to help? Here's how:

1. **Pick a task** from the roadmap
2. **Open an issue** describing your approach
3. **Create a PR** with your changes
4. **Add tests** to ensure quality
5. **Update docs** to reflect changes

---

## Feedback Welcome

This roadmap is a living document. If you have suggestions:

1. Open an issue on GitHub
2. Describe your reasoning
3. Propose alternatives if applicable

We're building this together!
