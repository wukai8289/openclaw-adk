#!/usr/bin/env node

import { Command } from 'commander';
import { AgentRuntime, createAgent, AgentConfig } from '../../core/dist/index.js';
import { SkillMarketplace } from '../../core/dist/marketplace.js';
import { SkillCertifier, CERTIFICATION_LEVELS } from '../../core/dist/certifier.js';
import { SolutionBuilder, createSolution, listTemplates, Industry } from '../../core/dist/solutions.js';

const program = new Command();
const runtime = new AgentRuntime();
const marketplace = new SkillMarketplace();

program
  .name('openclaw-adk')
  .description('OpenClaw Agent Development Kit CLI')
  .version('0.1.0');

program
  .command('agent:create <name>')
  .description('Create a new agent')
  .option('-d, --description <desc>', 'Agent description')
  .option('-m, --model <model>', 'Model to use', 'minimax-m2.5-free')
  .action(async (name, options) => {
    const config: AgentConfig = {
      id: `agent_${Date.now()}`,
      name,
      description: options.description,
      model: options.model
    };
    const agent = createAgent(config);
    runtime.registerAgent(agent);
    console.log(JSON.stringify(config, null, 2));
    console.log(`\nAgent "${name}" created with ID: ${config.id}`);
  });

program
  .command('agent:list')
  .description('List all registered agents')
  .action(() => {
    const agents = runtime.listAgents();
    if (agents.length === 0) {
      console.log('No agents registered');
      return;
    }
    console.log('Registered Agents:');
    console.log('─'.repeat(60));
    for (const agent of agents) {
      console.log(`  ${agent.id.padEnd(20)} ${agent.name}`);
      if (agent.description) {
        console.log(`  ${' '.repeat(20)} ${agent.description}`);
      }
    }
  });

program
  .command('agent:run <agentId> <input>')
  .description('Run an agent with input')
  .action(async (agentId, input) => {
    const sessionId = runtime.createSession(agentId);
    console.log(`Session created: ${sessionId}`);
    const result = await runtime.execute(sessionId, input);
    console.log('\nResult:');
    console.log(JSON.stringify(result, null, 2));
  });

program
  .command('skill:scan')
  .description('Scan and list available skills')
  .action(async () => {
    console.log('Scanning skills...');
    const skills = await marketplace.scan();
    console.log(`\nFound ${skills.length} skills:\n`);
    console.log('─'.repeat(60));
    for (const skill of skills) {
      console.log(`  ${skill.id.padEnd(30)} [${skill.installed ? 'installed' : 'available'}]`);
    }
  });

program
  .command('skill:search <query>')
  .description('Search for skills')
  .action(async (query) => {
    await marketplace.scan();
    const results = marketplace.search(query);
    if (results.length === 0) {
      console.log('No skills found');
      return;
    }
    console.log(`\nSearch results for "${query}":\n`);
    for (const result of results) {
      console.log(`  [${result.score.toFixed(2)}] ${result.skill.id}`);
      console.log(`          ${result.skill.metadata.description}`);
    }
  });

program
  .command('skill:info <skillId>')
  .description('Get skill details')
  .action(async (skillId) => {
    await marketplace.scan();
    const skill = marketplace.getSkill(skillId);
    if (!skill) {
      console.log(`Skill "${skillId}" not found`);
      return;
    }
    console.log('\nSkill Details:');
    console.log('─'.repeat(60));
    console.log(JSON.stringify(skill, null, 2));
  });

program
  .command('skill:certify <skillId>')
  .description('Certify a skill and get quality score')
  .action(async (skillId) => {
    await marketplace.scan();
    const skill = marketplace.getSkill(skillId);
    if (!skill) {
      console.log(`Skill "${skillId}" not found`);
      return;
    }
    const certifier = new SkillCertifier();
    console.log(`\nCertifying skill: ${skillId}...`);
    const result = await certifier.certify(skill);
    const level = certifier.getCertificationLevel(result);
    console.log('\nCertification Result:');
    console.log('─'.repeat(60));
    console.log(`  Score: ${result.score}%`);
    console.log(`  Level: ${level?.name || 'Uncertified'}`);
    console.log(`  Passed: ${result.passed ? '✅' : '❌'}`);
    if (result.issues.length > 0) {
      console.log('\n  Issues:');
      for (const issue of result.issues) {
        console.log(`    [${issue.severity}] ${issue.code}: ${issue.message}`);
      }
    }
  });

program
  .command('skill:levels')
  .description('List certification levels')
  .action(() => {
    console.log('\nCertification Levels:');
    console.log('─'.repeat(60));
    for (const level of CERTIFICATION_LEVELS) {
      console.log(`  ${level.name.padEnd(12)} ${level.requiredScore}%  [${level.requiredTests.join(', ')}]`);
    }
  });

program
  .command('solution:list')
  .description('List available solution templates')
  .action(() => {
    const templates = listTemplates();
    console.log('\nSolution Templates:');
    console.log('─'.repeat(60));
    for (const [industry, template] of Object.entries(templates)) {
      const t = template as Partial<{ name: string; description: string }>;
      console.log(`  ${industry.padEnd(15)} ${t.name || ''}`);
      if (t.description) {
        console.log(`                   ${t.description}`);
      }
    }
  });

program
  .command('solution:create <industry>')
  .description('Create an enterprise solution')
  .option('-n, --name <name>', 'Solution name')
  .option('-i, --id <id>', 'Solution ID')
  .action(async (industry: string, options: { name?: string; id?: string }) => {
    try {
      const builder = createSolution(industry as Industry);
      if (options.id) builder.setId(options.id);
      if (options.name) builder.setName(options.name);
      const solution = builder.build();
      console.log('\nSolution Created:');
      console.log('─'.repeat(60));
      console.log(JSON.stringify(solution, null, 2));
    } catch (error) {
      console.error('Failed to create solution:', error);
    }
  });

program
  .command('init [projectName]')
  .description('Initialize a new agent project')
  .option('-t, --template <template>', 'Project template', 'basic')
  .action(async (projectName = 'my-agent', options) => {
    const fs = await import('fs/promises');
    const path = await import('path');

    const projectDir = path.join(process.cwd(), projectName);

    try {
      await fs.mkdir(projectDir, { recursive: true });
      await fs.mkdir(path.join(projectDir, 'src'), { recursive: true });

      const agentConfig: AgentConfig = {
        id: projectName,
        name: projectName,
        description: `Agent project: ${projectName}`,
        model: 'minimax-m2.5-free'
      };

      await fs.writeFile(
        path.join(projectDir, 'agent.json'),
        JSON.stringify(agentConfig, null, 2)
      );

      await fs.writeFile(
        path.join(projectDir, 'src', 'index.ts'),
        `import { BaseAgent, AgentResult, AgentContext } from '@openclaw/adk';

export class ${projectName.replace(/-/g, '_').replace(/(?:^|_)(\w)/g, (_: string, c: string) => c.toUpperCase())}Agent extends BaseAgent {
  async execute(input: string, context?: Partial<AgentContext>): Promise<AgentResult> {
    return {
      success: true,
      output: { processed: input }
    };
  }
}

export default ${projectName.replace(/-/g, '_').replace(/(?:^|_)(\w)/g, (_: string, c: string) => c.toUpperCase())}Agent;
`
      );

      await fs.writeFile(
        path.join(projectDir, 'package.json'),
        JSON.stringify({
          name: projectName,
          version: '1.0.0',
          type: 'module',
          main: 'dist/index.js',
          scripts: {
            build: 'tsc',
            test: 'vitest run'
          },
          dependencies: {
            '@openclaw/adk': '^0.1.0'
          }
        }, null, 2)
      );

      console.log(`\nProject "${projectName}" created successfully!`);
      console.log(`\nNext steps:`);
      console.log(`  cd ${projectName}`);
      console.log(`  npm install`);
      console.log(`  npm run build`);

    } catch (error) {
      console.error('Failed to create project:', error);
    }
  });

program.parse();