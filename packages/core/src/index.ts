export interface AgentConfig {
  id: string;
  name: string;
  description?: string;
  model?: string;
  systemPrompt?: string;
  tools?: Tool[];
}

export interface Tool {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  handler: (params: Record<string, unknown>) => Promise<unknown>;
}

export interface AgentContext {
  sessionId: string;
  messages: Message[];
  metadata: Record<string, unknown>;
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface AgentResult {
  success: boolean;
  output?: unknown;
  error?: string;
  metadata?: Record<string, unknown>;
}

export interface SkillMetadata {
  name: string;
  version: string;
  description: string;
  author?: string;
  tags?: string[];
  dependencies?: string[];
}

export abstract class BaseAgent {
  protected config: AgentConfig;
  protected context: AgentContext | null = null;

  constructor(config: AgentConfig) {
    this.config = config;
  }

  abstract execute(input: string, context?: Partial<AgentContext>): Promise<AgentResult>;

  setContext(context: AgentContext): void {
    this.context = context;
  }

  getConfig(): AgentConfig {
    return this.config;
  }
}

export class AgentRuntime {
  private agents: Map<string, BaseAgent> = new Map();
  private sessions: Map<string, AgentContext> = new Map();

  registerAgent(agent: BaseAgent): void {
    const config = agent.getConfig();
    this.agents.set(config.id, agent);
  }

  getAgent(id: string): BaseAgent | undefined {
    return this.agents.get(id);
  }

  listAgents(): AgentConfig[] {
    return Array.from(this.agents.values()).map(a => a.getConfig());
  }

  createSession(agentId: string): string {
    const sessionId = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.sessions.set(sessionId, {
      sessionId,
      messages: [],
      metadata: { agentId }
    });
    return sessionId;
  }

  getSession(sessionId: string): AgentContext | undefined {
    return this.sessions.get(sessionId);
  }

  async execute(sessionId: string, input: string): Promise<AgentResult> {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, error: 'Session not found' };
    }

    const agentId = session.metadata.agentId as string;
    const agent = this.agents.get(agentId);
    if (!agent) {
      return { success: false, error: 'Agent not found' };
    }

    agent.setContext(session);
    const result = await agent.execute(input, { sessionId });

    session.messages.push({
      role: 'user',
      content: input,
      timestamp: new Date()
    });

    if (result.success && result.output) {
      session.messages.push({
        role: 'assistant',
        content: JSON.stringify(result.output),
        timestamp: new Date()
      });
    }

    return result;
  }
}

export const createAgent = (config: AgentConfig): BaseAgent => {
  return new (class extends BaseAgent {
    async execute(input: string, context?: Partial<AgentContext>): Promise<AgentResult> {
      return {
        success: true,
        output: { input, config: this.config.name },
        metadata: context
      };
    }
  })(config);
};

export default {
  BaseAgent,
  AgentRuntime,
  createAgent
};