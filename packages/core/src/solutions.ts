export interface EnterpriseSolution {
  id: string;
  name: string;
  industry: Industry;
  description: string;
  components: SolutionComponent[];
  deployment: DeploymentConfig;
  pricing: PricingTier[];
}

export type Industry =
  | 'finance'
  | 'finance-insurance'
  | 'finance-payment'
  | 'healthcare'
  | 'healthcare-pharmacy'
  | 'healthcare-rehab'
  | 'manufacturing'
  | 'manufacturing-auto'
  | 'manufacturing-semi'
  | 'retail'
  | 'retail-ecommerce'
  | 'retail-restaurant'
  | 'logistics'
  | 'logistics-express'
  | 'logistics-warehouse'
  | 'education'
  | 'education-k12'
  | 'education-higher'
  | 'education-edtech'
  | 'government'
  | 'real-estate'
  | 'energy'
  | 'telecom'
  | 'media'
  | 'legal'
  | 'hr'
  | 'other';

export interface SolutionComponent {
  type: 'skill' | 'agent' | 'integration' | 'dashboard';
  id: string;
  name: string;
  required: boolean;
  config?: Record<string, unknown>;
}

export interface DeploymentConfig {
  platform: 'docker' | 'kubernetes' | 'serverless' | 'hybrid';
  resources: ResourceRequirements;
  scaling: ScalingConfig;
}

export interface ResourceRequirements {
  cpu: string;
  memory: string;
  storage?: string;
}

export interface ScalingConfig {
  minReplicas: number;
  maxReplicas: number;
  targetCPU?: number;
  targetMemory?: number;
}

export interface PricingTier {
  name: 'free' | 'pro' | 'enterprise';
  monthlyPrice: number;
  features: string[];
  limits: Record<string, number>;
}

export const SOLUTION_TEMPLATES: Record<Industry, Partial<EnterpriseSolution>> = {
  finance: {
    name: '金融风控智能体套件',
    description: '实时风险评估、欺诈检测、合规审查',
    components: [
      { type: 'skill', id: 'china-stock-analysis', name: '股票分析', required: true },
      { type: 'agent', id: 'risk-assessor', name: '风险评估器', required: true },
      { type: 'integration', id: 'bank-api', name: '银行API集成', required: false }
    ]
  },
  'finance-insurance': {
    name: '保险智能核保套件',
    description: '智能核保、理赔审核、保险产品设计',
    components: [
      { type: 'agent', id: 'insurance-underwriter', name: '核保机器人', required: true },
      { type: 'skill', id: 'claim-analyzer', name: '理赔分析', required: true },
      { type: 'dashboard', id: 'insurance-metrics', name: '保险指标仪表盘', required: false }
    ]
  },
  'finance-payment': {
    name: '支付智能清算套件',
    description: '交易监控、清算自动化、反洗钱检测',
    components: [
      { type: 'agent', id: 'payment-monitor', name: '交易监控器', required: true },
      { type: 'skill', id: 'aml-detector', name: '反洗钱检测', required: true }
    ]
  },
  healthcare: {
    name: '医疗诊断辅助套件',
    description: '智能问诊、病历分析、药物相互作用检测',
    components: [
      { type: 'agent', id: 'diagnosis-assistant', name: '诊断助手', required: true },
      { type: 'skill', id: 'medical-nlp', name: '医疗文本处理', required: true },
      { type: 'integration', id: 'his-connector', name: 'HIS系统连接器', required: false }
    ]
  },
  'healthcare-pharmacy': {
    name: '药房智能管理套件',
    description: '用药指导、库存预警、处方审核',
    components: [
      { type: 'agent', id: 'pharmacy-guide', name: '用药指导助手', required: true },
      { type: 'skill', id: 'prescription-check', name: '处方审核', required: true }
    ]
  },
  'healthcare-rehab': {
    name: '康复智能跟踪套件',
    description: '康复计划生成、进度跟踪、效果评估',
    components: [
      { type: 'agent', id: 'rehab-planner', name: '康复规划器', required: true },
      { type: 'skill', id: 'progress-tracker', name: '进度跟踪', required: true }
    ]
  },
  manufacturing: {
    name: '智能制造优化套件',
    description: '预测性维护、质量检测、供应链优化',
    components: [
      { type: 'agent', id: 'maintenance-predictor', name: '维护预测器', required: true },
      { type: 'skill', id: 'quality-check', name: '质量检测', required: true }
    ]
  },
  'manufacturing-auto': {
    name: '汽车制造智能套件',
    description: '零部件检测、装配优化、供应链协同',
    components: [
      { type: 'agent', id: 'auto-parts-checker', name: '零部件检测', required: true },
      { type: 'skill', id: 'assembly-optimizer', name: '装配优化', required: true },
      { type: 'integration', id: 'erp-connector', name: 'ERP集成', required: false }
    ]
  },
  'manufacturing-semi': {
    name: '半导体制造智能套件',
    description: '晶圆缺陷检测、工艺参数优化、良率分析',
    components: [
      { type: 'agent', id: 'wafer-inspector', name: '晶圆检测器', required: true },
      { type: 'skill', id: 'yield-analyzer', name: '良率分析', required: true }
    ]
  },
  retail: {
    name: '零售智能运营套件',
    description: '库存优化、客户分析、智能推荐',
    components: [
      { type: 'skill', id: 'inventory-optimizer', name: '库存优化', required: true },
      { type: 'agent', id: 'recommendation-engine', name: '推荐引擎', required: true }
    ]
  },
  'retail-ecommerce': {
    name: '电商智能运营套件',
    description: '商品定价、营销自动化、客服机器人',
    components: [
      { type: 'agent', id: 'price-optimizer', name: '定价优化器', required: true },
      { type: 'skill', id: 'marketing-automation', name: '营销自动化', required: true },
      { type: 'agent', id: 'cs-bot', name: '客服机器人', required: false }
    ]
  },
  'retail-restaurant': {
    name: '餐饮智能运营套件',
    description: '菜品推荐、客流预测、库存管理',
    components: [
      { type: 'agent', id: 'menu-recommender', name: '菜品推荐器', required: true },
      { type: 'skill', id: 'traffic-predictor', name: '客流预测', required: true }
    ]
  },
  logistics: {
    name: '物流智能调度套件',
    description: '路线优化、仓储管理、配送预测',
    components: [
      { type: 'agent', id: 'route-optimizer', name: '路线优化器', required: true },
      { type: 'skill', id: 'warehouse-manager', name: '仓储管理', required: true }
    ]
  },
  'logistics-express': {
    name: '快递智能分拣套件',
    description: '智能分拣、末端配送优化、时效预测',
    components: [
      { type: 'agent', id: 'sorting-optimizer', name: '分拣优化器', required: true },
      { type: 'skill', id: 'delivery-time-predictor', name: '时效预测', required: true }
    ]
  },
  'logistics-warehouse': {
    name: '仓储智能管理套件',
    description: '货架规划、出入库调度、库存盘点',
    components: [
      { type: 'agent', id: 'shelf-planner', name: '货架规划器', required: true },
      { type: 'skill', id: 'inbound-outbound', name: '出入库调度', required: true }
    ]
  },
  education: {
    name: '智能教育辅助套件',
    description: '个性化学习、作业批改、学情分析',
    components: [
      { type: 'agent', id: 'learning-assistant', name: '学习助手', required: true },
      { type: 'skill', id: 'homework-grader', name: '作业批改', required: true }
    ]
  },
  'education-k12': {
    name: 'K12智能教学套件',
    description: '自适应学习路径、知识点诊断、家长反馈',
    components: [
      { type: 'agent', id: 'adaptive-learning', name: '自适应学习', required: true },
      { type: 'skill', id: 'knowledge-diagnosis', name: '知识点诊断', required: true },
      { type: 'dashboard', id: 'parent-feedback', name: '家长反馈', required: false }
    ]
  },
  'education-higher': {
    name: '高校智能教务套件',
    description: '课程推荐、论文辅助、学术资源匹配',
    components: [
      { type: 'agent', id: 'course-recommender', name: '课程推荐器', required: true },
      { type: 'skill', id: 'thesis-assist', name: '论文辅助', required: true }
    ]
  },
  'education-edtech': {
    name: '在线教育智能套件',
    description: '直播互动、学习进度跟踪、内容推荐',
    components: [
      { type: 'agent', id: 'live-interaction', name: '直播互动助手', required: true },
      { type: 'skill', id: 'content-recommend', name: '内容推荐', required: true }
    ]
  },
  government: {
    name: '政务智能服务套件',
    description: '智能问答、文档处理、流程自动化',
    components: [
      { type: 'agent', id: 'gov-assistant', name: '政务助手', required: true },
      { type: 'skill', id: 'doc-processor', name: '文档处理', required: true }
    ]
  },
  'real-estate': {
    name: '房地产智能营销套件',
    description: '房源匹配、客户跟进、市场分析',
    components: [
      { type: 'agent', id: 'property-matcher', name: '房源匹配器', required: true },
      { type: 'skill', id: 'market-analyzer', name: '市场分析', required: true },
      { type: 'dashboard', id: 'lead-tracking', name: '客户跟进', required: false }
    ]
  },
  'energy': {
    name: '能源智能管理套件',
    description: '能耗预测、设备监控、调度优化',
    components: [
      { type: 'agent', id: 'energy-predictor', name: '能耗预测器', required: true },
      { type: 'skill', id: 'device-monitor', name: '设备监控', required: true }
    ]
  },
  'telecom': {
    name: '电信智能客服套件',
    description: '智能话务、套餐推荐、网络诊断',
    components: [
      { type: 'agent', id: 'telecom-bot', name: '电信客服机器人', required: true },
      { type: 'skill', id: 'package-recommend', name: '套餐推荐', required: true }
    ]
  },
  'media': {
    name: '媒体智能内容套件',
    description: '内容审核、热点发现、智能摘要',
    components: [
      { type: 'agent', id: 'content-reviewer', name: '内容审核器', required: true },
      { type: 'skill', id: 'hotspot-detector', name: '热点发现', required: true },
      { type: 'skill', id: 'smart-summary', name: '智能摘要', required: false }
    ]
  },
  'legal': {
    name: '法律智能服务套件',
    description: '合同审查、法律咨询、案例分析',
    components: [
      { type: 'agent', id: 'contract-reviewer', name: '合同审查器', required: true },
      { type: 'skill', id: 'legal-advice', name: '法律咨询', required: true },
      { type: 'skill', id: 'case-analysis', name: '案例分析', required: false }
    ]
  },
  'hr': {
    name: 'HR智能招聘套件',
    description: '简历筛选、面试安排、人才盘点',
    components: [
      { type: 'agent', id: 'resume-filter', name: '简历筛选器', required: true },
      { type: 'skill', id: 'interview-scheduler', name: '面试安排', required: true },
      { type: 'dashboard', id: 'talent-map', name: '人才盘点', required: false }
    ]
  },
  other: {
    name: '通用企业套件',
    description: '可定制的企业智能体解决方案',
    components: [
      { type: 'agent', id: 'general-assistant', name: '通用助手', required: true }
    ]
  }
};

export class SolutionBuilder {
  private solution: Partial<EnterpriseSolution> = {};

  setId(id: string): this {
    this.solution.id = id;
    return this;
  }

  setName(name: string): this {
    this.solution.name = name;
    return this;
  }

  setIndustry(industry: Industry): this {
    this.solution.industry = industry;
    const template = SOLUTION_TEMPLATES[industry];
    if (template) {
      Object.assign(this.solution, template);
    }
    return this;
  }

  setDescription(description: string): this {
    this.solution.description = description;
    return this;
  }

  addComponent(component: SolutionComponent): this {
    if (!this.solution.components) {
      this.solution.components = [];
    }
    this.solution.components.push(component);
    return this;
  }

  setDeployment(config: DeploymentConfig): this {
    this.solution.deployment = config;
    return this;
  }

  setPricing(tiers: PricingTier[]): this {
    this.solution.pricing = tiers;
    return this;
  }

  build(): EnterpriseSolution {
    if (!this.solution.id) {
      throw new Error('Solution ID is required');
    }
    if (!this.solution.name) {
      throw new Error('Solution name is required');
    }
    if (!this.solution.industry) {
      throw new Error('Industry is required');
    }

    return {
      id: this.solution.id,
      name: this.solution.name,
      industry: this.solution.industry,
      description: this.solution.description || '',
      components: this.solution.components || [],
      deployment: this.solution.deployment || {
        platform: 'docker',
        resources: { cpu: '1', memory: '1Gi' },
        scaling: { minReplicas: 1, maxReplicas: 3 }
      },
      pricing: this.solution.pricing || [
        { name: 'free', monthlyPrice: 0, features: ['基础功能'], limits: { requests: 1000 } },
        { name: 'pro', monthlyPrice: 99, features: ['全部功能', '优先支持'], limits: { requests: 10000 } },
        { name: 'enterprise', monthlyPrice: 499, features: ['全部功能', '专属支持', '定制开发'], limits: { requests: -1 } }
      ]
    };
  }
}

export function createSolution(industry: Industry): SolutionBuilder {
  return new SolutionBuilder().setIndustry(industry);
}

export function listTemplates(): Record<Industry, Partial<EnterpriseSolution>> {
  return SOLUTION_TEMPLATES;
}

export default {
  SolutionBuilder,
  createSolution,
  listTemplates,
  SOLUTION_TEMPLATES
};