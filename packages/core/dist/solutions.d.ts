export interface EnterpriseSolution {
    id: string;
    name: string;
    industry: Industry;
    description: string;
    components: SolutionComponent[];
    deployment: DeploymentConfig;
    pricing: PricingTier[];
}
export type Industry = 'finance' | 'finance-insurance' | 'finance-payment' | 'healthcare' | 'healthcare-pharmacy' | 'healthcare-rehab' | 'manufacturing' | 'manufacturing-auto' | 'manufacturing-semi' | 'retail' | 'retail-ecommerce' | 'retail-restaurant' | 'logistics' | 'logistics-express' | 'logistics-warehouse' | 'education' | 'education-k12' | 'education-higher' | 'education-edtech' | 'government' | 'real-estate' | 'energy' | 'telecom' | 'media' | 'legal' | 'hr' | 'other';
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
export declare const SOLUTION_TEMPLATES: Record<Industry, Partial<EnterpriseSolution>>;
export declare class SolutionBuilder {
    private solution;
    setId(id: string): this;
    setName(name: string): this;
    setIndustry(industry: Industry): this;
    setDescription(description: string): this;
    addComponent(component: SolutionComponent): this;
    setDeployment(config: DeploymentConfig): this;
    setPricing(tiers: PricingTier[]): this;
    build(): EnterpriseSolution;
}
export declare function createSolution(industry: Industry): SolutionBuilder;
export declare function listTemplates(): Record<Industry, Partial<EnterpriseSolution>>;
declare const _default: {
    SolutionBuilder: typeof SolutionBuilder;
    createSolution: typeof createSolution;
    listTemplates: typeof listTemplates;
    SOLUTION_TEMPLATES: Record<Industry, Partial<EnterpriseSolution>>;
};
export default _default;
//# sourceMappingURL=solutions.d.ts.map