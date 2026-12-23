'use client';

import { useEffect, useRef, type RefObject } from 'react';
import type { BrowserSkill } from '@/skills/browser-data';
import { prefersReducedMotion } from './skills/motion';

/*
 * The name, as light. A small hand-written WebGL layer (no libraries) that:
 *   - streams particles out of the skill icons to assemble the name on first load,
 *   - re-forms them into the best match while searching.
 *
 * Whenever nothing is moving, a crisp "face" stands in for the particles: the real <h1> for the name,
 * a painted canvas for a skill. So the type stays sharp, and the page reads fine without WebGL. Movement is a pure function of two point sets and a clock, so there is
 * no simulation to step. Once everything has settled the loop stops and the layer is taken off the page.
 */

const VERTEX = `
attribute vec2 a_from, a_to;
attribute vec4 a_from_color, a_to_color;
attribute vec2 a_seed;
uniform vec2 u_size;
uniform float u_dpr, u_time, u_point;
varying vec4 v_color;
varying float v_heat;

void main() {
    float t = clamp(u_time * 1.45 - a_seed.x * .45, 0., 1.);
    float e = t * t * t * (t * (t * 6. - 15.) + 10.);
    float lift = sin(3.14159265 * e);
    vec2 delta = a_to - a_from;
    vec2 p = a_from + delta * e;
    p += vec2(-delta.y, delta.x) * lift * (a_seed.y - .5) * .16;
    p += vec2(sin(p.y * .021 + a_seed.x * 6.), cos(p.x * .017 + a_seed.y * 6.)) * lift * 9.;

    gl_Position = vec4(p.x / u_size.x * 2. - 1., 1. - p.y / u_size.y * 2., 0., 1.);
    v_heat = lift;
    gl_PointSize = u_point * u_dpr * (1. + v_heat * a_seed.y * .25);
    v_color = mix(a_from_color, a_to_color, e);
    v_color.a *= mix(1., .3 + a_seed.x * .45, v_heat);
}`;

const FRAGMENT = `
precision mediump float;
uniform float u_glow;
varying vec4 v_color;
varying float v_heat;

void main() {
    float d = length(gl_PointCoord - .5);
    float a = v_color.a * (1. - smoothstep(.36, .5, d));
    gl_FragColor = vec4(v_color.rgb * a, a * (1. - u_glow * v_heat));
}`;

interface Points {
    xy: Float32Array;
    rgba: Uint8Array;
}

const FORM_MS = 900;
const INTRO_MS = 1700;

// The assembly plays once per page load, not on every return to the home page.
let introduced = false;

function compile(gl: WebGLRenderingContext): WebGLProgram | null {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Picks `count` points from the painted pixels, ordered left to right with some noise so shapes flow into each other. */
function sample(ctx: CanvasRenderingContext2D, scale: number, offsetX: number, offsetY: number, count: number): Points | null {
    const { width, height } = ctx.canvas;
    const { data } = ctx.getImageData(0, 0, width, height);
    const filled: number[] = [];
    for (let i = 0; i < width * height; i++) if (data[i * 4 + 3] > 140) filled.push(i);
    if (!filled.length) return null;

    // One random pick from each equal slice of the list, so coverage is even without shuffling it.
    const slice = filled.length / count;
    const picks = Array.from({ length: count }, (_, i) => {
        const pixel = filled[Math.min(filled.length - 1, Math.floor((i + Math.random()) * slice))];
        return { pixel, order: pixel % width + Math.random() * width * .22 };
    }).sort((a, b) => a.order - b.order);

    const xy = new Float32Array(count * 2);
    const rgba = new Uint8Array(count * 4);
    picks.forEach(({ pixel }, i) => {
        xy[i * 2] = offsetX + (pixel % width + Math.random()) / scale;
        xy[i * 2 + 1] = offsetY + (Math.floor(pixel / width) + Math.random()) / scale;
        for (let c = 0; c < 3; c++) rgba[i * 4 + c] = data[pixel * 4 + c];
        rgba[i * 4 + 3] = 255;
    });
    return { xy, rgba };
}

function surface(width: number, height: number, scale: number): CanvasRenderingContext2D | null {
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx?.scale(scale, scale);
    return ctx;
}

const fontOf = (style: CSSStyleDeclaration, size = style.fontSize) => `${style.fontWeight} ${size} ${style.fontFamily}`;

/** Paints the heading exactly where the browser laid it out, letter by letter, so the hand-over is invisible. */
function paintName(ctx: CanvasRenderingContext2D, name: HTMLElement, origin: DOMRect) {
    ctx.textBaseline = 'alphabetic';
    const stops = getComputedStyle(document.documentElement).getPropertyValue('--text-gradient').match(/#[0-9a-f]{6}/gi) ?? [];

    for (const span of name.querySelectorAll('span')) {
        const text = span.firstChild;
        if (!text) continue;
        // Each half of the name has its own weight and colour.
        const style = getComputedStyle(span);
        ctx.font = fontOf(style);
        if (span.classList.contains('text-gradient') && stops.length) {
            // Same geometry as a 135deg CSS gradient.
            const b = span.getBoundingClientRect();
            const cx = b.left - origin.left + b.width / 2;
            const cy = b.top - origin.top + b.height / 2;
            const half = (b.width + b.height) / 4;
            const gradient = ctx.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
            stops.forEach((stop, i) => gradient.addColorStop(i / (stops.length - 1), stop));
            ctx.fillStyle = gradient;
        } else {
            ctx.fillStyle = style.color;
        }
        const range = document.createRange();
        [...(text.textContent ?? '')].forEach((letter, i) => {
            range.setStart(text, i);
            range.setEnd(text, i + 1);
            const r = range.getBoundingClientRect();
            const m = ctx.measureText(letter);
            const baseline = r.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
            ctx.fillText(letter, r.left - origin.left, baseline - origin.top);
        });
    }
}

/** Breaks a title into the given number of lines, as evenly as its words allow. */
function balance(title: string, lines: number): string[] {
    const words = title.split(' ');
    const target = title.length / lines;
    const out: string[] = [];
    let line = '';
    for (const word of words) {
        if (line && out.length < lines - 1 && line.length + word.length / 2 > target) {
            out.push(line);
            line = word;
        } else {
            line = line ? `${line} ${word}` : word;
        }
    }
    return [...out, line];
}

async function loadSvg(markup: string): Promise<HTMLImageElement | null> {
    let svg = markup.replace('width="100%" height="100%"', 'width="512" height="512"');
    if (!svg.includes('xmlns=')) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    const image = new Image();
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    try {
        await image.decode();
        return image;
    } catch {
        return null;
    }
}

/** Paints a skill's logo and title into the space the name normally fills. */
function paintSkill(ctx: CanvasRenderingContext2D, skill: BrowserSkill, logo: HTMLImageElement | null, style: CSSStyleDeclaration, color: string, width: number, height: number) {
    const hasLogo = !!(skill.icon.path || logo);
    const max = Math.min(parseFloat(style.fontSize) * .86, height);
    ctx.textBaseline = 'alphabetic';
    ctx.letterSpacing = '0px';

    // One to three lines, whichever lets the type be largest. The logo sits beside the first.
    let best = { size: 0, lines: [skill.title] };
    for (let n = 1; n <= 3; n++) {
        const lines = balance(skill.title, n);
        ctx.font = fontOf(style, '100px');
        const widest = Math.max(...lines.map((l, i) => ctx.measureText(l).width + (hasLogo && !i ? 112 : 0)));
        const size = Math.min(max, height / (lines.length * 1.02 + .2), width / widest * 100);
        if (size > best.size * 1.05) best = { size, lines };
    }

    const { size, lines } = best;
    ctx.font = fontOf(style, `${size}px`);
    const top = (height - size * 1.02 * lines.length) / 2;
    lines.forEach((line, i) => {
        const indent = hasLogo && !i ? size * 1.12 : 0;
        const x = (width - ctx.measureText(line).width - indent) / 2;
        const baseline = top + size * (1.02 * i + .87);
        ctx.fillStyle = style.color;
        ctx.fillText(line, x + indent, baseline);
        if (!indent) return;
        const box = size * .86;
        const y = baseline - size * .36 - box / 2;
        if (logo) {
            ctx.drawImage(logo, x, y, box, box);
        } else {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(box / 24, box / 24);
            ctx.fillStyle = color;
            ctx.fill(new Path2D(skill.icon.path));
            ctx.restore();
        }
    });
}

export default function HeroParticles({ nameRef, skill, svgs, intro }: {
    nameRef: RefObject<HTMLHeadingElement | null>;
    /** The search's best match, or null to show the name. */
    skill: BrowserSkill | null;
    svgs: Record<string, string>;
    /** Whether to play the assembly on first load. */
    intro: boolean;
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const skillFaceRef = useRef<HTMLCanvasElement>(null);
    const showRef = useRef<((skill: BrowserSkill | null) => void) | null>(null);
    const skillRef = useRef(skill);
    const introRef = useRef(intro);

    useEffect(() => {
        const canvas = canvasRef.current;
        const name = nameRef.current;
        const skillFace = skillFaceRef.current;
        const layer = canvas?.parentElement;
        if (!canvas || !layer || !name || !skillFace || prefersReducedMotion()) return;
        const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
        const program = gl && compile(gl);
        if (!gl || !program) return;

        const small = window.innerWidth < 640;
        const count = small ? 12000 : 30000;
        const seeds = new Float32Array(count * 2).map(() => Math.random());
        let from: Points = { xy: new Float32Array(count * 2), rgba: new Uint8Array(count * 4) };
        let to: Points | null = null;
        let width = 0;
        let height = 0;
        let start = 0;
        let duration = FORM_MS;
        let solid = 1;
        let face: HTMLElement = name;
        let frame = 0;
        let last = 0;
        let request = 0;
        let disposed = false;

        gl.useProgram(program);
        const uniform = (n: string) => gl.getUniformLocation(program, n);
        const u = {
            size: uniform('u_size'), dpr: uniform('u_dpr'), time: uniform('u_time'),
            point: uniform('u_point'), glow: uniform('u_glow'),
        };
        const attribute = (n: string, size: number, type: number, normalised: boolean) => {
            const buffer = gl.createBuffer();
            const location = gl.getAttribLocation(program, n);
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.enableVertexAttribArray(location);
            gl.vertexAttribPointer(location, size, type, normalised, 0, 0);
            return (data: Float32Array<ArrayBuffer> | Uint8Array<ArrayBuffer>) => {
                gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
                gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
            };
        };
        const upload = {
            from: attribute('a_from', 2, gl.FLOAT, false),
            to: attribute('a_to', 2, gl.FLOAT, false),
            fromColor: attribute('a_from_color', 4, gl.UNSIGNED_BYTE, true),
            toColor: attribute('a_to_color', 4, gl.UNSIGNED_BYTE, true),
            seed: attribute('a_seed', 2, gl.FLOAT, false),
        };
        upload.seed(seeds);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        const isDark = () => getComputedStyle(document.documentElement).colorScheme === 'dark';
        const progress = (now: number) => (duration ? Math.min(1, (now - start) / duration) : 1);

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = layer.clientWidth;
            height = layer.clientHeight;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(u.size, width, height);
            gl.uniform1f(u.dpr, dpr);
        };

        const draw = (now: number) => {
            frame = 0;
            const dt = Math.min(50, now - last);
            last = now;
            const t = to ? progress(now) : 1;

            // The crisp face takes over once the particles have landed on it.
            if (t >= 1) solid = Math.min(1, solid + dt / 260);

            face.style.setProperty('--solid', solid.toFixed(3));
            canvas.style.opacity = String(1 - solid);

            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            if (to) {
                gl.uniform1f(u.time, t);
                gl.uniform1f(u.point, small ? 1.3 : 1.6);
                gl.uniform1f(u.glow, isDark() ? .3 : 0);
                gl.drawArrays(gl.POINTS, 0, count);
            }

            if (t < 1 || solid < 1) wake();
            else canvas.style.display = 'none';
        };
        const wake = () => {
            if (frame || disposed) return;
            frame = requestAnimationFrame(now => {
                if (now - last > 200) last = now - 16;
                draw(now);
            });
        };

        /** Where every particle is right now, so a new shape can interrupt the last one. Mirrors the vertex shader. */
        const capture = (now: number): Points => {
            if (!to) return from;
            const time = progress(now);
            if (time >= 1) return to;
            const xy = new Float32Array(count * 2);
            const rgba = new Uint8Array(count * 4);
            for (let i = 0; i < count; i++) {
                const sx = seeds[i * 2];
                const sy = seeds[i * 2 + 1];
                const t = Math.max(0, Math.min(1, time * 1.45 - sx * .45));
                const e = t * t * t * (t * (t * 6 - 15) + 10);
                const lift = Math.sin(Math.PI * e);
                const dx = to.xy[i * 2] - from.xy[i * 2];
                const dy = to.xy[i * 2 + 1] - from.xy[i * 2 + 1];
                const x = from.xy[i * 2] + dx * e - dy * lift * (sy - .5) * .16;
                const y = from.xy[i * 2 + 1] + dy * e + dx * lift * (sy - .5) * .16;
                xy[i * 2] = x + Math.sin(y * .021 + sx * 6) * lift * 9;
                xy[i * 2 + 1] = y + Math.cos(x * .017 + sy * 6) * lift * 9;
                for (let c = 0; c < 4; c++) rgba[i * 4 + c] = from.rgba[i * 4 + c] + (to.rgba[i * 4 + c] - from.rgba[i * 4 + c]) * e;
            }
            return { xy, rgba };
        };

        const nameArea = () => {
            const c = layer.getBoundingClientRect();
            const n = name.getBoundingClientRect();
            const pad = 20;
            return { rect: new DOMRect(n.left - pad, n.top - pad, n.width + pad * 2, n.height + pad * 2), x: n.left - pad - c.left, y: n.top - pad - c.top };
        };

        const target = async (next: BrowserSkill | null): Promise<{ points: Points; reveal?: () => void } | null> => {
            const logo = next && !next.icon.path && next.icon.svg ? await loadSvg(svgs[next.icon.svg]) : null;
            const { rect, x, y } = nameArea();
            // Longer titles may use a little more room than the name does.
            const extra = next ? Math.max(0, Math.min(width - 48, 1180) - rect.width) / 2 : 0;
            const w = rect.width + extra * 2;
            const ctx = surface(w, rect.height, 1.5);
            if (!ctx) return null;
            const paint = (c: CanvasRenderingContext2D) => next
                ? paintSkill(c, next, logo, getComputedStyle(name), isDark() ? next.icon.dark : next.icon.light, w, rect.height)
                : paintName(c, name, rect);
            paint(ctx);
            const points = sample(ctx, 1.5, x - extra, y, count);
            if (!points) return null;
            if (!next) return { points };

            // Paint the crisp version up front, hidden until the particles land.
            const reveal = () => {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                skillFace.width = Math.ceil(w * dpr);
                skillFace.height = Math.ceil(rect.height * dpr);
                Object.assign(skillFace.style, { left: `${x - extra}px`, top: `${y}px`, width: `${w}px`, height: `${rect.height}px` });
                const crisp = skillFace.getContext('2d');
                crisp?.scale(dpr, dpr);
                if (crisp) paint(crisp);
            };
            return { points, reveal };
        };

        const form = async (next: BrowserSkill | null, { ms = FORM_MS, origin }: { ms?: number; origin?: Points } = {}) => {
            const id = ++request;
            const result = await target(next);
            if (disposed || id !== request || !result) return;
            const now = performance.now();
            from = origin ?? capture(now);
            to = result.points;
            start = now;
            duration = ms;
            solid = ms ? 0 : 1;
            for (const el of [name, skillFace]) {
                el.style.setProperty('--solid', '0');
            }
            result.reveal?.();
            face = next ? skillFace : name;
            face.style.setProperty('--solid', String(solid));
            canvas.style.display = '';
            upload.from(from.xy as Float32Array<ArrayBuffer>);
            upload.fromColor(from.rgba as Uint8Array<ArrayBuffer>);
            upload.to(to.xy as Float32Array<ArrayBuffer>);
            upload.toColor(to.rgba as Uint8Array<ArrayBuffer>);
            wake();
        };

        /** Every particle starts inside one of the skill icons, in that skill's colour. */
        const fromIcons = (): Points | null => {
            const c = layer.getBoundingClientRect();
            const probe = surface(1, 1, 1);
            const icons = [...canvas.closest('.browser')!.querySelectorAll<HTMLElement>('.hero-node-soft')]
                .filter(el => el.offsetParent)
                .map(el => {
                    const r = el.getBoundingClientRect();
                    if (!probe) return null;
                    probe.fillStyle = getComputedStyle(el).getPropertyValue('--c').trim();
                    probe.fillRect(0, 0, 1, 1);
                    return { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top, rgb: probe.getImageData(0, 0, 1, 1).data };
                })
                .filter(i => i !== null)
                .sort((a, b) => a.x - b.x);
            if (!icons.length) return null;
            const xy = new Float32Array(count * 2);
            const rgba = new Uint8Array(count * 4);
            for (let i = 0; i < count; i++) {
                const icon = icons[Math.min(icons.length - 1, Math.floor((i + Math.random() * count * .2) / (count * 1.2) * icons.length))];
                const angle = Math.random() * Math.PI * 2;
                const r = Math.sqrt(Math.random()) * 20;
                xy[i * 2] = icon.x + Math.cos(angle) * r;
                xy[i * 2 + 1] = icon.y + Math.sin(angle) * r;
                rgba.set(icon.rgb.subarray(0, 3), i * 4);
                // Fade in on the way, so they emerge from the icons rather than covering them.
                rgba[i * 4 + 3] = 0;
            }
            return { xy, rgba };
        };

        const settle = () => {
            resize();
            void form(skillRef.current, { ms: 0 });
        };

        const lost = (e: Event) => {
            e.preventDefault();
            disposed = true;
            cancelAnimationFrame(frame);
            skillFace.style.setProperty('--solid', '0');
            name.style.setProperty('--solid', '1');
        };

        let resizeTimer: number | undefined;
        let lastWidth = window.innerWidth;
        const onResize = () => {
            // Phones fire this when the address bar or keyboard slides; the hero doesn't change size then.
            if (small && window.innerWidth === lastWidth) return;
            lastWidth = window.innerWidth;
            clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(settle, 120);
        };
        const themes = new MutationObserver(settle);
        const scheme = window.matchMedia('(prefers-color-scheme: light)');

        void document.fonts.ready.then(async () => {
            if (disposed) return;
            resize();
            name.dataset.live = '';
            const play = !introduced && introRef.current && !skillRef.current && window.scrollY < 40;
            introduced = true;
            const origin = play ? fromIcons() : null;
            if (origin) await form(null, { ms: INTRO_MS, origin });
            else settle();
            if (disposed) return;
            showRef.current = next => void form(next);
            window.addEventListener('resize', onResize);
            canvas.addEventListener('webglcontextlost', lost);
            themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
            scheme.addEventListener('change', settle);
        });

        return () => {
            disposed = true;
            showRef.current = null;
            cancelAnimationFrame(frame);
            clearTimeout(resizeTimer);
            window.removeEventListener('resize', onResize);
            canvas.removeEventListener('webglcontextlost', lost);
            themes.disconnect();
            scheme.removeEventListener('change', settle);
            name.style.removeProperty('--solid');
        };
    }, [nameRef, svgs]);

    // A short pause so fast typing goes straight to where it's heading.
    useEffect(() => {
        if (skillRef.current === skill) return;
        skillRef.current = skill;
        const timer = window.setTimeout(() => showRef.current?.(skill), 140);
        return () => clearTimeout(timer);
    }, [skill]);

    return (
        <div aria-hidden="true" className="hero-canvas">
            <canvas ref={canvasRef} className="absolute inset-0 size-full" />
            <canvas ref={skillFaceRef} className="hero-skill-face" />
        </div>
    );
}
