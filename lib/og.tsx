import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import type { CSSProperties, ReactNode } from 'react';
import { browserData, type BrowserSkill } from '@/skills/browser-data';

export const ogSize = { width: 1200, height: 630 };

const { width: W, height: H } = ogSize;

/** The name's typeface, in the two weights the hero uses. next/og can't read the variable font the site loads. */
export async function ogFonts() {
    const load = (weight: 300 | 600) => readFile(join(process.cwd(), `assets/fonts/roboto-slab-latin-${weight}-normal.woff`));
    const [light, semibold] = await Promise.all([load(300), load(600)]);
    return [
        { name: 'Roboto Slab', data: light, weight: 300 as const },
        { name: 'Roboto Slab', data: semibold, weight: 600 as const },
    ];
}

const toDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/** The favicon's mark (app/icon.svg). */
export function Mark({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 32 32">
            <defs>
                <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#60a5fa" />
                    <stop offset="1" stopColor="#22b8f5" />
                </linearGradient>
            </defs>
            <circle cx="16" cy="16" r="16" fill="#0a1a44" />
            <circle cx="16" cy="16" r="14" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="3" />
            <path d="M16 2a14 14 0 1 1-14 14" fill="none" stroke="url(#ring)" strokeWidth="3" strokeLinecap="round" />
            <path fill="#fff" d="M10 8h8v4h-2v8h4v-2h4v6H10v-4h2v-8h-2z" />
        </svg>
    );
}

/** A skill's logo as SVG markup, or null when it has none that can be nested safely. */
function glyph({ icon }: BrowserSkill, x: number, y: number, size: number): string | null {
    if (icon.path) return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${icon.dark}" d="${icon.path}"/></svg>`;
    const svg = icon.svg && browserData.svgs[icon.svg];
    // Ids would clash between logos sharing one document.
    if (!svg || svg.includes('id="')) return null;
    return svg.replace('width="100%" height="100%"', `x="${x}" y="${y}" width="${size}" height="${size}"`);
}

function disc(skill: BrowserSkill, x: number, y: number, r: number, lit: boolean): string {
    const size = r * .98;
    const c = skill.icon.dark;
    return (lit ? `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="${c}" fill-opacity=".16"/>` : '')
        + `<circle cx="${x}" cy="${y}" r="${r}" fill="#0f1421"/>`
        + `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity="${lit ? .18 : .07}" stroke="${c}" stroke-opacity="${lit ? 1 : .35}" stroke-width="1.5"/>`
        + glyph(skill, x - size / 2, y - size / 2, size);
}

/** Logos on staggered rows around the middle, strongest skills first, as in the hero's backdrop. */
const fieldNodes = (() => {
    const slots: { x: number; y: number }[] = [];
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 15; col++) {
            const seed = row * 31 + col * 17;
            const x = (col + (row % 2 ? .75 : .25)) * (W / 14.5) + ((seed * 7) % 11 - 5) * 2;
            const y = 40 + row * 78 + ((seed * 5) % 9 - 4) * 2;
            if (!(x > 175 && x < W - 175 && y > 90 && y < H - 95)) slots.push({ x, y });
        }
    }
    const spread = slots.map((slot, i) => ({ slot, order: (i * .618034) % 1 })).sort((a, b) => a.order - b.order);

    const seen = new Set<string>();
    const logos = [...browserData.skills]
        .sort((a, b) => b.proficiency - a.proficiency || b.related.length - a.related.length)
        .filter(s => {
            const id = s.icon.path ?? s.icon.svg;
            if (!id || seen.has(id) || !glyph(s, 0, 0, 1)) return false;
            seen.add(id);
            return true;
        });
    return spread.slice(0, logos.length).map(({ slot }, i) => ({ skill: logos[i], ...slot }));
})();

/** The blurred field, with the given skills in focus and joined up. */
function fieldImage(lit: readonly string[]): string {
    const focused = lit.flatMap(k => fieldNodes.filter(n => n.skill.key === k));
    const soft = fieldNodes.filter(n => !focused.includes(n)).map(n => {
        const fromCentre = Math.hypot((n.x - W / 2) / (W / 2), (n.y - H / 2) / (H / 2));
        return `<g opacity="${Math.min(.62, .18 + fromCentre * .3).toFixed(2)}">${disc(n.skill, n.x, n.y, 25, false)}</g>`;
    });
    return toDataUri(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
        + `<defs><filter id="blur" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2.2"/></filter></defs>`
        + `<g filter="url(#blur)">${soft.join('')}</g>`
        + focused.map(n => disc(n.skill, n.x, n.y, 28, true)).join('')
        + '</svg>');
}

const fill: CSSProperties = { position: 'absolute', top: 0, left: 0, width: W, height: H, display: 'flex' };

async function renderBackdrop(lit: readonly string[]): Promise<string> {
    const image = new ImageResponse(
        (
            <div style={{ ...fill, background: '#050a18' }}>
                <div style={{ ...fill, backgroundImage: 'radial-gradient(ellipse 720px 400px at 600px 270px, rgba(37,99,235,.42), rgba(37,99,235,0))' }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fieldImage(lit)} width={W} height={H} alt="" style={{ position: 'absolute', top: 0, left: 0 }} />
            </div>
        ),
        ogSize,
    );
    return `data:image/png;base64,${Buffer.from(await image.arrayBuffer()).toString('base64')}`;
}

const backdrops = new Map<string, Promise<string>>();

/** The hero's backdrop at share-image size: navy, blue glow, faded skills. Blurring is slow, so each one is drawn once and reused. */
export function ogBackdrop(lit: readonly string[] = []): Promise<string> {
    const id = lit.join();
    let backdrop = backdrops.get(id);
    if (!backdrop) {
        backdrop = renderBackdrop(lit);
        backdrops.set(id, backdrop);
    }
    return backdrop;
}

export function OgFrame({ backdrop, children }: { backdrop: string; children: ReactNode }) {
    return (
        <div style={{ ...fill, color: '#e2e8f0', fontFamily: 'Roboto Slab' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={backdrop} width={W} height={H} alt="" style={{ position: 'absolute', top: 0, left: 0 }} />
            <div style={{ ...fill, flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
        </div>
    );
}

/** The proficiency ring around a skill's logo, the same idea as the mark. Full-colour logos sit on white, as some have near-black parts. */
export function OgSkillRing({ skill, size }: { skill: BrowserSkill; size: number }) {
    const r = 46;
    const circumference = 2 * Math.PI * r;
    const c = skill.icon.dark;
    const svg = skill.icon.svg && browserData.svgs[skill.icon.svg];
    const inner = Math.round(size * .5);
    return (
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}>
            <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: 'absolute', top: 0, left: 0 }}>
                <circle cx="50" cy="50" r={r} fill={svg && !skill.icon.path ? '#f1f5f9' : '#0a1022'} stroke="#fff" strokeOpacity=".14" strokeWidth="7" />
                <circle cx="50" cy="50" r={r} fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${circumference * (skill.proficiency + 1) / 4} ${circumference}`} transform="rotate(-90 50 50)" />
            </svg>
            {skill.icon.path && <svg width={inner} height={inner} viewBox="0 0 24 24"><path d={skill.icon.path} fill={c} /></svg>}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {!skill.icon.path && svg && <img src={toDataUri(svg)} width={inner} height={inner} alt="" />}
            {!skill.icon.path && !svg && <span style={{ fontSize: Math.round(size * .42), fontWeight: 600, color: c }}>{skill.title.charAt(0).toUpperCase()}</span>}
        </div>
    );
}

