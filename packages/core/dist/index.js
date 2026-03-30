export class BaseAgent {
    config;
    context = null;
    constructor(config) {
        this.config = config;
    }
    setContext(context) {
        this.context = context;
    }
    getConfig() {
        return this.config;
    }
}
export class AgentRuntime {
    agents = new Map();
    sessions = new Map();
    registerAgent(agent) {
        const config = agent.getConfig();
        this.agents.set(config.id, agent);
    }
    getAgent(id) {
        return this.agents.get(id);
    }
    listAgents() {
        return Array.from(this.agents.values()).map(a => a.getConfig());
    }
    createSession(agentId) {
        const sessionId = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.sessions.set(sessionId, {
            sessionId,
            messages: [],
            metadata: { agentId }
        });
        return sessionId;
    }
    getSession(sessionId) {
        return this.sessions.get(sessionId);
    }
    async execute(sessionId, input) {
        const session = this.sessions.get(sessionId);
        if (!session) {
            return { success: false, error: 'Session not found' };
        }
        const agentId = session.metadata.agentId;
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
export const createAgent = (config) => {
    return new (class extends BaseAgent {
        async execute(input, context) {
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
//# sourceMappingURL=index.js.map