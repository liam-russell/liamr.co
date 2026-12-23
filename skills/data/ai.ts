import { SkillCategory } from "../skill-categories";
import { SkillProficiency } from "../skill-proficiency";
import type { Skill } from "../types";

const ai = [
    {
        key: 'ai-assisted-development',
        title: 'AI-Assisted Development',
        categories: [SkillCategory.AI],
        proficiency: SkillProficiency.Expert,
        description: 'I use AI coding tools every day, from autocomplete through to agents that plan, edit and test changes across a whole codebase. They let me modernise a 25-year-old codebase much faster than I could have by hand.',
        relatedSkillKeys: ['llm-integration', 'prompt-engineering', 'mcp'],
        subSkills: [
            { name: 'GitHub Copilot', url: 'https://github.com/features/copilot' },
            { name: 'Google Antigravity', url: 'https://antigravity.google/' },
            { name: 'Amazon Kiro', url: 'https://kiro.dev/' },
            { name: 'Cursor', url: 'https://cursor.com/' },
            { name: 'OpenAI Codex', url: 'https://openai.com/codex/' }
        ]
    },
    {
        key: 'claude-code',
        title: 'Claude Code',
        categories: [SkillCategory.AI],
        proficiency: SkillProficiency.Expert,
        description: 'Claude Code is my main development tool. I set the architecture and specifications, and write the skills, hooks and repo instructions that agents work from. I run several at once, each in its own cloud environment.',
        link: 'https://code.claude.com/docs/en/overview',
        relatedSkillKeys: ['ai-assisted-development', 'ai-agents', 'mcp', 'ai-code-review', 'architecture-decision-records'],
        subSkills: [
            { name: 'Agent Skills', url: 'https://code.claude.com/docs/en/skills' },
            { name: 'Hooks', url: 'https://code.claude.com/docs/en/hooks' },
            { name: 'Subagents', url: 'https://code.claude.com/docs/en/sub-agents' },
        ]
    },
    {
        key: 'mcp',
        title: 'Model Context Protocol (MCP)',
        categories: [SkillCategory.AI],
        proficiency: SkillProficiency.Proficient,
        description: 'I use MCP servers to connect AI agents to browsers, databases, design tools and custom APIs.',
        link: 'https://modelcontextprotocol.io/',
        relatedSkillKeys: ['ai-agents', 'ai-assisted-development'],
        subSkills: [
            { name: 'Playwright MCP', url: 'https://github.com/microsoft/playwright-mcp' },
            { name: 'Figma MCP', url: 'https://developers.figma.com/docs/figma-mcp-server/' },
            { name: 'PostgreSQL MCP' },
        ]
    },
    {
        key: 'ai-agents',
        title: 'AI Agent Orchestration',
        categories: [SkillCategory.AI, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I design and build agent systems that call tools and hand work to subagents. My experience includes multi-step pipelines for code generation, web browsing and data retrieval.',
        relatedSkillKeys: ['llm-integration', 'mcp', 'prompt-engineering', 'ai-assisted-development'],
        subSkills: [
            { name: 'Microsoft Agent Framework', url: 'https://learn.microsoft.com/en-us/agent-framework/overview/' },
            { name: 'Tool Use / Function Calling' },
            { name: 'Subagent Patterns' },
        ]
    },
    {
        key: 'prompt-engineering',
        title: 'Prompt Engineering',
        categories: [SkillCategory.AI],
        proficiency: SkillProficiency.Proficient,
        description: 'I write system prompts, few-shot examples and output schemas for LLM features. I use techniques such as chain-of-thought, tool use and retrieval-augmented generation to make the results more reliable.',
        relatedSkillKeys: ['llm-integration', 'ai-agents', 'ai-assisted-development'],
        subSkills: [
            { name: 'System Prompts' },
            { name: 'Chain-of-Thought', url: 'https://arxiv.org/abs/2201.11903' },
            { name: 'Structured Outputs' },
            { name: 'RAG' },
        ]
    },
    {
        key: 'vercel-ai-sdk',
        title: 'Vercel AI SDK',
        categories: [SkillCategory.AI, SkillCategory.Frontend, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I use the Vercel AI SDK in Next.js applications for streaming chat and structured output, without tying the code to one model provider.',
        link: 'https://ai-sdk.dev/',
        relatedSkillKeys: ['gemini-api', 'nextjs', 'react', 'prompt-engineering'],
        subSkills: [
            { name: 'AI SDK React', url: 'https://ai-sdk.dev/docs/reference/ai-sdk-ui' },
            { name: 'AI SDK Google Provider', url: 'https://ai-sdk.dev/providers/ai-sdk-providers/google' },
        ]
    },
    {
        key: 'gemini-api',
        title: 'Gemini API',
        categories: [SkillCategory.AI, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: "I have used Google's Gemini API to build LLM features, using its multimodal input, long context window and structured output.",
        link: 'https://ai.google.dev/',
        relatedSkillKeys: ['llm-integration', 'prompt-engineering', 'litellm'],
        subSkills: [
            { name: 'Gemini Pro', url: 'https://ai.google.dev/gemini-api/docs' },
            { name: 'Google AI Studio', url: 'https://aistudio.google.com/' },
        ]
    },
    {
        key: 'ai-native-engineering',
        title: 'AI-Native Engineering Leadership',
        categories: [SkillCategory.AI, SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: "I set up how teams build software with AI agents: detailed specifications, architecture decision records, automated tests the agents can run themselves, and AI code review on pull requests. I have led a small team that built an entire platform this way, with the direction and architecture decided by people.",
        relatedSkillKeys: ['claude-code', 'ai-assisted-development', 'ai-agents', 'mcp', 'engineering-process']
    },
    {
        key: 'ai-code-review',
        title: 'AI Code Review',
        categories: [SkillCategory.AI, SkillCategory.DevOps],
        proficiency: SkillProficiency.Proficient,
        description: 'I built an automated review pipeline that runs an AI agent on every pull request, comments on specific changes and answers follow-up questions in the thread. It has caught race conditions, logic errors and long-standing bugs.',
        relatedSkillKeys: ['ai-assisted-development', 'ai-agents', 'cicd', 'azure', 'mentoring'],
        subSkills: [
            { name: 'Kiro CLI', url: 'https://kiro.dev/cli/' },
            { name: 'Azure Pipelines', url: 'https://azure.microsoft.com/en-au/products/devops/pipelines' },
        ]
    },
    {
        key: 'llm-evaluation',
        title: 'LLM Evaluation',
        categories: [SkillCategory.AI, SkillCategory.QA],
        proficiency: SkillProficiency.Proficient,
        description: 'I compare models and prompts using repeatable test cases, automated checks on the rendered result, and a separate model that judges the output blind. I also track what each run costs.',
        relatedSkillKeys: ['llm-integration', 'prompt-engineering', 'ai-agents'],
        subSkills: [
            { name: 'LLM-as-a-Judge', url: 'https://arxiv.org/abs/2306.05685' },
            { name: 'OpenRouter', url: 'https://openrouter.ai/' },
        ]
    }
] as readonly Skill[];

export default ai;
