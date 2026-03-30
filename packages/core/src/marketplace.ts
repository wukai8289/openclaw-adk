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

export class SkillMarketplace {
  private config: MarketplaceConfig;
  private skills: Map<string, SkillPackage> = new Map();

  constructor(config: Partial<MarketplaceConfig> = {}) {
    this.config = {
      registryUrl: config.registryUrl || 'https://registry.openclaw.dev',
      cacheDir: config.cacheDir || '~/.openclaw/marketplace/cache',
      skillDirs: config.skillDirs || [
        '~/.openclaw/skills',
        '~/.claude/skills'
      ]
    };
  }

  async scan(): Promise<SkillPackage[]> {
    const skills: SkillPackage[] = [];

    for (const dir of this.config.skillDirs) {
      const expandedDir = dir.replace('~', process.env.HOME || '');
      try {
        const entries = await this.readDir(expandedDir);
        for (const entry of entries) {
          const skill = await this.loadSkill(expandedDir, entry);
          if (skill) {
            skills.push(skill);
            this.skills.set(skill.id, skill);
          }
        }
      } catch {
        continue;
      }
    }

    return skills;
  }

  private async readDir(dir: string): Promise<string[]> {
    const fs = await import('fs/promises');
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries.filter(e => e.isDirectory()).map(e => e.name);
  }

  private async loadSkill(baseDir: string, name: string): Promise<SkillPackage | null> {
    const fs = await import('fs/promises');
    const path = await import('path');
    const skillPath = path.join(baseDir, name);
    const skillFile = path.join(skillPath, 'SKILL.md');

    try {
      await fs.access(skillFile);
      return {
        id: name,
        metadata: {
          name,
          version: '1.0.0',
          description: `Skill: ${name}`
        },
        path: skillPath,
        installed: true,
        version: '1.0.0'
      };
    } catch {
      return null;
    }
  }

  search(query: string): SearchResult[] {
    const results: SearchResult[] = [];
    const lowerQuery = query.toLowerCase();

    for (const skill of this.skills.values()) {
      const nameMatch = skill.metadata.name.toLowerCase().includes(lowerQuery);
      const descMatch = skill.metadata.description.toLowerCase().includes(lowerQuery);
      const tagMatch = skill.metadata.tags?.some(t => t.toLowerCase().includes(lowerQuery));

      if (nameMatch || descMatch || tagMatch) {
        results.push({
          skill,
          score: nameMatch ? 1.0 : (descMatch ? 0.7 : 0.5),
          highlights: []
        });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  }

  getSkill(id: string): SkillPackage | undefined {
    return this.skills.get(id);
  }

  listAll(): SkillPackage[] {
    return Array.from(this.skills.values());
  }

  listByTag(tag: string): SkillPackage[] {
    return Array.from(this.skills.values()).filter(
      s => s.metadata.tags?.includes(tag)
    );
  }

  listByAuthor(author: string): SkillPackage[] {
    return Array.from(this.skills.values()).filter(
      s => s.metadata.author === author
    );
  }
}

export default SkillMarketplace;