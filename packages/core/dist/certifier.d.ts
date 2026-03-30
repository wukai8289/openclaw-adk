import { SkillPackage } from './marketplace.js';
export interface TestResult {
    skillId: string;
    passed: boolean;
    score: number;
    issues: TestIssue[];
    timestamp: Date;
}
export interface TestIssue {
    severity: 'error' | 'warning' | 'info';
    code: string;
    message: string;
    location?: string;
}
export interface TestCase {
    name: string;
    description: string;
    run: (skill: SkillPackage) => Promise<{
        passed: boolean;
        issues: TestIssue[];
    }>;
}
export interface CertificationLevel {
    name: string;
    requiredScore: number;
    requiredTests: string[];
}
export declare const CERTIFICATION_LEVELS: CertificationLevel[];
export declare class SkillCertifier {
    private testCases;
    constructor();
    private registerDefaultTests;
    registerTest(test: TestCase): void;
    certify(skill: SkillPackage): Promise<TestResult>;
    getCertificationLevel(result: TestResult): CertificationLevel | null;
    listTests(): TestCase[];
}
export default SkillCertifier;
//# sourceMappingURL=certifier.d.ts.map