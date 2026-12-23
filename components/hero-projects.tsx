'use client';

import { ArrowUpRightIcon } from 'lucide-react';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { FieldSource } from '@/components/hero-field';
import NewTab from '@/components/new-tab';
import { cn } from '@/lib/cn';
import { projects, type Project } from '@/skills/projects';

/** Side projects under the search bar. Pointing at one lights up the skills it uses in the backdrop. */
export default function HeroProjects({ onSource }: { onSource: (source: FieldSource | null) => void }) {
    const light = (project: Project, el: HTMLElement) => {
        const field = document.querySelector('.hero-field')?.getBoundingClientRect();
        if (!field) return;
        const r = el.getBoundingClientRect();
        onSource({
            keys: project.skillKeys,
            color: project.color,
            x: (r.left + r.width / 2 - field.left) / field.width * 100,
            y: (r.top - field.top) / field.height * 100,
        });
    };
    const clear = () => onSource(null);

    return (
        <section aria-labelledby="projects-heading" className="hero-projects">
            <h2 id="projects-heading" className="eyebrow m-0 text-[11px]!">Side projects</h2>
            <ul role="list" className="flex justify-center gap-1 sm:gap-2">
                {projects.map(p => (
                    <li key={p.name}>
                        <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={e => light(p, e.currentTarget)}
                            onMouseLeave={clear}
                            onFocus={e => light(p, e.currentTarget)}
                            onBlur={clear}
                            className="hero-project"
                            style={{ '--pc': p.color } as CSSProperties}
                        >
                            {/* Decorative: the project's name is right beside it. */}
                            <Image src={p.logo} alt="" width={30} height={30} loading="eager" className={cn('hero-project-logo', p.logoDark && 'show-light')} />
                            {p.logoDark && <Image src={p.logoDark} alt="" width={30} height={30} loading="eager" className="hero-project-logo show-dark" />}
                            <span>{p.name}<NewTab /></span>
                            <ArrowUpRightIcon size={14} className="hero-project-arrow" aria-hidden="true" />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
