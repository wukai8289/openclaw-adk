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
export declare abstract class BaseAgent {
    protected config: AgentConfig;
    protected context: AgentContext | null;
    constructor(config: AgentConfig);
    abstract execute(input: string, context?: Partial<AgentContext>): Promise<AgentResult>;
    setContext(context: AgentContext): void;
    getConfig(): AgentConfig;
}
export declare class AgentRuntime {
    private agents;
    private sessions;
    registerAgent(agent: BaseAgent): void;
    getAgent(id: string): BaseAgent | undefined;
    listAgents(): AgentConfig[];
    createSession(agentId: string): string;
    getSession(sessionId: string): AgentContext | undefined;
    execute(sessionId: string, input: string): Promise<AgentResult>;
}
export declare const createAgent: (config: AgentConfig) => BaseAgent;
declare const _default: {
    BaseAgent: typeof BaseAgent;
    AgentRuntime: typeof AgentRuntime;
    createAgent: (config: AgentConfig) => BaseAgent;
};
export default _default;
//# sourceMappingURL=index.d.ts.map