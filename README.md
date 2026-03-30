# @openclaw/adk

OpenClaw Agent Development Kit - 企业级 AI Agent 开发框架

## 特性

- **Agent Runtime**: 智能体生命周期管理、会话管理
- **Skill Marketplace**: 技能发现、搜索、认证
- **Certification System**: Bronze → Silver → Gold → Platinum 四级认证
- **Enterprise Solutions**: 28 个行业解决方案模板
- **CLI Tool**: 完整命令行工具

## 安装

```bash
npm install @openclaw/adk
```

## CLI 使用

```bash
# 安装后全局可用
openclaw-adk agent:create my-agent
openclaw-adk skill:scan
openclaw-adk solution:list
openclaw-adk init my-project
```

## 行业模板

| 行业 | 模板名称 |
|------|---------|
| 金融风控 | 金融风控智能体套件 |
| 保险核保 | 保险智能核保套件 |
| 医疗诊断 | 医疗诊断辅助套件 |
| 智能制造 | 智能制造优化套件 |
| 零售运营 | 零售智能运营套件 |
| 物流调度 | 物流智能调度套件 |
| 教育 | 智能教育辅助套件 |
| 政务 | 政务智能服务套件 |
| ... | 共 28 个细分行业模板 |

## 认证体系

| 等级 | 要求分数 | 必须通过的测试 |
|------|---------|--------------|
| Bronze | 60% | metadata, structure |
| Silver | 75% | + documentation |
| Gold | 90% | + security |
| Platinum | 95% | + performance |

## API 示例

```typescript
import { AgentRuntime, createAgent } from '@openclaw/adk';
import { SkillMarketplace } from '@openclaw/adk/marketplace';
import { SkillCertifier } from '@openclaw/adk/certifier';
import { createSolution } from '@openclaw/adk/solutions';

// 创建 Agent
const agent = createAgent({
  id: 'my-agent',
  name: 'My Agent',
  description: 'A custom agent'
});

// 扫描技能
const marketplace = new SkillMarketplace();
const skills = await marketplace.scan();

// 认证技能
const certifier = new SkillCertifier();
const result = await certifier.certify(skills[0]);

// 创建企业解决方案
const solution = createSolution('finance')
  .setId('finance-v1')
  .setName('金融风控套件')
  .build();
```

## License

MIT © OpenClaw