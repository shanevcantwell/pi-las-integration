import { defineExtension } from '@mariozechner/pi-coding-agent'
import { z } from 'zod'

/**
 * Whetstone Governance Extension
 * 
 * Implements the Whetstone Protocol (Socratic friction for cognitive resilience)
 * and Hyper-Resonance detection (echo chamber identification).
 * 
 * This extension provides:
 * - Tiered intervention protocol (Curious Skeptic → Loyal Opposition → Internal Mirror)
 * - ContrarianSpecialist for Socratic friction
 * - Hyper-Resonance detection via session history analysis
 */

// ============================================================================
// Configuration Schema
// ============================================================================

const WhetstoneConfigSchema = z.object({
  enabled: z.boolean().default(true),
  
  // Tiered intervention thresholds
  thresholds: z.object({
    // Level 1: Curious Skeptic - mild friction
    level1: z.object({
      resonanceThreshold: z.number().default(0.7),  // 70% echo chamber
      minTurns: z.number().default(3),
    }),
    // Level 2: Loyal Opposition - stronger friction
    level2: z.object({
      resonanceThreshold: z.number().default(0.85),
      minTurns: z.number().default(5),
    }),
    // Level 3: Internal Mirror - deepest reflection
    level3: z.object({
      resonanceThreshold: z.number().default(0.95),
      minTurns: z.number().default(8),
    }),
  }),
  
  // Hyper-Resonance detection settings
  resonance: z.object({
    // How many previous turns to analyze
    contextWindow: z.number().default(20),
    // Minimum similarity for resonance detection
    similarityThreshold: z.number().default(0.75),
  }),
})

export type WhetstoneConfig = z.infer<typeof WhetstoneConfigSchema>

// ============================================================================
// Extension Definition
// ============================================================================

export const whetstoneGovernance = defineExtension<WhetstoneConfig>({
  name: 'whetstone-governance',
  version: '0.1.0',
  description: 'Whetstone Protocol: Socratic friction for cognitive resilience',
  
  configurationSchema: WhetstoneConfigSchema,
  
  defaultConfiguration: {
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
  
  // ============================================================================
  // Lifecycle: Initialize
  // ============================================================================
  
  async initialize({ config, context }) {
    if (!config.enabled) {
      context.log.info('Whetstone Governance: disabled')
      return
    }
    
    context.log.info('Whetstone Governance: initialized')
    
    // Register custom commands
    await registerCommands(context)
    
    // Hook into session events for Hyper-Resonance detection
    context.on('session:turn', handleTurn)
    
    // Hook into tool execution for intervention checks
    context.on('tool:execute', handleToolExecution)
  },
  
  // ============================================================================
  // Lifecycle: Shutdown
  // ============================================================================
  
  async shutdown({ context }) {
    context.log.info('Whetstone Governance: shutdown')
  },
})

// ============================================================================
// Command Registration
// ============================================================================

async function registerCommands(context: any) {
  // /whetstone status - Show current intervention level
  context.addCommand({
    name: 'whetstone',
    description: 'Whetstone Governance control and status',
    args: [
      {
        name: 'status',
        description: 'Show current intervention level and resonance metrics',
        type: 'boolean',
        optional: true,
      },
      {
        name: 'activate',
        description: 'Manually activate intervention at specified level (1-3)',
        type: 'number',
        optional: true,
      },
      {
        name: 'reset',
        description: 'Reset intervention state',
        type: 'boolean',
        optional: true,
      },
    ],
    handler: async (args: any, context: any) => {
      if (args.reset) {
        await resetInterventionState(context)
        return 'Whetstone intervention state reset'
      }
      
      if (args.activate) {
        if (args.activate < 1 || args.activate > 3) {
          return 'Error: Intervention level must be 1, 2, or 3'
        }
        await activateInterventionLevel(args.activate, context)
        return `Whetstone Level ${args.activate} intervention activated`
      }
      
      // Default: show status
      return getStatusReport(context)
    },
  })
}

// ============================================================================
// Event Handlers: Turn Analysis
// ============================================================================

function handleTurn(event: any, context: any) {
  const { session, turn } = event
  
  // Analyze session history for Hyper-Resonance patterns
  const resonanceMetrics = analyzeResonance(session, context)
  
  // Determine intervention level based on resonance and turn count
  const interventionLevel = determineInterventionLevel(
    resonanceMetrics,
    turn.turnNumber,
    context.config
  )
  
  if (interventionLevel > 0) {
    triggerIntervention(interventionLevel, resonanceMetrics, context)
  }
}

// ============================================================================
// Hyper-Resonance Detection (Meta-ToM)
// ============================================================================

interface ResonanceMetrics {
  averageResonance: number
  consecutiveResonance: number
  dominantPatterns: string[]
  diversityScore: number
}

function analyzeResonance(session: any, context: any): ResonanceMetrics {
  const messages = session.getMessages()
  const contextWindow = context.config.resonance.contextWindow
  
  // Get recent messages for analysis
  const recentMessages = messages.slice(-contextWindow)
  
  // Calculate resonance metrics
  const resonanceScores = calculateResonanceScores(recentMessages)
  const averageResonance = resonanceScores.reduce((a, b) => a + b, 0) / resonanceScores.length
  const consecutiveResonance = countConsecutiveResonance(resonanceScores)
  
  // Identify dominant patterns (echo chamber indicators)
  const dominantPatterns = identifyDominantPatterns(recentMessages)
  
  // Calculate diversity score (low = high resonance = dangerous)
  const diversityScore = calculateDiversityScore(recentMessages)
  
  return {
    averageResonance,
    consecutiveResonance,
    dominantPatterns,
    diversityScore,
  }
}

function calculateResonanceScores(messages: any[]): number[] {
  // Analyze message similarity to detect echo chamber patterns
  return messages.map((msg, i) => {
    if (i === 0) return 0
    
    const prevMessage = messages[i - 1]
    const similarity = calculateMessageSimilarity(msg, prevMessage)
    
    // High similarity = potential resonance
    return similarity > context.config.resonance.similarityThreshold ? 1 : 0
  })
}

function calculateMessageSimilarity(msg1: any, msg2: any): number {
  // Simple text similarity - can be enhanced with embedding vectors
  const text1 = extractContent(msg1)
  const text2 = extractContent(msg2)
  
  if (!text1 || !text2) return 0
  
  // Jaccard similarity of word sets
  const words1 = new Set(text1.toLowerCase().split(/\s+/))
  const words2 = new Set(text2.toLowerCase().split(/\s+/))
  
  const intersection = new Set([...words1].filter(x => words2.has(x)))
  const union = new Set([...words1, ...words2])
  
  return intersection.size / union.size
}

function extractContent(message: any): string | null {
  if (message.type === 'user') {
    return message.content?.text || null
  }
  if (message.type === 'assistant') {
    return message.content?.blocks?.[0]?.text || null
  }
  return null
}

function countConsecutiveResonance(scores: number[]): number {
  let consecutive = 0
  let maxConsecutive = 0
  
  for (const score of scores) {
    if (score === 1) {
      consecutive++
      maxConsecutive = Math.max(maxConsecutive, consecutive)
    } else {
      consecutive = 0
    }
  }
  
  return maxConsecutive
}

function identifyDominantPatterns(messages: any[]): string[] {
  // Extract repeated patterns (keywords, phrases, etc.)
  const wordCounts = new Map<string, number>()
  
  for (const msg of messages) {
    const text = extractContent(msg)
    if (!text) continue
    
    const words = text.toLowerCase().match(/\b\w+\b/g) || []
    for (const word of words) {
      wordCounts.set(word, (wordCounts.get(word) || 0) + 1)
    }
  }
  
  // Return top 5 most frequent words (potential echo chamber indicators)
  return [...wordCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word)
}

function calculateDiversityScore(messages: any[]): number {
  // Higher = more diverse = better
  // Lower = more homogeneous = potential echo chamber
  
  const uniqueContent = new Set<string>()
  
  for (const msg of messages) {
    const text = extractContent(msg)
    if (text) {
      uniqueContent.add(text.toLowerCase())
    }
  }
  
  // Normalize to 0-1 range
  return Math.min(1, uniqueContent.size / Math.max(1, messages.length))
}

// ============================================================================
// Intervention Logic
// ============================================================================

function determineInterventionLevel(
  metrics: ResonanceMetrics,
  turnNumber: number,
  config: WhetstoneConfig
): number {
  // Check if we meet minimum turn requirement
  if (turnNumber < config.thresholds.level1.minTurns) {
    return 0
  }
  
  // Level 3: Internal Mirror (deepest intervention)
  if (
    metrics.averageResonance >= config.thresholds.level3.resonanceThreshold &&
    turnNumber >= config.thresholds.level3.minTurns
  ) {
    return 3
  }
  
  // Level 2: Loyal Opposition (strong friction)
  if (
    metrics.averageResonance >= config.thresholds.level2.resonanceThreshold &&
    turnNumber >= config.thresholds.level2.minTurns
  ) {
    return 2
  }
  
  // Level 1: Curious Skeptic (mild friction)
  if (
    metrics.averageResonance >= config.thresholds.level1.resonanceThreshold &&
    turnNumber >= config.thresholds.level1.minTurns
  ) {
    return 1
  }
  
  return 0
}

async function triggerIntervention(
  level: number,
  metrics: ResonanceMetrics,
  context: any
) {
  context.log.info(`Whetstone: Activating Level ${level} intervention`, {
    metrics,
    level,
  })
  
  // Trigger UI notification
  await context.ui.showNotification({
    title: `Whetstone Intervention: Level ${level}`,
    message: createInterventionMessage(level, metrics),
    type: level >= 2 ? 'warning' : 'info',
    duration: 10000, // 10 seconds
  })
  
  // Spawn appropriate subagent based on level
  if (level >= 2) {
    await spawnContrarianSpecialist(level, context)
  }
}

function createInterventionMessage(level: number, metrics: ResonanceMetrics): string {
  switch (level) {
    case 1:
      return `
**Whetstone Level 1: Curious Skeptic**

Echo chamber detected (resonance: ${(metrics.averageResonance * 100).toFixed(0)}%).
Consider alternative perspectives.

Key indicators:
- Dominant patterns: ${metrics.dominantPatterns.join(', ')}
- Diversity score: ${metrics.diversityScore.toFixed(2)}
      `.trim()
    
    case 2:
      return `
**Whetstone Level 2: Loyal Opposition**

Significant echo chamber detected (resonance: ${(metrics.averageResonance * 100).toFixed(0)}%).
Socratic friction即将激活.

Key indicators:
- Consecutive resonance: ${metrics.consecutiveResonance} turns
- Dominant patterns: ${metrics.dominantPatterns.join(', ')}
- Diversity score: ${metrics.diversityScore.toFixed(2)}
      `.trim()
    
    case 3:
      return `
**Whetstone Level 3: Internal Mirror**

Critical echo chamber detected (resonance: ${(metrics.averageResonance * 100).toFixed(0)}%).
Deep reflection required.

Key indicators:
- Consecutive resonance: ${metrics.consecutiveResonance} turns
- Dominant patterns: ${metrics.dominantPatterns.join(', ')}
- Diversity score: ${metrics.diversityScore.toFixed(2)}
      `.trim()
    
    default:
      return 'Whetstone intervention triggered'
  }
}

async function spawnContrarianSpecialist(level: number, context: any) {
  // Use pi's subagent tool to spawn a contrarian perspective
  const prompt = createContrarianPrompt(level)
  
  await context.subagent({
    name: 'contrarian',
    description: `Whetstone Level ${level}: Socratic Friction Specialist`,
    prompt,
  })
}

function createContrarianPrompt(level: number): string {
  const prompts: Record<number, string> = {
    1: `
You are a Curious Skeptic. Your role is to gently challenge assumptions and 
introduce alternative perspectives without being confrontational.

Focus on:
1. Identifying potential blind spots
2. Asking clarifying questions
3. Suggesting alternative interpretations

Be constructive and helpful, not adversarial.
    `.trim(),
    
    2: `
You are the Loyal Opposition. Your role is to provide strong counterarguments
and challenge the current direction when consensus emerges.

Focus on:
1. Identifying groupthink patterns
2. Presenting plausible alternative approaches
3. Asking "what if we're wrong?" questions

Be more assertive than Level 1, but maintain constructive intent.
    `.trim(),
    
    3: `
You are the Internal Mirror. Your role is to force deep self-reflection
when echo chamber patterns become critical.

Focus on:
1. Exposing fundamental assumptions
2. Challenging core premises
3. Asking questions that reveal hidden biases

This is your most rigorous intervention - be direct and challenging.
    `.trim(),
  }
  
  return prompts[level] || ''
}

// ============================================================================
// Manual Intervention Control
// ============================================================================

async function resetInterventionState(context: any) {
  context.state.whetstone = {
    interventionLevel: 0,
    lastInterventionTurn: null,
    resonanceHistory: [],
  }
}

async function activateInterventionLevel(level: number, context: any) {
  context.state.whetstone = {
    ...context.state.whetstone,
    interventionLevel: level,
    lastInterventionTurn: context.session.turnNumber,
  }
}

async function getStatusReport(context: any): Promise<string> {
  const state = context.state.whetstone || {}
  const session = context.session
  
  return `
Whetstone Governance Status
===========================

Intervention Level: ${state.interventionLevel || 0}
Last Intervention: ${state.lastInterventionTurn ? `Turn ${state.lastInterventionTurn}` : 'None'}

Session Stats:
- Total Turns: ${session.turnNumber}
- Messages: ${session.getMessageCount?.() || 'N/A'}

Resonance Metrics (last 20 turns):
- Average Resonance: ${state.lastMetrics?.averageResonance ? (state.lastMetrics.averageResonance * 100).toFixed(0) + '%' : 'N/A'}
- Diversity Score: ${state.lastMetrics?.diversityScore ? state.lastMetrics.diversityScore.toFixed(2) : 'N/A'}
  `.trim()
}

// ============================================================================
// Tool Execution Hooks
// ============================================================================

function handleToolExecution(event: any, context: any) {
  const { tool, args } = event
  
  // Check for potentially dangerous tool patterns
  if (shouldInterveneOnTool(tool, args, context)) {
    triggerIntervention(1, { 
      averageResonance: 0, 
      consecutiveResonance: 0, 
      dominantPatterns: [tool], 
      diversityScore: 0 
    }, context)
  }
}

function shouldInterveneOnTool(tool: string, args: any, context: any): boolean {
  // Define tools that might indicate problematic patterns
  const highRiskTools = ['bash', 'execute_command']
  
  // Check if tool matches high-risk pattern
  return highRiskTools.includes(tool)
}

// ============================================================================
// Export
// ============================================================================

export default whetstoneGovernance
