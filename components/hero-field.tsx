'use client';

import { memo, startTransition, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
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

/** Something outside the field that lights up a set of skills and joins them to itself. */
export interface FieldSource extends Slot {
    keys: readonly string[];
    color: string;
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
    !(within(x, 18, 82) && within(y, 24.5, 55)) && !(within(x, 27, 73) && within(y, 50, 72)) && !(within(x, 24, 76) && y > 66));
const MOBILE_SLOTS = buildSlots(9, 17, 17.5, 89, ({ y }) => y < 30);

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

const visibility = (n: FieldNode) => cn(!n.desktop && 'min-[900px]:hidden', !n.mobile && 'max-[899px]:hidden');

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
}) as CSSProperties;

/** How close the pointer has to be to wake a skill, in pixels. */
const REACH = 64;

type NodeState = 'active' | 'near' | 'hit' | undefined;

/** The sharp version of a skill: invisible until it has a state. Memoised, so waking one doesn't touch the rest. */
const SharpNode = memo(function SharpNode({ node, state, mobile, svgs, onOpen }: {
    node: FieldNode;
    state: NodeState;
    mobile: boolean;
    svgs: BrowserData['svgs'];
    onOpen: (key: string) => void;
}) {
    const x = (mobile ? node.mobile : node.desktop)?.x ?? 50;
    const margin = mobile ? 18 : 6;
    return (
        <span
            data-s={state}
            data-edge={x < margin ? 'left' : x > 100 - margin ? 'right' : undefined}
            onClick={() => onOpen(node.skill.key)}
            className={cn('hero-node hero-node-sharp sk lit', visibility(node))}
            style={{ ...colorVars(node), ...slotVars(node) }}
        >
            <span className="hero-node-disc"><NodeGlyph node={node} svgs={svgs} /></span>
            <span className="hero-node-label">{node.skill.title}</span>
        </span>
    );
});

/** Every skill, faint and out of focus. Never changes, so the browser blurs it once and reuses the result. */
const SoftLayer = memo(function SoftLayer({ nodes, svgs }: { nodes: FieldNode[]; svgs: BrowserData['svgs'] }) {
    return (
        <div className="hero-soft">
            {nodes.map(n => (
                <span
                    key={n.skill.key}
                    className={cn('hero-node hero-node-soft sk lit', visibility(n))}
                    style={{ ...colorVars(n), ...slotVars(n) }}
                >
                    <span className="hero-node-disc"><NodeGlyph node={n} svgs={svgs} /></span>
                </span>
            ))}
        </div>
    );
});

/**
 * The hero's backdrop: every skill scattered around the name, faded and out of focus. The one nearest
 * the pointer sharpens and draws lines to its related skills; while searching, the matches sharpen instead.
 * Decorative, so it's hidden from assistive tech: everything here is also in the browser below.
 *
 * Kept cheap on purpose: nothing here is filtered, masked or moved as the pointer moves. Sharp copies
 * fade in over one static blurred layer, which only costs the compositor.
 */
export default memo(function HeroField({ data, hits, source, onOpen }: {
    data: BrowserData;
    /** Keys matching the current search, or null when not searching. */
    hits: ReadonlySet<string> | null;
    source: FieldSource | null;
    onOpen: (key: string) => void;
}) {
    const nodes = useMemo(() => buildNodes(data.skills), [data.skills]);
    const byKey = useMemo(() => new Map(nodes.map(n => [n.skill.key, n])), [nodes]);
    const ref = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<string | null>(null);
    const [mobile, setMobile] = useState(false);
    // The sharp copies only matter once there's a pointer or a search, so they stay out of the served HTML.
    const [ready, setReady] = useState(false);

    useEffect(() => {
        // Matches the compact layout in globals.css.
        const mq = window.matchMedia('(max-width: 899px)');
        const onChange = () => setMobile(mq.matches);
        onChange();
        startTransition(() => setReady(true));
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
        let frame = 0;
        let px = 0;
        let py = 0;
        const update = () => {
            frame = 0;
            const r = field.getBoundingClientRect();
            if (r.bottom < 0) return;
            let nearest: string | null = null;
            let distance = REACH;
            for (const n of nodes) {
                const s = mobile ? n.mobile : n.desktop;
                if (!s) continue;
                const d = Math.hypot(s.x / 100 * r.width + r.left - px, s.y / 100 * r.height + r.top - py);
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

    const lit = hits ?? (source && new Set(source.keys));
    const activeNode = !lit && active ? byKey.get(active) : undefined;
    const from = source ?? (activeNode && (mobile ? activeNode.mobile : activeNode.desktop));
    const related = (source?.keys ?? activeNode?.skill.related ?? []).filter(k => byKey.has(k));
    const linkStyle = source ? { '--cl': source.color, '--cd': source.color } as CSSProperties : activeNode && colorVars(activeNode);

    return (
        <div ref={ref} aria-hidden="true" data-searching={lit ? '' : undefined} className="hero-field">
            <SoftLayer nodes={nodes} svgs={data.svgs} />
            {from && (
                <svg key={source?.keys.join() ?? active} className="hero-links sk" style={linkStyle}>
                    {related.map((k, i) => {
                        const node = byKey.get(k)!;
                        const to = mobile ? node.mobile : node.desktop;
                        // Lines from a side project only go up, so they don't cross the names beside it.
                        return to && !(source && to.y > from.y) && (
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
            {ready && nodes.map(n => {
                const k = n.skill.key;
                const state = lit ? (lit.has(k) ? 'hit' : undefined) : k === active ? 'active' : related.includes(k) ? 'near' : undefined;
                return <SharpNode key={k} node={n} state={state} mobile={mobile} svgs={data.svgs} onOpen={onOpen} />;
            })}
        </div>
    );
});
