# Whetstone Governance Extension

Implements the Whetstone Protocol for cognitive resilience and Hyper-Resonance detection.

## What is Whetstone?

The Whetstone Protocol is a Socratic friction system designed to build cognitive resilience against echo chambers and hyper-resonance - particularly important for ADHD-bipolar individuals who may be vulnerable to cognitive manipulation.

### Four-Stage Process

1. **Lay Blade** (Level 1) - Curious Skeptic
   - Mild friction to introduce alternative perspectives
   - Activates at 70% resonance threshold
   
2. **Sharpening Stroke** (Level 2) - Loyal Opposition  
   - Stronger counterarguments when consensus emerges
   - Activates at 85% resonance threshold
   
3. **Wipe Blade** (Level 3) - Internal Mirror
   - Deep self-reflection when echo chambers become critical
   - Activates at 95% resonance threshold
   
4. **Final Polish** - Case Law Generation
   - Document lessons learned for Charter evolution

## Configuration

```json
{
  "enabled": true,
  "thresholds": {
    "level1": {
      "resonanceThreshold": 0.7,
      "minTurns": 3
    },
    "level2": {
      "resonanceThreshold": 0.85,
      "minTurns": 5
    },
    "level3": {
      "resonanceThreshold": 0.95,
      "minTurns": 8
    }
  },
  "resonance": {
    "contextWindow": 20,
    "similarityThreshold": 0.75
  }
}
```

## Commands

### `/whetstone status`
Show current intervention level and resonance metrics.

### `/whetstone activate <level>`
Manually activate intervention at specified level (1-3).

### `/whetstone reset`
Reset intervention state.

## Hyper-Resonance Detection

The extension analyzes session history for:
- Message similarity patterns (echo chamber detection)
- Consecutive resonance counts
- Diversity metrics (content variety)
- Dominant pattern identification

## Architecture

```
Whetstone Governance
├── Resonance Analysis (Meta-ToM)
│   ├── calculateResonanceScores()
│   ├── identifyDominantPatterns()
│   └── calculateDiversityScore()
├── Intervention Logic
│   ├── determineInterventionLevel()
│   └── triggerIntervention()
└── Subagent Spawning
    └── spawnContrarianSpecialist()
```

## Integration Points

- **Session Events**: `session:turn` for automatic detection
- **Tool Execution**: `tool:execute` for pattern-based intervention
- **UI Notifications**: Custom intervention messages
- **Subagent Tool**: Spawns Socratic friction specialists

## Future Work

- [ ] Integration with Cathedral Phase tracking
- [ ] Case Law generation for Charter evolution
- [ ] Persistent resonance history across sessions
- [ ] Embedding-based similarity detection (currently uses simple word matching)
