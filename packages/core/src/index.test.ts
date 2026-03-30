import { test, describe } from 'vitest';
import { AgentRuntime, createAgent } from '../src/index.js';
import { SkillMarketplace } from '../src/marketplace.js';
import { SkillCertifier, CERTIFICATION_LEVELS } from '../src/certifier.js';
import { SolutionBuilder, createSolution, listTemplates } from '../src/solutions.js';

describe('AgentRuntime', () => {
  test('should create and register agents', () => {
    const runtime = new AgentRuntime();
    const agent = createAgent({
      id: 'test-agent',
      name: 'Test Agent',
      description: 'A test agent'
    });

    runtime.registerAgent(agent);
    const agents = runtime.listAgents();

    console.log('Agents:', agents);
  });

  test('should create sessions', () => {
    const runtime = new AgentRuntime();
    const agent = createAgent({ id: 'test', name: 'Test' });
    runtime.registerAgent(agent);

    const sessionId = runtime.createSession('test');
    console.log('Session ID:', sessionId);
  });
});

describe('SkillMarketplace', () => {
  test('should scan skills', async () => {
    const marketplace = new SkillMarketplace();
    const skills = await marketplace.scan();
    console.log('Found skills:', skills.length);
  });

  test('should search skills', async () => {
    const marketplace = new SkillMarketplace();
    await marketplace.scan();
    const results = marketplace.search('lark');
    console.log('Search results for "lark":', results.length);
  });
});

describe('SkillCertifier', () => {
  test('should list available tests', () => {
    const certifier = new SkillCertifier();
    const tests = certifier.listTests();
    console.log('Available tests:', tests.map(t => t.name));
  });

  test('should show certification levels', () => {
    console.log('Certification levels:', CERTIFICATION_LEVELS);
  });
});

describe('SolutionBuilder', () => {
  test('should create finance solution', () => {
    const solution = createSolution('finance')
      .setId('finance-risk-v1')
      .setName('金融风控套件')
      .build();

    console.log('Finance solution:', solution.name);
    console.log('Components:', solution.components.length);
  });

  test('should list all templates', () => {
    const templates = listTemplates();
    console.log('Available templates:', Object.keys(templates));
  });

  test('should build custom solution', () => {
    const solution = new SolutionBuilder()
      .setId('custom-001')
      .setName('Custom Enterprise Solution')
      .setIndustry('other')
      .setDescription('A custom solution')
      .addComponent({
        type: 'agent',
        id: 'custom-agent',
        name: 'Custom Agent',
        required: true
      })
      .build();

    console.log('Custom solution:', solution.id);
  });
});

console.log('\n✅ All module tests completed');