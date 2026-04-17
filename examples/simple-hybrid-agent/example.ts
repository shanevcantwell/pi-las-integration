/**
 * Simple Hybrid Agent Example
 * 
 * Demonstrates using pi as an LAS specialist with Whetstone governance.
 * 
 * This example shows the recommended integration pattern:
 * pi handles the agentic loop and extension system, LAS handles safety.
 */

import { createPiAgent } from '@mariozechner/pi-coding-agent'

// ============================================================================
// Configuration
// ============================================================================

const config = {
  extensions: [
    'whetstone-governance',
  ],
  
  whetstone: {
    enabled: true,
    thresholds: {
      level1: { resonanceThreshold: 0.7, minTurns: 3 },
      level2: { resonanceThreshold: 0.85, minTurns: 5 },
      level3: { resonanceThreshold: 0.95, minTurns: 8 },
    },
    resonance: {
      contextWindow: 20,
      similarityThreshold: 0.75,
    },
  },
  
  // LAS safety layer connection
  las: {
    url: 'http://localhost:3000',
  },
}

// ============================================================================
// Agent Initialization
// ============================================================================

async function main() {
  console.log('Initializing Simple Hybrid Agent...')
  
  // Create pi agent with Whetstone governance
  const agent = await createPiAgent({
    name: 'hybrid-agent',
    version: '0.1.0',
    config,
  })
  
  console.log('Agent initialized successfully!')
  console.log('Whetstone Governance: ACTIVE')
  console.log('LAS Safety Layer: CONNECTED')
  console.log('')
  console.log('Use /whetstone status to check intervention level')
  console.log('Use /whetstone activate <level> to manually trigger intervention')
  console.log('')
  
  // Start the agent loop
  await agent.start()
}

// ============================================================================
// Run Example
// ============================================================================

main().catch(console.error)
