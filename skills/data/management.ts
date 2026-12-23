import { SkillCategory } from "../skill-categories";
import { SkillProficiency } from "../skill-proficiency";
import type { Skill } from "../types";

const management = [
    {
        key: 'agile',
        title: 'Agile',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: 'I have worked in Agile environments for many years. I have led sprint planning, retrospectives and daily stand-ups in Scrum and Kanban teams, and changed the process to suit the team.',
        link: 'https://agilemanifesto.org/',
        relatedSkillKeys: ['jira', 'scoping', 'roadmapping', 'team-management'],
    },
    {
        key: 'jira',
        title: 'Jira',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: "I have solid knowledge of Atlassian's Jira for managing projects, development tasks and sprints.",
        link: 'https://www.atlassian.com/software/jira',
        relatedSkillKeys: ['agile', 'linear'],
    },
    {
        key: 'linear',
        title: 'Linear',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I have used Linear as a project management tool for personal projects.',
        link: 'https://linear.app/',
        relatedSkillKeys: ['agile', 'jira'],
    },
    {
        key: 'scoping',
        title: 'Scoping & Estimation',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: 'I break vague requirements down into pieces of work that can be delivered, estimate them, and look for technical risks early. I have scoped everything from small features to platform migrations lasting several quarters.',
        relatedSkillKeys: ['agile', 'roadmapping', 'team-management'],
    },
    {
        key: 'roadmapping',
        title: 'Roadmapping',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I build and maintain technical roadmaps that line engineering work up with business goals. I talk through trade-offs with stakeholders and adjust the plan as requirements change.',
        relatedSkillKeys: ['agile', 'scoping', 'team-management'],
    },
    {
        key: 'team-management',
        title: 'Team Management',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I lead small engineering teams as a technical lead: running sprints and 1:1s, sharing out work by strengths and interests, and taking part in hiring. I give people clear ownership and trust them to get on with it.',
        relatedSkillKeys: ['agile', 'mentoring', 'scoping'],
    },
    {
        key: 'bug-triage',
        title: 'Bug Triage',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I have experience in triaging bugs and managing bug backlogs.',
        relatedSkillKeys: ['agile'],
    },
    {
        key: 'documentation',
        title: 'Documentation',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I have experience in creating and maintaining technical documentation.',
        subSkills: [
            { name: 'Fumadocs', url: 'https://fumadocs.dev/' },
            { name: 'Mermaid', url: 'https://mermaid.js.org/' }
        ]
    },
    {
        key: 'figma',
        title: 'Figma',
        categories: [SkillCategory.Management, SkillCategory.Frontend],
        proficiency: SkillProficiency.Proficient,
        subSkills: [
            { name: 'Figma Plugin API', url: 'https://www.figma.com/plugin-docs/' },
        ],
        description: 'I implement designs from Figma and build design systems in code. I am also developing a Figma plugin, and use Figma MCP servers so AI tools can work from the designs.',
        link: 'https://www.figma.com/'
    },
    {
        key: 'security-audits',
        title: 'Security Audits & Compliance',
        categories: [SkillCategory.Security, SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I have taken part in security audits, gathered evidence for SOC 2, ISO and NIST, and fixed the problems found by penetration tests, dependency audits and static analysis.',
        relatedSkillKeys: ['owasp', 'security-best-practices', 'accessibility-audits', 'sast', 'qualys'],
        subSkills: [
            { name: 'ISO 27001', url: 'https://www.iso.org/standard/27001' },
            { name: 'SOC 2', url: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2' },
            { name: 'SBOM Reporting' },
            { name: 'Dependency Audits' },
            { name: 'Penetration Test Remediation' },
            { name: 'TX-RAMP', url: 'https://dir.texas.gov/txramp' },
        ]
    },
    {
        key: 'mentoring',
        title: 'Mentoring & Code Review',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: 'I mentor junior and mid-level engineers through regular 1:1s, pairing and thorough code reviews. I use reviews to help people learn.',
        relatedSkillKeys: ['team-management', 'agile', 'documentation'],
    },
    {
        key: 'technical-evaluation',
        title: 'Technical Evaluation & Build-vs-Buy',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I compare vendors and approaches in documented evaluations, weighing up cost, lock-in and fit. I then put the chosen one behind an adapter so it can be replaced later.',
        relatedSkillKeys: ['architecture-decision-records', 'scoping', 'roadmapping'],
    },
    {
        key: 'hiring',
        title: 'Interviewing & Hiring',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I take part in hiring engineers, including designing practical interviews, assessing candidates and helping new starters settle in.',
        relatedSkillKeys: ['team-management', 'mentoring'],
    },
    {
        key: 'technical-leadership',
        title: 'Technical Leadership',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: 'As a lead engineer I set technical direction and standards, make sure decisions are recorded, and take responsibility for the platform from architecture through to production.',
        relatedSkillKeys: ['architecture-decision-records', 'mentoring', 'team-management', 'technical-evaluation'],
    },
    {
        key: 'stakeholder-communication',
        title: 'Stakeholder Communication',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I explain technical trade-offs to product owners and non-technical colleagues in plain language. I ask them the product questions and leave process and engineering decisions with the engineers.',
        relatedSkillKeys: ['technical-leadership', 'roadmapping', 'documentation'],
    },
    {
        key: 'cross-team-collaboration',
        title: 'Cross-Team Collaboration',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I work with other teams using versioned contracts and one decision owner for each shared concern, such as the client/backend boundary between a platform team and a game team.',
        relatedSkillKeys: ['api-contracts', 'stakeholder-communication', 'documentation'],
    },
    {
        key: 'requirements-discovery',
        title: 'Requirements & Discovery',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I turn product goals into numbered functional requirements with acceptance criteria, and track them through issues, pull requests and QA.',
        relatedSkillKeys: ['scoping', 'roadmapping', 'agile', 'stakeholder-communication'],
    },
    {
        key: 'developer-experience',
        title: 'Developer Experience',
        categories: [SkillCategory.Management, SkillCategory.DevOps],
        proficiency: SkillProficiency.Expert,
        description: 'I build tooling that helps a team work quickly and safely. That includes a local stack that starts with one command, separate databases and ports for each worktree, reproducible cloud dev environments, and guardrails that make problems obvious.',
        relatedSkillKeys: ['docker', 'turborepo', 'cicd', 'ai-native-engineering'],
    },
    {
        key: 'engineering-process',
        title: 'Engineering Process Design',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: 'I design lightweight delivery processes where work is tracked from issue to pull request. Every UI change needs evidence that it works, QA passes follow a set structure, and features that are only useful as a whole are built on an epic branch and merged as one PR.',
        relatedSkillKeys: ['agile', 'cicd', 'github-actions', 'release-management'],
    },
    {
        key: 'regulatory-compliance',
        title: 'Regulatory Compliance',
        categories: [SkillCategory.Management, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: 'I work through regulatory requirements with lawyers and turn them into engineering decisions. This has included GDPR, age-appropriate design and the UK Online Safety Act. I also keep a register of the decisions that need legal review.',
        relatedSkillKeys: ['data-privacy', 'security-audits', 'architecture-decision-records'],
        subSkills: [
            { name: 'UK Online Safety Act', url: 'https://www.gov.uk/government/collections/online-safety-act' },
            { name: 'GDPR', url: 'https://eur-lex.europa.eu/EN/legal-content/summary/general-data-protection-regulation-gdpr.html' },
            { name: "ICO Children's Code", url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/' },
        ]
    },
    {
        key: 'customer-engagement',
        title: 'Customer Demos & Support',
        categories: [SkillCategory.Management],
        proficiency: SkillProficiency.Proficient,
        description: 'I started out in technical support, and have run product demos and webinars, gathered requirements on site with clients, and worked through integrations with their IT teams.',
        relatedSkillKeys: ['stakeholder-communication', 'requirements-discovery', 'third-party-integrations'],
    }
] as readonly Skill[];

export default management;