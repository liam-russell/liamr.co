'use client';

import { useEffect } from 'react';

/** Set on the element itself: custom properties on the root would restyle the whole page on every move. */
export function moveSpotlight(x: number, y: number) {
    const el = document.querySelector<HTMLElement>('.bg-spotlight');
    el?.style.setProperty('--px', `${x}px`);
    el?.style.setProperty('--py', `${y}px`);
}

/** Moves the dot-grid spotlight with the pointer. While a skill is focused, the browser pins it to that chip instead. */
function PointerSpotlight() {
    useEffect(() => {
        const root = document.documentElement;
        let frame = 0;
        let x = 0;
        let y = 0;

        const onMove = (e: PointerEvent) => {
            if (root.dataset.spot === 'pinned') return;
            x = e.clientX;
            y = e.clientY;
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                moveSpotlight(x, y);
            });
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        return () => {
            window.removeEventListener('pointermove', onMove);
            cancelAnimationFrame(frame);
        };
    }, []);

    return null;
}

export default function Backdrop() {
    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div className="bg-glow absolute inset-0" />
            <div className="bg-dots absolute inset-0" />
            <div className="bg-spotlight" />
            <PointerSpotlight />
        </div>
    );
}
