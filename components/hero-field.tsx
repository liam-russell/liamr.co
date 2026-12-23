'use client';

import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import type { BrowserData, BrowserSkill } from '@/skills/browser-data';
import { SkillGlyph, skillColorVars } from './skills/ring-icon';

interface Slot {
    /** Percentages of the field. */
    x: number;
    y: number;
}

interface FieldNode {
    skill: BrowserSkill;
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
            const x = ((c + (r % 2 ? 1 : .5)) / cols) * 100 + ((seed * 7) % 11 - 5) * (12 / cols / 5);
            const y = top + (r / (rows - 1)) * (bottom - top) + ((seed * 5) % 9 - 4) * .35;
            const slot = { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
            if (isFree(slot)) slots.push(slot);
        }
    }
    // Spread the strongest skills around instead of filling the top row with them.
    return slots.map((slot, i) => ({ slot, order: (i * 37) % 101 })).sort((a, b) => a.order - b.order).map(s => s.slot);
}

const within = (n: number, min: number, max: number) => n > min && n < max;

// Kept clear for the name, the text under it, and the search bar with its results.
const DESKTOP_SLOTS = buildSlots(12, 8, 13.5, 90, ({ x, y }) =>
    !(within(x, 6.5, 93.5) && within(y, 17, 46)) && !(within(x, 25, 75) && within(y, 45, 72)) && !(within(x, 19, 81) && y > 71));
const MOBILE_SLOTS = buildSlots(5, 11, 19.5, 88, ({ y }) => y < 22 || y > 83);

function buildNodes(skills: readonly BrowserSkill[]): FieldNode[] {
    // Several skills can share a brand icon (.NET, for one); show each icon once.
    const seen = new Set<string>();
    return skills
        // White brand marks would vanish in the light theme.
        .filter(s => (s.icon.path || s.icon.svg) && s.icon.light.toLowerCase() !== '#ffffff')
        .sort((a, b) => b.proficiency - a.proficiency || b.related.length - a.related.length || (a.key < b.key ? -1 : 1))
        .filter(({ icon }) => {
            const id = (icon.svg ?? icon.path)!;
            return !seen.has(id) && seen.add(id);
        })
        .slice(0, Math.max(DESKTOP_SLOTS.length, MOBILE_SLOTS.length))
        .map((skill, i) => ({ skill, desktop: DESKTOP_SLOTS[i], mobile: MOBILE_SLOTS[i] }));
}

const slotVars = ({ desktop, mobile }: FieldNode) => ({
    '--x': `${desktop?.x ?? 0}%`,
    '--y': `${desktop?.y ?? 0}%`,
    '--mx': `${mobile?.x ?? 0}%`,
    '--my': `${mobile?.y ?? 0}%`,
    '--d': `${Math.round(Math.hypot((desktop?.x ?? 50) - 50, (desktop?.y ?? 50) - 50) * 9)}ms`,
}) as CSSProperties;

/** How close the pointer has to be to wake a skill, in pixels. */
const REACH = 130;

/**
 * The hero's backdrop: real skills scattered around the name. The one nearest the pointer lights up
 * and draws lines to its related skills; while searching, the matches light up instead.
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

    useEffect(() => {
        const field = ref.current;
        if (!field) return;
        const slotOf = (n: FieldNode) => (mobile ? n.mobile : n.desktop);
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
            for (const n of nodes) {
                const s = slotOf(n);
                if (!s) continue;
                const d = Math.hypot(s.x / 100 * r.width - x, s.y / 100 * r.height - y);
                if (d < distance) {
                    distance = d;
                    nearest = n.skill.key;
                }
            }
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
                    <svg key={active} className="hero-links sk" style={skillColorVars(activeNode.skill)}>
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
                                    style={{ animationDelay: `${i * 40}ms` }}
                                />
                            );
                        })}
                    </svg>
                )}
                {nodes.map(n => {
                    const k = n.skill.key;
                    const state = hits ? (hits.has(k) ? 'on' : 'off') : k === active ? 'on' : related.includes(k) ? 'near' : undefined;
                    const x = (mobile ? n.mobile : n.desktop)?.x ?? 50;
                    const margin = mobile ? 18 : 6;
                    return (
                        <span
                            key={k}
                            data-edge={x < margin ? 'left' : x > 100 - margin ? 'right' : undefined}
                            data-s={state}
                            data-low={(n.mobile?.y ?? 0) > 50 || undefined}
                            onClick={() => onOpen(k)}
                            className={cn('hero-node sk lit', !n.desktop && 'min-[900px]:hidden', !n.mobile && 'max-[899px]:hidden')}
                            style={{ ...skillColorVars(n.skill), ...slotVars(n) }}
                        >
                            <span className="hero-node-disc">
                                <SkillGlyph skill={n.skill} size={26} svgs={data.svgs} />
                            </span>
                            <span className="hero-node-label">{n.skill.title}</span>
                        </span>
                    );
                })}
            </div>
        </div>
    );
});
