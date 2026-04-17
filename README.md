# pi-las-integration

A thin integration layer between **pi** (the interactive coding harness) and **LAS** (LangGraph Agentic Scaffold).

## What This Is

This repo defines how Pi talks to LAS, and how LAS presents itself to Pi — **just that**.

- Pi invokes LAS via MCP (Model Context Protocol)
- LAS returns structured results via MCP tool responses
- LAS's `ask_user()` is surfaced through MCP's elicitation primitive

That's the contract. This repo documents and demonstrates that contract.

## What This Isn't

- **Not** the Cathedral - that's your design architecture
- **Not** the Codex - that's your memory system
- **Not** a reimplementation of LAS - LAS already exists
- **Not** Whetstone Governance - that's a Codex application, separate repo
- **Not** Deep Task Decomposer - that's a graph pattern, in LAS or its own repo
- **Not** Cathedral Project Tracker - that's a Cathedral concern

## Architecture

```
┌─────────────────┐      MCP Protocol       ┌──────────────────┐
│      Pi         │ ◄─────────────────────► │        LAS       │
│ (Interactive)   │   Tool Calls/Results    │   (Agentic)      │
└─────────────────┘                         └──────────────────┘
```

**No double orchestration**: Pi hands complete tasks to LAS. LAS handles its own internal orchestration. Pi receives results, not intermediate plans.

## Key Contract

| Aspect | Pi Role | LAS Role |
|--------|---------|----------|
| Orchestration | External caller | Internal specialists |
| Task input | Complete task | Handled by specialist |
| Task output | Results | Structured return |
| User questions | Via MCP elicitation | Via ask_user() |
| Control | Hands off | Self-managed |

## Quick Start

### LAS as MCP Server

LAS exposes these tools via MCP:
- `run_graph` - Launch a graph and return results
- `resume_graph` - Resume a paused graph
- `query_status` - Check graph status
- `ask_response` - Respond to a user question

### Pi Extension (Optional)

This repo provides a Pi extension that:
- Adds `/las` command for manual invocation
- Shows LAS specialist activity in Pi's TUI
- Captures LAS run_ids for session history

## Examples

See `examples/` for working patterns:
- `pi-calls-las-basic/` - Simple task handoff (good)
- `pi-calls-las-advanced/` - Complex task with state management
- `las-ask-user/` - Handling user questions through MCP

## Documentation

- `ARCHITECTURE.md` - MCP contract details
- `examples/` - Working code patterns
- `docs/` - Additional references

## What's Next

Once this thin integration is in place, other projects can build on top:
- `whetstone` - Governance MVP (Codex application)
- `codex-mvp` - Memory system
- `las-patterns` - Graph patterns library
- `outer-caller` - Scheduled LAS invocations
