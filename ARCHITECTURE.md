# Architecture

Deep technical architecture of the pi-las-integration repository.

## Core Principles

### 1. Pi as Specialist, Not Competitor

**Decision**: Use pi's SDK to implement LAS's coding specialist.

**Rationale**:
- pi's extension system handles specialist coordination
- pi's session system implements Codex (memory)
- pi's subagent tool enables Diplomatic Router patterns
- Reimplementing these would duplicate effort and introduce bugs

**Tradeoff**: LAS safety layer becomes a dependency, but this is acceptable because:
- Safety constraints are structural, not trust-based
- pi's agentic loop remains in control
- We can evolve to hybrid integration if needed

### 2. Whetstone First

**Decision**: Implement Whetstone Governance before other features.

**Rationale**:
- Critical for ADHD-bipolar cognitive resilience
- Self-contained feature with clear scope
- Demonstrates the pi + LAS integration pattern
- Blocks other features that need safety governance

### 3. Session as Codex

**Decision**: Store all memory types as session entries.

**Implementation**:
- Working memory: Recent messages in current session
- Episodic memory: Historical sessions (file-based)
- Semantic memory: Extension state + MCP servers
- Procedural memory: Tool call history + Case Law

**Advantage**: Leverages pi's battle-tested persistence layer.

### 4. MCP as Safety Protocol

**Decision**: Use MCP protocol for pi ↔ LAS communication.

**Rationale**:
- Standardized protocol for context exchange
- Built-in error handling and validation
- Extensible for future specialist coordination
- Compatible with existing MCP infrastructure

## Component Architecture

### Extension System

```
Extension Lifecycle:
┌─────────────────────────────────────────────────────────┐
│ 1. defineExtension() - Extension definition             │
│ 2. initialize() - Set up hooks, commands, state         │
│ 3. Event handlers - session:turn, tool:execute, etc.    │
│ 4. shutdown() - Cleanup resources                       │
└─────────────────────────────────────────────────────────┘
```

**Key Methods**:
- `initialize({ config, context })` - Setup extension
- `shutdown({ context })` - Cleanup on exit
- `on(event, handler)` - Register event handlers

**Available Events**:
- `session:turn` - New turn in session
- `tool:execute` - Tool execution hook
- `session:start` - Session initialization
- `session:end` - Session cleanup

### Event Flow

```
┌──────────────┐
│   pi Agent   │
└──────┬───────┘
       │
       │ session:turn
       ▼
┌───────────────────────┐
│ Whetstone Extension   │
│  ├─ analyzeResonance  │
│  ├─ determineLevel()  │
│  └─ triggerIntervention()
       │
       │ UI notification + subagent
       ▼
┌───────────────────────┐
│   User Action         │
└───────────────────────┘
```

### Intervention Levels

#### Level 1: Curious Skeptic

**Trigger**: 70% resonance, 3+ turns

**Behavior**:
- Show notification
- Suggest alternative perspectives
- Mild friction

**Subagent**: General contrarian perspective

#### Level 2: Loyal Opposition

**Trigger**: 85% resonance, 5+ turns

**Behavior**:
- Stronger notification
- Socratic questioning
- Plausible alternative approaches

**Subagent**: Loyal opposition specialist

#### Level 3: Internal Mirror

**Trigger**: 95% resonance, 8+ turns

**Behavior**:
- Critical intervention
- Deep self-reflection
- Core premise challenges

**Subagent**: Internal mirror specialist

## Data Flow

### Resonance Analysis

```
Session Messages
       │
       ▼
┌───────────────────┐
│ analyzeResonance()│
│  ├─ getMessages() │
│  └─ slice(-20)    │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ calculateScores() │
│  └─ similarity()  │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│  ResonanceMetrics │
│  ├─ averageScore  │
│  ├─ consecutive   │
│  ├─ patterns      │
│  └─ diversity     │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ determineLevel()  │
│  └─ threshold[]   │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ triggerIntervention() │
│  ├─ showNotification() │
│  └─ spawnSubagent()    │
└───────────────────┘
```

### Tool Execution Hook

```
Tool Execution
       │
       ▼
┌───────────────────┐
│ handleToolExecute │
│  └─ shouldIntervene()│
└────────┬──────────┘
         │
         │ High-risk tool
         ▼
┌───────────────────┐
│ triggerIntervention()│
│  ├─ Level 1 only  │
│  └─ Log tool name │
└───────────────────┘
```

## State Management

### Extension State

```typescript
interface WhetstoneState {
  interventionLevel: number      // Current level (0-3)
  lastInterventionTurn: number   // Turn number
  resonanceHistory: ResonanceMetrics[]  // History
}
```

### Session State (pi)

```typescript
interface AppState {
  todos: { [agentId: string]: TodoList }
  whetstone: WhetstoneState  // Our state
  // ... other pi state
}
```

### Persistence

- **In-memory**: Resonance metrics, intervention state
- **Session-based**: Message history (via pi's session system)
- **No file persistence**: Temporary metrics only

## Integration Points

### With pi

| pi Component | Our Integration |
|-------------|-----------------|
| Extension System | defineExtension() |
| Session System | session.getMessages() |
| Subagent Tool | context.subagent() |
| UI System | context.ui.showNotification() |
| MCP Protocol | context.mcp.registerServer() |

### With LAS

| LAS Component | Integration Method |
|-------------|-------------------|
| Safety Layer | MCP Gateway (coming) |
| Specialist Router | MCP Protocol (coming) |
| Semantic Memory | Session entries (coming) |

## Configuration

### Extension Configuration

```typescript
const WhetstoneConfigSchema = z.object({
  enabled: z.boolean().default(true),
  
  thresholds: z.object({
    level1: z.object({
      resonanceThreshold: z.number().default(0.7),
      minTurns: z.number().default(3),
    }),
    level2: z.object({
      resonanceThreshold: z.number().default(0.85),
      minTurns: z.number().default(5),
    }),
    level3: z.object({
      resonanceThreshold: z.number().default(0.95),
      minTurns: z.number().default(8),
    }),
  }),
  
  resonance: z.object({
    contextWindow: z.number().default(20),
    similarityThreshold: z.number().default(0.75),
  }),
})
```

### Runtime Configuration

```json
{
  "extensions": {
    "whetstone-governance": {
      "enabled": true,
      "thresholds": {
        "level1": {
          "resonanceThreshold": 0.7,
          "minTurns": 3
        }
      },
      "resonance": {
        "contextWindow": 20,
        "similarityThreshold": 0.75
      }
    }
  }
}
```

## Performance Considerations

### Resonance Analysis

- **Complexity**: O(n × m) where n = context window, m = message length
- **Optimization**: Use simple word matching (not embeddings) for v1
- **Future**: Consider embedding-based similarity for accuracy

### Event Handlers

- **Non-blocking**: All handlers should be async and non-blocking
- **Debouncing**: Consider debouncing rapid events
- **Cancellation**: Use AbortController for long-running operations

### Memory Usage

- **Context Window**: 20 messages (configurable)
- **History Size**: 100 entries (configurable)
- **Cleanup**: Clear old metrics on session end

## Error Handling

### Graceful Degradation

```typescript
try {
  const metrics = analyzeResonance(session, context)
} catch (error) {
  context.log.warn('Whetstone: Resonance analysis failed', { error })
  // Continue without Whetstone intervention
  return
}
```

### Recovery

- Log errors for debugging
- Continue operation without Whetstone if analysis fails
- No user-facing crashes from Whetstone issues

## Testing Strategy

### Unit Tests

- Resonance analysis functions
- Intervention level determination
- Similarity calculations

### Integration Tests

- Session turn events
- Tool execution hooks
- Subagent spawning

### E2E Tests

- Full Whetstone workflow
- Multiple intervention levels
- Extension lifecycle

## Future Architecture

### Phase 2: Deep Task Decomposer

```
Task → DAG → Recursive Planning → Parallel Execution
```

### Phase 3: Cathedral Project Tracker

```
Phase Tracking → Case Law → Strategic Wargaming
```

### Phase 4: Cognitive Cycle

```
Async Tasks → Memory Consolidation → Speculative Reasoning
```

## Appendix: Design Decisions Log

### Why Zod schemas?

- Runtime type checking
- Validation errors
- Auto-documentation
- Schema evolution

### Why session-based state?

- Leverages pi's persistence
- Automatic cleanup on session end
- Agent-scoped isolation

### Why MCP for LAS?

- Standardized protocol
- Built-in error handling
- Future-proof extensibility
