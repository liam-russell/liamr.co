'use client';

import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import type { BrowserData, BrowserSkill } from '@/skills/browser-data';
import { areaById } from '@/skills/areas';
import { conceptIcons, fallbackConceptIcon } from './skills/concept-icons';
import { SkillGlyph, skillColorVars } from './skills/ring-icon';

interface Slot {
    /** Percentages of the field. */
    x: number;
    y: number;
}

interface FieldNode {
    skill: BrowserSkill;
    /** Drawn with its brand logo; otherwise with a symbol in its area's colour. */
    logo: boolean;
    desktop?: Slot;
    mobile?: Slot;
}

/** Staggered rows with a little fixed jitter, skipping slots the text needs. Must be deterministic: it renders on the server too. */
function buildSlots(cols: number, rows: number, top: number, bottom: number, isFree: (s: Slot) => boolean): Slot[] {
    const slots: Slot[] = [];
    for (let r = 0; r < rows; r++) {
        const count = r % 2 ? cols - 1 : cols;
        for (let c = 0; c < count; c++) {
            const seed = r * 31 + c * 17;
            const x = ((c + (r % 2 ? 1 : .5)) / cols) * 100 + ((seed * 7) % 11 - 5) * (18 / cols / 5);
            const y = top + (r / (rows - 1)) * (bottom - top) + ((seed * 5) % 9 - 4) * .25;
            const slot = { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
            if (isFree(slot)) slots.push(slot);
        }
    }
    // Hand slots out evenly across the field, so the strongest skills spread around and any gaps do too.
    return slots.map((slot, i) => ({ slot, order: (i * .618034) % 1 })).sort((a, b) => a.order - b.order).map(s => s.slot);
}

const within = (n: number, min: number, max: number) => n > min && n < max;

// Kept clear for the name, the text under it, and the search bar with its results.
const DESKTOP_SLOTS = buildSlots(26, 15, 12.5, 95, ({ x, y }) =>
    !(within(x, 18, 82) && within(y, 21, 47)) && !(within(x, 27, 73) && within(y, 44, 72)) && !(within(x, 24, 76) && y > 66));
const MOBILE_SLOTS = buildSlots(9, 17, 17.5, 89, ({ y }) => y < 24 || y > 83.5);

function buildNodes(skills: readonly BrowserSkill[]): FieldNode[] {
    const seen = new Set<string>();
    return [...skills]
        .sort((a, b) => b.proficiency - a.proficiency || b.related.length - a.related.length || (a.key < b.key ? -1 : 1))
        .map(skill => {
            // Several skills can share a logo (.NET, for one), so only the strongest wears it.
            // White marks would vanish in the light theme.
            const id = skill.icon.svg ?? skill.icon.path;
            const logo = !!id && !seen.has(id) && skill.icon.light.toLowerCase() !== '#ffffff';
            if (id && logo) seen.add(id);
            return { skill, logo };
        })
        .map((node, i) => ({ ...node, desktop: DESKTOP_SLOTS[i], mobile: MOBILE_SLOTS[i] }))
        .filter(n => n.desktop || n.mobile);
}

function colorVars({ skill, logo }: FieldNode): CSSProperties {
    if (logo) return skillColorVars(skill);
    const { color } = areaById[skill.area];
    return { '--cl': color, '--cd': color } as CSSProperties;
}

function NodeGlyph({ node, svgs }: { node: FieldNode; svgs: BrowserData['svgs'] }) {
    if (node.logo) return <SkillGlyph skill={node.skill} size={16} svgs={svgs} />;
    const Icon = conceptIcons[node.skill.key] ?? fallbackConceptIcon;
    return <Icon size={16} strokeWidth={2} className="hero-node-symbol" />;
}

const slotVars = ({ desktop, mobile }: FieldNode) => ({
    '--x': `${desktop?.x ?? 0}%`,
    '--y': `${desktop?.y ?? 0}%`,
    '--mx': `${mobile?.x ?? 0}%`,
    '--my': `${mobile?.y ?? 0}%`,
    // Quieter towards the middle, so the field frames the name.
    '--o': Math.min(1, .3 + Math.hypot(((desktop?.x ?? 0) - 50) / 50, ((desktop?.y ?? 0) - 50) / 50) * .5).toFixed(2),
    '--d': `${Math.round(Math.hypot((desktop?.x ?? 50) - 50, (desktop?.y ?? 50) - 50) * 9)}ms`,
}) as CSSProperties;

/** How close the pointer has to be to wake a skill, in pixels. */
const REACH = 64;
/** Skills sharpen gradually as the pointer comes within this distance. */
const FOCUS = 170;

/**
 * The hero's backdrop: real skills scattered around the name. They sit faded and out of
 * focus until the pointer comes near; the closest one lights up and draws lines to its related skills; while searching, the matches light up instead.
 * Decorative, so it's hidden from assistive tech: everything here is also in the browser below.
 */
export default memo(function HeroField({ data, hits, onOpen }: {
    data: BrowserData;
    /** Keys matching the current search, or null when not searching. */
    hits: ReadonlySet<string> | null;
    onOpen: (key: string) => void;
}) {
    const nodes = useMemo(() => buildNodes(data.skills), [data.skills]);
    const byKey = useMemo(() => new Map(nodes.map(n => [n.skill.key, n])), [nodes]);
    const ref = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<string | null>(null);
    const [mobile, setMobile] = useState(false);

    useEffect(() => {
        // Matches the compact layout in globals.css.
        const mq = window.matchMedia('(max-width: 899px)');
        const onChange = () => setMobile(mq.matches);
        onChange();
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    // Fade with the scroll position itself, so the backdrop never pops in or out on the way past.
    useEffect(() => {
        const field = ref.current;
        if (!field) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            const gone = Math.min(1, Math.max(0, (window.scrollY / field.offsetHeight - .25) / .55));
            field.style.opacity = String(1 - gone);
            field.style.visibility = gone === 1 ? 'hidden' : '';
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    useEffect(() => {
        const field = ref.current;
        if (!field) return;
        const slotOf = (n: FieldNode) => (mobile ? n.mobile : n.desktop);
        const elements = field.querySelectorAll<HTMLElement>('.hero-node');
        const focus = new Float32Array(nodes.length);
        let frame = 0;
        let px = 0;
        let py = 0;
        const update = () => {
            frame = 0;
            const r = field.getBoundingClientRect();
            if (r.bottom < 0) return;
            const x = px - r.left;
            const y = py - r.top;
            field.style.setProperty('--fx', `${((.5 - x / r.width) * 24).toFixed(1)}px`);
            field.style.setProperty('--fy', `${((.5 - y / r.height) * 24).toFixed(1)}px`);

            let nearest: string | null = null;
            let distance = REACH;
            nodes.forEach((n, i) => {
                const s = slotOf(n);
                if (!s) return;
                const d = Math.hypot(s.x / 100 * r.width - x, s.y / 100 * r.height - y);
                const f = Math.round(Math.max(0, 1 - d / FOCUS) * 20) / 20;
                if (f !== focus[i]) {
                    focus[i] = f;
                    elements[i].style.setProperty('--f', String(f));
                }
                if (d < distance) {
                    distance = d;
                    nearest = n.skill.key;
                }
            });
            setActive(nearest);
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;
            px = e.clientX;
            py = e.clientY;
            if (!frame) frame = requestAnimationFrame(update);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
        };
    }, [nodes, mobile]);

    const activeNode = !hits && active ? byKey.get(active) : undefined;
    const from = activeNode && (mobile ? activeNode.mobile : activeNode.desktop);
    const related = activeNode ? activeNode.skill.related.filter(k => byKey.has(k)) : [];

    return (
        <div ref={ref} aria-hidden="true" className="hero-field">
            <div className="hero-field-inner">
                {activeNode && from && (
                    <svg key={active} className="hero-links sk" style={colorVars(activeNode)}>
                        {related.map((k, i) => {
                            const node = byKey.get(k)!;
                            const to = mobile ? node.mobile : node.desktop;
                            return to && (
                                <line
                                    key={k}
                                    x1={`${from.x}%`}
                                    y1={`${from.y}%`}
                                    x2={`${to.x}%`}
                                    y2={`${to.y}%`}
                                    pathLength={1}
                                    className="connector"
                                    style={{ animationDelay: `${i * 25}ms` }}
                                />
                            );
                        })}
                    </svg>
                )}
                {nodes.map(n => {
                    const k = n.skill.key;
                    const state = hits ? (hits.has(k) ? 'hit' : 'off') : k === active ? 'on' : related.includes(k) ? 'near' : undefined;
                    const x = (mobile ? n.mobile : n.desktop)?.x ?? 50;
                    const margin = mobile ? 18 : 6;
                    return (
                        <span
                            key={k}
                            data-edge={x < margin ? 'left' : x > 100 - margin ? 'right' : undefined}
                            data-s={state}
                            data-active={k === active || undefined}
                            data-low={(n.mobile?.y ?? 0) > 50 || undefined}
                            onClick={() => onOpen(k)}
                            className={cn('hero-node sk lit', !n.desktop && 'min-[900px]:hidden', !n.mobile && 'max-[899px]:hidden')}
                            style={{ ...colorVars(n), ...slotVars(n) }}
                        >
                            <span className="hero-node-disc">
                                <NodeGlyph node={n} svgs={data.svgs} />
                            </span>
                            <span className="hero-node-label">{n.skill.title}</span>
                        </span>
                    );
                })}
            </div>
        </div>
    );
});
