import { defineIntegration } from '@mariozechner/pi-coding-agent'

/**
 * MCP Gateway Integration
 * 
 * Connects pi's MCP (Model Context Protocol) to LAS safety layer.
 * Enforces structural constraints while maintaining pi's agentic loop.
 * 
 * This integration provides:
 * - MCP server to LAS specialist routing
 * - Safety constraint enforcement via structural guarantees
 * - Context isolation between pi and LAS components
 */

export const mcpGateway = defineIntegration({
  name: 'mcp-gateway',
  version: '0.1.0',
  description: 'MCP Gateway: Connect pi to LAS safety layer',
  
  async initialize({ context }) {
    context.log.info('MCP Gateway: initializing')
    
    // Register MCP server for LAS communication
    await context.mcp.registerServer('las-safety', {
      url: context.config.lasUrl || 'http://localhost:3000',
    })
    
    // Set up event forwarding
    context.on('mcp:call', handleMcpCall)
    context.on('tool:execute', forwardToLas)
  },
  
  async shutdown({ context }) {
    context.log.info('MCP Gateway: shutting down')
  },
})

async function handleMcpCall(event: any, context: any) {
  const { method, params } = event
  
  // Route MCP calls to LAS based on method
  if (method.startsWith('las/')) {
    return await forwardToLasSafety(method, params, context)
  }
  
  // Default: pass through to pi
  return null
}

async function forwardToLasSafety(method: string, params: any, context: any) {
  // Extract safety-relevant information
  const safetyContext = {
    action: method.replace('las/', ''),
    agentId: context.session.agentId,
    sessionId: context.session.id,
    timestamp: new Date().toISOString(),
  }
  
  // Call LAS safety layer
  try {
    const result = await context.mcp.call('las-safety', method, {
      ...params,
      context: safetyContext,
    })
    
    // Validate result against structural constraints
    if (!validateSafetyConstraint(result)) {
      throw new Error('Safety constraint violation')
    }
    
    return result
  } catch (error) {
    context.log.error('MCP Gateway: LAS call failed', { error })
    throw error
  }
}

function validateSafetyConstraint(result: any): boolean {
  // LAS safety layer returns validation results
  // This function checks if the result satisfies structural constraints
  
  // Example constraints:
  // - No self-modification without approval
  // - No access to sensitive tools without review
  // - All actions must be traceable
  
  return result?.validated === true || result?.approved === true
}

async function forwardToLas(event: any, context: any) {
  const { tool, args, agentId } = event
  
  // Only forward specific tools to LAS
  const toolsNeedingReview = [
    'write_file',
    'execute_command',
    'bash',
    'shell',
    'modify_system',
  ]
  
  if (!toolsNeedingReview.includes(tool)) {
    return
  }
  
  // Send to LAS for safety review
  try {
    await context.mcp.call('las-safety', 'las/tool_review', {
      tool,
      args,
      agentId,
      sessionId: context.session.id,
    })
  } catch (error) {
    context.log.warn('MCP Gateway: LAS review denied', { error })
    throw error
  }
}

export default mcpGateway
