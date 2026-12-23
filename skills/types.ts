import { SkillCategory } from "./skill-categories";
import { SkillProficiency } from "./skill-proficiency";

export interface SubSkill {
    name: string;
    /** Official page for a named product, library or standard. Leave out for general concepts. */
    url?: string;
}

export interface Skill {
    key: string;
    title: string;
    description: string;
    categories: readonly SkillCategory[];
    proficiency: SkillProficiency;
    /** Official page for a named product, library or standard. Leave out for general concepts. */
    link?: string;
    subSkills?: readonly SubSkill[];
    relatedSkillKeys?: readonly string[];
}