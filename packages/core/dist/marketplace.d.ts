export interface SkillMetadata {
    name: string;
    version: string;
    description: string;
    author?: string;
    tags?: string[];
    dependencies?: string[];
}
export interface SkillPackage {
    id: string;
    metadata: SkillMetadata;
    path: string;
    installed: boolean;
    version: string;
}
export interface SearchResult {
    skill: SkillPackage;
    score: number;
    highlights: string[];
}
export interface MarketplaceConfig {
    registryUrl: string;
    cacheDir: string;
    skillDirs: string[];
}
export declare class SkillMarketplace {
    private config;
    private skills;
    constructor(config?: Partial<MarketplaceConfig>);
    scan(): Promise<SkillPackage[]>;
    private readDir;
    private loadSkill;
    search(query: string): SearchResult[];
    getSkill(id: string): SkillPackage | undefined;
    listAll(): SkillPackage[];
    listByTag(tag: string): SkillPackage[];
    listByAuthor(author: string): SkillPackage[];
}
export default SkillMarketplace;
//# sourceMappingURL=marketplace.d.ts.map