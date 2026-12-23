import { areas } from '@/skills/areas';
import skills from '@/skills/data/skills';
import { projects } from '@/skills/projects';
import { categoryTitles, SkillCategory } from '@/skills/skill-categories';
import { proficiencyTitles } from '@/skills/skill-proficiency';

const BASE_URL = 'https://liamr.co';

function generateLlmsTxt(): string {
    const lines: string[] = [];

    lines.push('# Liam Russell — Technical Lead');
    lines.push('');
    lines.push('> Technical Lead specialising in software architecture, scalable distributed systems, cloud infrastructure, and AI. Expert in React, Next.js, TypeScript, C# and .NET. Based in Canberra, Australia.');
    lines.push('');

    lines.push('- Availability: Open to opportunities');
    lines.push('- Location: Canberra, Australia. Canberra-based or remote roles');
    lines.push('- Suitable roles: Technical lead, software architect, platform engineer, and senior full-stack or front-end engineer');
    lines.push('- Main stack: TypeScript, React, Next.js, C#, .NET and AWS');
    lines.push('- Contact: Message Liam on [LinkedIn](https://www.linkedin.com/in/liam-russell/)');
    lines.push('');
    lines.push('What Liam works on:');
    lines.push('');
    for (const area of areas) {
        lines.push(`- ${area.title}: ${area.pitch}`);
    }
    lines.push('');
    lines.push(`Each skill below has a level. From lowest to highest: ${Object.values(proficiencyTitles).join(', ')}.`);
    lines.push('');

    lines.push('## Contact and profiles');
    lines.push('');
    lines.push('- [LinkedIn](https://www.linkedin.com/in/liam-russell/): Best place to contact Liam about a role');
    lines.push('- [GitHub](https://github.com/liam-russell): Code and open source');
    lines.push(`- [Website](${BASE_URL}/): Searchable skills browser, grouped by area, with side projects`);
    lines.push('');

    const skillTitles = new Map<string, string>(skills.map(s => [s.key, s.title]));
    lines.push('## Side projects');
    lines.push('');
    for (const project of projects) {
        const used = project.skillKeys.flatMap(key => skillTitles.get(key) ?? []);
        lines.push(`- [${project.name}](${project.href}): Skills used: ${used.join(', ')}`);
    }
    lines.push('');

    // Group skills by category
    const categoryGroups = new Map<SkillCategory, (typeof skills)[number][]>();
    for (const skill of skills) {
        const primaryCategory = skill.categories[0];
        if (!categoryGroups.has(primaryCategory)) {
            categoryGroups.set(primaryCategory, []);
        }
        categoryGroups.get(primaryCategory)!.push(skill);
    }

    for (const [category, categorySkills] of categoryGroups) {
        lines.push(`## ${categoryTitles[category]}`);
        lines.push('');
        for (const skill of categorySkills) {
            const proficiency = proficiencyTitles[skill.proficiency];
            const subSkillNote = skill.subSkills?.length
                ? ` (${skill.subSkills.map(s => s.name).join(', ')})`
                : '';
            lines.push(`- [${skill.title}](${BASE_URL}/skills/${skill.key}): ${proficiency}. ${skill.description}${subSkillNote}`);
        }
        lines.push('');
    }

    return lines.join('\n');
}

export function GET() {
    return new Response(generateLlmsTxt(), {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=86400',
        },
    });
}
