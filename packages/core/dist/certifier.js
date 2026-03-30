export const CERTIFICATION_LEVELS = [
    { name: 'Bronze', requiredScore: 60, requiredTests: ['metadata', 'structure'] },
    { name: 'Silver', requiredScore: 75, requiredTests: ['metadata', 'structure', 'documentation'] },
    { name: 'Gold', requiredScore: 90, requiredTests: ['metadata', 'structure', 'documentation', 'security'] },
    { name: 'Platinum', requiredScore: 95, requiredTests: ['metadata', 'structure', 'documentation', 'security', 'performance'] }
];
export class SkillCertifier {
    testCases = new Map();
    constructor() {
        this.registerDefaultTests();
    }
    registerDefaultTests() {
        this.registerTest({
            name: 'metadata',
            description: 'Validates skill metadata completeness',
            run: async (skill) => {
                const issues = [];
                const meta = skill.metadata;
                if (!meta.name || meta.name.length < 2) {
                    issues.push({ severity: 'error', code: 'META001', message: 'Skill name is missing or too short' });
                }
                if (!meta.description || meta.description.length < 10) {
                    issues.push({ severity: 'error', code: 'META002', message: 'Description is missing or too short' });
                }
                if (!meta.version) {
                    issues.push({ severity: 'warning', code: 'META003', message: 'Version not specified' });
                }
                if (!meta.author) {
                    issues.push({ severity: 'info', code: 'META004', message: 'Author not specified' });
                }
                return { passed: issues.filter(i => i.severity === 'error').length === 0, issues };
            }
        });
        this.registerTest({
            name: 'structure',
            description: 'Validates skill directory structure',
            run: async (skill) => {
                const issues = [];
                const fs = await import('fs/promises');
                const path = await import('path');
                try {
                    const skillFile = path.join(skill.path, 'SKILL.md');
                    await fs.access(skillFile);
                }
                catch {
                    issues.push({ severity: 'error', code: 'STR001', message: 'SKILL.md file is missing' });
                }
                try {
                    const files = await fs.readdir(skill.path);
                    if (files.length === 0) {
                        issues.push({ severity: 'warning', code: 'STR002', message: 'Skill directory is empty' });
                    }
                }
                catch {
                    issues.push({ severity: 'error', code: 'STR003', message: 'Cannot read skill directory' });
                }
                return { passed: issues.filter(i => i.severity === 'error').length === 0, issues };
            }
        });
        this.registerTest({
            name: 'documentation',
            description: 'Validates skill documentation quality',
            run: async (skill) => {
                const issues = [];
                const fs = await import('fs/promises');
                const path = await import('path');
                try {
                    const skillFile = path.join(skill.path, 'SKILL.md');
                    const content = await fs.readFile(skillFile, 'utf-8');
                    if (content.length < 100) {
                        issues.push({ severity: 'warning', code: 'DOC001', message: 'SKILL.md content is too short' });
                    }
                    const hasUsage = content.toLowerCase().includes('usage') || content.includes('用法');
                    if (!hasUsage) {
                        issues.push({ severity: 'warning', code: 'DOC002', message: 'No usage section found' });
                    }
                    const hasExample = content.includes('```') || content.toLowerCase().includes('example');
                    if (!hasExample) {
                        issues.push({ severity: 'info', code: 'DOC003', message: 'No code examples found' });
                    }
                }
                catch {
                    issues.push({ severity: 'error', code: 'DOC004', message: 'Cannot read SKILL.md' });
                }
                return { passed: issues.filter(i => i.severity === 'error').length === 0, issues };
            }
        });
        this.registerTest({
            name: 'security',
            description: 'Security and safety checks',
            run: async (skill) => {
                const issues = [];
                const fs = await import('fs/promises');
                const path = await import('path');
                try {
                    const skillFile = path.join(skill.path, 'SKILL.md');
                    const content = await fs.readFile(skillFile, 'utf-8');
                    const dangerousPatterns = [
                        /eval\s*\(/,
                        /Function\s*\(/,
                        /exec\s*\(/,
                        /child_process/
                    ];
                    for (const pattern of dangerousPatterns) {
                        if (pattern.test(content)) {
                            issues.push({
                                severity: 'warning',
                                code: 'SEC001',
                                message: `Potentially dangerous pattern found: ${pattern.source}`
                            });
                        }
                    }
                }
                catch {
                    issues.push({ severity: 'error', code: 'SEC002', message: 'Cannot perform security scan' });
                }
                return { passed: issues.filter(i => i.severity === 'error').length === 0, issues };
            }
        });
        this.registerTest({
            name: 'performance',
            description: 'Performance and efficiency checks',
            run: async (skill) => {
                const issues = [];
                const fs = await import('fs/promises');
                const path = await import('path');
                try {
                    const stats = await fs.stat(skill.path);
                    const files = await fs.readdir(skill.path, { recursive: true });
                    if (files.length > 100) {
                        issues.push({ severity: 'warning', code: 'PERF001', message: 'Skill has many files, may impact loading time' });
                    }
                }
                catch {
                    issues.push({ severity: 'info', code: 'PERF002', message: 'Cannot perform performance analysis' });
                }
                return { passed: issues.filter(i => i.severity === 'error').length === 0, issues };
            }
        });
    }
    registerTest(test) {
        this.testCases.set(test.name, test);
    }
    async certify(skill) {
        const issues = [];
        let passedTests = 0;
        let totalTests = this.testCases.size;
        for (const [name, test] of this.testCases) {
            try {
                const result = await test.run(skill);
                issues.push(...result.issues);
                if (result.passed) {
                    passedTests++;
                }
            }
            catch (error) {
                issues.push({
                    severity: 'error',
                    code: 'TEST001',
                    message: `Test "${name}" failed to run: ${error}`
                });
            }
        }
        const score = Math.round((passedTests / totalTests) * 100);
        return {
            skillId: skill.id,
            passed: score >= 60,
            score,
            issues,
            timestamp: new Date()
        };
    }
    getCertificationLevel(result) {
        const sortedLevels = [...CERTIFICATION_LEVELS].sort((a, b) => b.requiredScore - a.requiredScore);
        for (const level of sortedLevels) {
            if (result.score >= level.requiredScore) {
                return level;
            }
        }
        return null;
    }
    listTests() {
        return Array.from(this.testCases.values());
    }
}
export default SkillCertifier;
//# sourceMappingURL=certifier.js.map