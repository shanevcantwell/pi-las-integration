# pi-las-integration

Bridging pi's practical harness with LAS's theoretical framework for cognitive partnership.

## Status

**In Development**

- ✅ Integration vision documented
- ✅ Repo structure established
- 🚧 Whetstone Governance extension (Phase 1)
- 🚧 MCP Gateway integration (Phase 1)
- 📝 Deep Task Decomposer (Phase 2)
- 📝 Cathedral Project Tracker (Phase 3)

## Overview

This repository implements the **Cathedral & Codex** vision using pi as the practical harness. The goal is not to rebuild LAS or Cathedral & Codex, but to use pi's battle-tested architecture to implement your sophisticated cognitive augmentation system.

### The Problem We're Solving

You've spent months architecting:
- Multi-layered memory (Working, Episodic, Semantic, Procedural)
- Async task processing for "Sleeptime Compute"
- Diverse specialist agents
- Diplomatic Router (Advocate, Auditor, Arbiter)
- Guild of Judges auditing against Founding Charter
- ContrarianSpecialist for Socratic friction
- Hyper-Resonance detection (Meta-ToM module)
- Tiered intervention protocol

Reimplementing all of this from scratch would be:
1. **Time-consuming** - Months or years of development
2. **Error-prone** - Complex state management, edge cases
3. **Isolated** - No integration with existing tooling

### The Solution: pi as the Harness

pi already provides:
- **Session System** - Practical "Codex" (memory types as session entries)
- **Extension System** - Specialist coordination framework
- **Subagent Tool** - Diplomatic Router patterns
- **MCP Protocol** - Model Context Protocol for specialist routing
- **Agentic Loop** - Battle-tested agent architecture

What pi provides is a **practical, extensible harness** that lets you build the Cathedral without reinventing the foundational agentic loop.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    pi (Practical Harness)                       │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Extension System (Specialist Coordination)               │  │
│  │  ├─ Whetstone Governance (Socratic Friction)              │  │
│  │  ├─ Deep Task Decomposer (DAG-based planning)             │  │
│  │  ├─ Cathedral Project Tracker (Phase management)          │  │
│  │  └─ Cognitive Cycle (Sleeptime compute)                   │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                  │
│                              │ MCP Protocol                     │
│                              ▼                                  │
│                    ┌──────────────────┐                        │
│                    │   LAS Safety     │                        │
│                    │   Layer          │                        │
│                    │ (Constraints)    │                        │
│                    └──────────────────┘                        │
└─────────────────────────────────────────────────────────────────┘
```

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/pi-las-integration.git
cd pi-las-integration
```

### 2. Link Extensions to pi

```bash
# Link Whetstone Governance
ln -s $(pwd)/extensions/whetstone-governance \
    ~/.pi/agent/extensions/whetstone-governance

# Link MCP Gateway (when ready)
# ln -s $(pwd)/integrations/mcp-gateway \
#     ~/.pi/agent/extensions/mcp-gateway
```

### 3. Configure pi

Add to `~/.pi/settings.json`:

```json
{
  "extensions": {
    "whetstone-governance": {
      "enabled": true,
      "thresholds": {
        "level1": { "resonanceThreshold": 0.7, "minTurns": 3 },
        "level2": { "resonanceThreshold": 0.85, "minTurns": 5 },
        "level3": { "resonanceThreshold": 0.95, "minTurns": 8 }
      }
    }
  }
}
```

### 4. Restart pi

```bash
pi
```

### 5. Use Whetstone Commands

```bash
/whetstone status          # Check current intervention level
/whetstone activate 2      # Manually trigger Level 2 intervention
/whetstone reset           # Reset intervention state
```

## Extensions

### Whetstone Governance (Phase 1)

Implements the Whetstone Protocol for cognitive resilience:

- **Tiered Intervention**: Curious Skeptic → Loyal Opposition → Internal Mirror
- **Hyper-Resonance Detection**: Echo chamber identification via session analysis
- **Socratic Friction**: ContrarianSpecialist subagent spawning

See: `extensions/whetstone-governance/README.md`

### Deep Task Decomposer (Phase 2)

DAG-based task planning with recursive reasoning:

- **Task Decomposition**: Break tasks into dependency DAGs
- **Recursive Planning**: LLM-driven task breakdown
- **Parallel Execution**: Execute independent tasks concurrently

See: `extensions/deep-task-decomposer/` (coming soon)

### Cathedral Project Tracker (Phase 3)

Phase-based construction management:

- **Cathedral Phases**: Track construction progress
- **Case Law**: Documented Charter evolution
- **Strategic Wargaming**: Seneschal protocol implementation

See: `extensions/cathedral-project-tracker/` (coming soon)

### Cognitive Cycle (Phase 4)

Async task processing and memory consolidation:

- **Sleeptime Compute**: Async task processing
- **Memory Consolidation**: Specialist coordination
- **Speculative Reasoning**: Subagent-based exploration

See: `extensions/cognitive-cycle/` (coming soon)

## Integrations

### MCP Gateway

Connects pi's MCP to LAS safety layer:

- **Safety Enforcement**: Structural constraint validation
- **Specialist Routing**: MCP protocol for specialist coordination
- **Context Isolation**: Pi ↔ LAS communication

See: `integrations/mcp-gateway/README.md` (coming soon)

## Examples

### Simple Hybrid Agent

Demonstrates pi as LAS specialist with Whetstone governance.

See: `examples/simple-hybrid-agent/README.md`

## Documentation

### Architecture

- `ARCHITECTURE.md` - Deep technical architecture
- `INTEGRATION-VISION-AND-REPO-PLAN.md` - Complete vision and plan

### Implementation

- `ROADMAP.md` - Phase-by-phase implementation plan
- `docs/design-decisions/` - ADR-style architecture decisions
- `docs/tutorials/` - Step-by-step guides
- `docs/reference/` - API reference

## Development

### Prerequisites

- Node.js 20+
- pi installed
- TypeScript 5.5+

### Setup

```bash
# Clone repository
git clone https://github.com/your-org/pi-las-integration.git
cd pi-las-integration

# Install dependencies
npm install

# Build extensions
cd extensions/whetstone-governance
npm install
npm run build

# Link to pi
ln -s $(pwd) ~/.pi/agent/extensions/whetstone-governance
```

### Development

```bash
# Watch mode for development
cd extensions/whetstone-governance
npm run watch

# Run pi with extension
pi --extension whetstone-governance
```

## Roadmap

See `ROADMAP.md` for detailed implementation phases.

### Phase 1: Whetstone Governance (Current)
- [x] Extension structure
- [x] Tiered intervention system
- [x] Hyper-Resonance detection
- [ ] ContrarianSpecialist subagent
- [ ] Command-line interface

### Phase 2: Deep Task Decomposer
- [ ] DAG-based task analyzer
- [ ] Recursive planning
- [ ] Parallel execution support

### Phase 3: Cathedral Project Tracker
- [ ] Phase tracking system
- [ ] Case Law generation
- [ ] Strategic wargaming

### Phase 4: Cognitive Cycle
- [ ] Sleeptime compute
- [ ] Memory consolidation
- [ ] Speculative reasoning

## Contributing

We welcome contributions! Please read:

1. `ARCHITECTURE.md` - Understand the design philosophy
2. `ROADMAP.md` - See what's planned
3. Open an issue before working on major changes

## License

MIT License - see LICENSE file for details.

## Acknowledgments

- pi by Mariozechner - The practical harness
- LAS (langgraph-agentic-scaffold) - The theoretical framework
- Cathedral & Codex design docs - The vision
