import type { CSSProperties, ReactNode } from 'react';
import type { BrowserSkill } from '@/skills/browser-data';
import { SkillProficiency } from '@/skills/skill-proficiency';

/** CSS variables carrying a skill's brand colour for the current theme (see `.sk` in globals.css). */
export function skillColorVars(skill: BrowserSkill): CSSProperties {
    return { '--cl': skill.icon.light, '--cd': skill.icon.dark } as CSSProperties;
}

/** A brand icon: monochrome by default, full colour inside `.lit` or a lit/focused chip. */
export function SkillGlyph({ skill, size, svgs }: { skill: BrowserSkill; size: number; svgs: Record<string, string> }) {
    const { path, svg } = skill.icon;

    if (path) {
        return (
            <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="block flex-none">
                <path d={path} className="ic-path" />
            </svg>
        );
    }

    if (svg && svgs[svg]) {
        return (
            <span
                aria-hidden="true"
                className="ic-svg inline-flex flex-none"
                style={{ width: size, height: size }}
                dangerouslySetInnerHTML={{ __html: svgs[svg] }}
            />
        );
    }

    if (size >= 20) {
        return (
            <span
                aria-hidden="true"
                className="inline-flex flex-none items-center justify-center font-serif font-bold leading-none text-white"
                style={{ width: size, height: size, borderRadius: Math.round(size * .28), fontSize: Math.round(size * .62), background: 'var(--c)' }}
            >
                {skill.title.charAt(0).toUpperCase()}
            </span>
        );
    }

    const dot = Math.max(4, Math.round(size * .45));
    return (
        <span aria-hidden="true" className="inline-flex flex-none items-center justify-center" style={{ width: size, height: size }}>
            <span className="ic-dot rounded-full" style={{ width: dot, height: dot }} />
        </span>
    );
}

/** How much of the ring each level fills. Proficient closes it, and Expert adds a star. */
const RING_FILL: Record<SkillProficiency, number> = {
    [SkillProficiency.Learning]: 1 / 3,
    [SkillProficiency.Familiar]: 2 / 3,
    [SkillProficiency.Proficient]: 1,
    [SkillProficiency.Expert]: 1,
};

/** A five-pointed star centred on (cx, cy), as SVG polygon points. */
function starPoints(cx: number, cy: number, radius: number): string {
    return Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 ? radius * .48 : radius;
        const angle = -Math.PI / 2 + i * Math.PI / 5;
        return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
    }).join(' ');
}

/** The proficiency ring, drawn around whatever it is given (a brand icon, or nothing in the legend). */
export function ProficiencyRing({ proficiency, size, children }: { proficiency: SkillProficiency; size: number; children?: ReactNode }) {
    const centre = size / 2;
    const r = centre - 1.5;
    const circumference = 2 * Math.PI * r;
    const fill = RING_FILL[proficiency];
    const star = centre + r * .74;

    return (
        <span className="relative inline-flex flex-none items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="absolute inset-0 -rotate-90">
                <circle cx={centre} cy={centre} r={r} fill="none" stroke="var(--ring-track)" strokeWidth={2} />
                <circle
                    cx={centre}
                    cy={centre}
                    r={r}
                    fill="none"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeDasharray={fill < 1 ? `${circumference * fill} ${circumference}` : undefined}
                    className="ring-arc"
                />
            </svg>
            {children}
            {proficiency === SkillProficiency.Expert && (
                <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="absolute inset-0 overflow-visible">
                    {/* Grows more slowly than the ring, so it stays legible on chips and small on skill pages. */}
                    <polygon points={starPoints(star, star, 4.6 * Math.pow(size / 22, .75))} className="ring-star" />
                </svg>
            )}
        </span>
    );
}

/** Proficiency ring around the skill's brand icon. */
export function RingIcon({ skill, size, svgs }: { skill: BrowserSkill; size: number; svgs: Record<string, string> }) {
    return (
        <ProficiencyRing proficiency={skill.proficiency} size={size}>
            <SkillGlyph skill={skill} size={Math.round(size * .52)} svgs={svgs} />
        </ProficiencyRing>
    );
}
