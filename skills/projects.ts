export interface Project {
    name: string;
    href: string;
    host: string;
    /** Logo files in public/projects, copied unchanged from each project's own repository. */
    logo: string;
    /** Version of the logo for dark backgrounds, when the project has one. */
    logoDark?: string;
    /** Skill keys used by the project; hovering the project card lights these chips. */
    skillKeys: readonly string[];
}

export const projects: readonly Project[] = [
    {
        name: 'snapbook.ing',
        href: 'https://snapbook.ing',
        host: 'snapbook.ing',
        logo: '/projects/snap-booking.svg',
        logoDark: '/projects/snap-booking-dark.svg',
        skillKeys: [
            'typescript', 'react', 'nextjs', 'cloudflare', 'infrastructure-as-code', 'turborepo',
            'better-auth', 'authentication', 'postgresql', 'kysely', 'stripe',
            'multi-tenancy', 'i18n', 'pdf-generation', 'geospatial', 'transactional-email',
            'llm-integration', 'design-systems', 'tailwindcss', 'playwright', 'vitest',
        ],
    },
    {
        name: 'SproutGit',
        href: 'https://sproutgit.dev/',
        host: 'sproutgit.dev',
        logo: '/projects/sproutgit.svg',
        skillKeys: ['typescript', 'vc', 'ai-assisted-development', 'ai-agents', 'playwright', 'vitest', 'github-actions'],
    },
    {
        name: 'Shutter Share',
        href: 'https://shuttershare.com.au',
        host: 'shuttershare.com.au',
        logo: '/projects/shutter-share.svg',
        skillKeys: ['astro', 'html', 'css', 'responsive-design', 'performance-optimisation'],
    },
];
