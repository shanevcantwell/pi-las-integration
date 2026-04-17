# Architecture

MCP contract between Pi and LAS.

## The Contract

Pi and LAS communicate via MCP (Model Context Protocol). This is the **only** interface between them.

### LAS MCP Tools

| Tool | Purpose | Input | Output |
|------|---------|-------|--------|
| `run_graph` | Launch a graph execution | `graph_name`, `input`, `config` | `result`, `run_id`, `status` |
| `resume_graph` | Resume a paused graph | `run_id`, `input` | `result`, `status` |
| `query_status` | Check graph status | `run_id` | `status`, `progress`, `messages` |
| `ask_response` | Respond to user question | `run_id`, `question_id`, `response` | `acknowledged` |

### Pi MCP Client

Pi consumes LAS MCP tools through its MCP extension system:

```typescript
// Pi extension code
const lasResult = await pi.mcp.call('las', 'run_graph', {
  graph_name: 'code_review',
  input: { 
    repo: 'shanevcantwell/pi-las-integration',
    files: ['src/**/*.ts']
  },
  config: { 
    specialist: 'senior-dev',
    chain_of_thought: true 
  }
})
```

## No Double Orchestration

This is the critical constraint:

**Good**: Pi hands complete task to LAS
```
Pi: "Review this PR for security issues"
LAS: Runs code_review graph, returns structured findings
```

**Bad**: Pi tries to orchestrate LAS mid-run
```
Pi: "Start code review, let me see what you think"
LAS: Runs code_review graph partially
Pi: "Okay now review these specific lines"
LAS: Runs code_review graph again
```

If Pi's model finds itself wanting to steer LAS mid-run, that's a signal the task wasn't decomposed correctly at the Pi→LAS boundary.

## ask_user() Propagation

When LAS needs user input, there are three propagation paths:

### Path 1: MCP Elicitation (Primary)

```
LAS ask_user() → MCP elicitation primitive → Pi UI
```

This is the recommended path. LAS's `ask_user()` maps to MCP's elicitation primitive, and Pi renders it via its extension_ui_request system.

### Path 2: CLI Mode

```
LAS ask_user() → CLI prompt → User input
```

When LAS runs as a standalone CLI tool, it uses its own prompt system.

### Path 3: API/Fire-and-Forget

```
LAS ask_user() → requires_action response → External handler
```

When called via API with fire-and-forget, the user question becomes a `requires_action` response that the external caller must handle.

All three paths use the same MCP contract. The difference is only in the client's UI surface.

## Session Annotation

Pi extensions should capture LAS run_ids in session entries:

```typescript
// In Pi extension
context.sessionManager.annotate({
  type: 'las_run',
  run_id: lasResult.run_id,
  graph_name: lasResult.graph_name,
  timestamp: new Date().toISOString()
})
```

This enables later inspection via Pi's session tools.

## Configuration

### LAS MCP Server

LAS should expose its MCP interface at a configurable endpoint:

```json
{
  "las": {
    "mcpUrl": "http://localhost:3001/mcp",
    "timeout": 30000
  }
}
```

### Pi MCP Client

Pi's MCP extension configures LAS as a server:

```json
{
  "mcp": {
    "servers": {
      "las": {
        "url": "http://localhost:3001/mcp",
        "tools": ["run_graph", "resume_graph", "query_status", "ask_response"]
      }
    }
  }
}
```

## Error Handling

| Error | Pi Response | LAS Response |
|-------|-------------|--------------|
| `graph_not_found` | Show error message | Return 404 |
| `timeout` | Show timeout message | Return 408 |
| `ask_user` | Show elicitation UI | Return 424 with question |
| `validation_error` | Show validation message | Return 400 with errors |

## Extensibility

This contract is designed to be extensible:

- Add new LAS tools → Update MCP tool list
- Add new Pi UI features → Extend elicitation primitive
- Add new response formats → Extend tool result schemas

The MCP protocol handles versioning via tool schemas.
