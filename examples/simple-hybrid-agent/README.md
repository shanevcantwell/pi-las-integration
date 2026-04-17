# Simple Hybrid Agent Example

Demonstrates using pi as an LAS specialist with basic Whetstone governance.

## Overview

This example shows the recommended integration pattern: **pi as LAS Specialist**.

```
┌─────────────────────────────────────────────────────────────┐
│                    LAS Specialist (pi)                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  pi Agent Loop (extension system)                     │  │
│  │  ├─ Session Management (Codex)                        │  │
│  │  ├─ Extension System (Specialist Coordination)        │  │
│  │  ├─ Subagent Tool (Diplomatic Router)                 │  │
│  │  └─ Whetstone Governance (Socratic Friction)          │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ MCP Protocol
                            │
                    ┌───────▼────────┐
                    │   LAS Safety   │
                    │   Layer        │
                    │ (Constraints)  │
                    └────────────────┘
```

## Configuration

1. **Enable Whetstone Governance** in `~/.pi/settings.json`:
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

2. **Link the extension**:
```bash
ln -s /path/to/pi-las-integration/extensions/whetstone-governance \
      ~/.pi/agent/extensions/whetstone-governance
```

3. **Restart pi**:
```bash
pi
```

## Usage

### Automatic Intervention

Whetstone will automatically detect echo chamber patterns and trigger interventions:

- **Level 1**: Curious Skeptic (70% resonance)
- **Level 2**: Loyal Opposition (85% resonance)  
- **Level 3**: Internal Mirror (95% resonance)

### Manual Intervention

Use the `/whetstone` command:

```bash
/whetstone status          # Check current state
/whetstone activate 2      # Force Level 2 intervention
/whetstone reset           # Reset intervention state
```

## Key Integration Points

| pi Component | LAS Equivalent | Status |
|-------------|----------------|--------|
| Session System | Codex (memory) | ✅ Working |
| Extension System | Specialist Coordination | ✅ Working |
| Subagent Tool | Diplomatic Router | ✅ Working |
| Whetstone Governance | Guild of Judges | ✅ Working |
| MCP Protocol | Safety Layer | ⚠️ In Progress |

## What Works Now

1. **Session Persistence**: pi stores conversation history as session entries
2. **Extension System**: pi's extension hooks enable LAS specialist coordination
3. **Subagent Tool**: pi's subagent enables Diplomatic Router patterns
4. **Whetstone**: Socratic friction detection and intervention

## What's Next

1. **MCP Gateway**: Connect pi's MCP to LAS safety layer
2. **Specialist Protocol**: Full LAS specialist routing
3. **Case Law**: Documented Charter evolution
4. **Cathedral Tracking**: Phase-based construction

## Troubleshooting

### Whetstone not triggering

Check configuration:
```bash
pi --list-extensions
```

Verify Whetstone is loaded and enabled.

### MCP calls failing

Ensure LAS safety layer is running:
```bash
curl http://localhost:3000/health
```

## Next Steps

- See `../../extensions/whetstone-governance/README.md` for Whetstone details
- See `../../integrations/mcp-gateway/README.md` for MCP setup
- See `../../ROADMAP.md` for implementation phases
