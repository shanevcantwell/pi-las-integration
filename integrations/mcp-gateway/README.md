# MCP Gateway Integration

Connects pi's Model Context Protocol to LAS safety layer.

## Architecture

```
┌─────────────────┐      MCP Protocol       ┌──────────────────┐
│     pi          │ ◄─────────────────────► │    LAS Safety    │
│  (Agent Loop)   │      Validation         │  (Constraints)   │
└─────────────────┘                         └──────────────────┘
         │                                              │
         │  Tool Execution                              │
         │─────────────────────────────────────────────►│
         │                                              │
         │                    Safety Check ◄─────────────│
         │                                              │
         │          Approved/Denied Response ───────────►│
```

## Key Components

### MCP Server Registration
```typescript
context.mcp.registerServer('las-safety', {
  url: context.config.lasUrl || 'http://localhost:3000',
})
```

### Event Forwarding
- `mcp:call` - Route MCP method calls to LAS
- `tool:execute` - Forward tool execution for safety review

### Safety Validation
```typescript
function validateSafetyConstraint(result: any): boolean {
  return result?.validated === true || result?.approved === true
}
```

## Configuration

```json
{
  "lasUrl": "http://localhost:3000"
}
```

## MCP Methods

### `las/tool_review`
Submit tool execution for safety review.

**Request:**
```json
{
  "tool": "write_file",
  "args": { "path": "...", "content": "..." },
  "agentId": "...",
  "sessionId": "..."
}
```

**Response:**
```json
{
  "validated": true,
  "constraints": ["no-sensitive-paths", "no-system-modification"]
}
```

### `las/check_specialist`
Verify specialist agent is authorized.

**Request:**
```json
{
  "specialistType": "coding",
  "agentId": "..."
}
```

**Response:**
```json
{
  "authorized": true,
  "capabilities": ["read_files", "write_code", "execute_tests"]
}
```

## Integration Points

- **pi Extension Events**: `mcp:call`, `tool:execute`
- **LAS Safety Layer**: MCP protocol for constraint enforcement
- **Specialist Routing**: Authorization checks for specialist agents

## Future Work

- [ ] Implement full LAS specialist protocol
- [ ] Add constraint violation logging
- [ ] Support distributed LAS deployment
- [ ] Cache validation results for performance
