import { SkillCategory } from "../skill-categories";
import { SkillProficiency } from "../skill-proficiency";
import { Skill } from "../types";

const concepts = [
    {
        key: 'oop',
        title: 'Object Oriented Programming',
        categories: [SkillCategory.Concepts],
        description: 'I use object-oriented design daily in C# and TypeScript. I follow the SOLID principles and favour composition.',
        relatedSkillKeys: ['csharp', 'javascript'],
        proficiency: SkillProficiency.Expert,
        subSkills: [
            { name: 'Encapsulation' },
            { name: 'Inheritance' },
            { name: 'Polymorphism' },
            { name: 'Abstraction' },
        ]
    },
    {
        key: 'dependency-injection',
        title: 'Dependency Injection',
        categories: [SkillCategory.Concepts],
        description: 'I have used dependency injection in several projects to make code easier to test and maintain.',
        relatedSkillKeys: ['csharp'],
        proficiency: SkillProficiency.Proficient,
        subSkills: [
            { name: 'Unity Container', url: 'https://github.com/unitycontainer' },
            { name: 'Autofac', url: 'https://autofac.org/' },
            { name: '.NET Core DI', url: 'https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection' },
        ]
    },
    {
        key: 'rest',
        title: 'RESTful APIs',
        categories: [SkillCategory.Concepts],
        description: "I have designed and implemented multiple RESTful APIs.",
        relatedSkillKeys: ['webapi'],
        proficiency: SkillProficiency.Expert,
        subSkills: [
            { name: 'Swagger', url: 'https://swagger.io/' },
            { name: 'OpenAPI', url: 'https://www.openapis.org/' },
            { name: 'Postman', url: 'https://www.postman.com/' },
        ]
    },
    {
        key: 'http',
        title: 'HTTP Protocol',
        categories: [SkillCategory.Concepts],
        proficiency: SkillProficiency.Expert,
        description: 'I know the HTTP protocol well, including methods, status codes, caching headers, content negotiation, and what changed in HTTP/2 and HTTP/3. That helps me design efficient APIs and debug network problems.',
        link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
        relatedSkillKeys: ['rest', 'https', 'cors'],
    },
    {
        key: 'crypto',
        title: 'Cryptography',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        description: "I have a strong understanding of cryptographic principles and current best practices.",
        relatedSkillKeys: ['owasp'],
        proficiency: SkillProficiency.Proficient,
        subSkills: [
            { name: 'AWS KMS Signing', url: 'https://aws.amazon.com/kms/' },
            { name: 'TPM 2.0', url: 'https://trustedcomputinggroup.org/resource/tpm-library-specification/' },
            { name: 'JOSE (jose)', url: 'https://github.com/panva/jose' }
        ],
    },
    {
        key: 'websockets',
        title: 'Websockets',
        categories: [SkillCategory.Concepts],
        description: "I have used Websockets to build real-time applications. I have developed from-scratch implementations and used libraries such as SignalR and cloud tools such as AWS API Gateway.",
        relatedSkillKeys: ['aws', 'csharp', 'javascript'],
        proficiency: SkillProficiency.Proficient,
        subSkills: [
            { name: 'SignalR', url: 'https://dotnet.microsoft.com/apps/aspnet/signalr' },
            { name: 'AWS API Gateway', url: 'https://aws.amazon.com/api-gateway/' },
        ]
    },
    {
        key: 'https',
        title: 'HTTPS',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: "I have a strong understanding of HTTPS best practices.",
        relatedSkillKeys: ['owasp', 'crypto'],
        subSkills: [
            { name: 'SSL/TLS' },
            { name: 'Certificate Authorities' },
            { name: 'HSTS' }
        ]
    },
    {
        key: 'cors',
        title: 'CORS (Cross-Origin Resource Sharing)',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: "I can configure CORS policies to secure web applications and investigate misconfigurations.",
        relatedSkillKeys: ['owasp'],
    },
    {
        key: 'security-best-practices',
        title: 'Security Best Practices',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: 'I know the security best practices for web applications and think about security throughout development.',
        relatedSkillKeys: ['owasp', 'crypto', 'https', 'cors'],
        subSkills: [
            { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
            { name: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/' },
            { name: 'OWASP Application Security Verification Standard', url: 'https://owasp.org/www-project-application-security-verification-standard/' },
            { name: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
            { name: 'Australian Cyber Security Centre Essential Eight', url: 'https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/essential-eight/essential-eight-explained' },
        ]
    },
    {
        key: 'validation',
        title: 'Validation',
        categories: [SkillCategory.Concepts],
        proficiency: SkillProficiency.Proficient,
        description: "I have implemented validation logic in multiple applications. I am familiar with popular validation libraries and frameworks.",
        subSkills: [
            { name: 'FluentValidation', url: 'https://fluentvalidation.net/' },
            { name: 'Data Annotations', url: 'https://learn.microsoft.com/en-us/dotnet/api/system.componentmodel.dataannotations' },
            { name: 'Zod', url: 'https://zod.dev/' }
        ],
        relatedSkillKeys: ['zod'],
    },
    {
        key: 'zod',
        title: 'Zod',
        categories: [SkillCategory.Concepts, SkillCategory.Frameworks],
        proficiency: SkillProficiency.Expert,
        description: 'I use Zod extensively in TypeScript applications to validate API input and forms at runtime, and to infer types from the same schemas.',
        link: 'https://zod.dev/',
        relatedSkillKeys: ['typescript', 'validation', 'trpc', 'ts-rest', 'nextjs'],
    },
    {
        key: 'openid-connect',
        title: 'OpenID Connect',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Expert,
        description: "I have used OpenID Connect for authentication extensively. I have worked with both OpenID servers and clients and all auth flows.",
        relatedSkillKeys: ['oauth'],
        link: 'https://openid.net/developers/how-connect-works/',
        subSkills: [
            { name: 'IdentityServer', url: 'https://duendesoftware.com/products/identityserver' },
            { name: 'Auth0', url: 'https://auth0.com/' },
            { name: 'Okta', url: 'https://www.okta.com/' },
            { name: 'openid-client', url: 'https://www.npmjs.com/package/openid-client' },
            { name: 'JumpCloud', url: 'https://jumpcloud.com/' },
            { name: 'Zitadel', url: 'https://zitadel.com/' }
        ]
    },
    {
        key: 'oauth',
        title: 'OAuth 2',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Expert,
        description: "I have used OAuth 2 for authentication and authorisation in multiple projects and have maintained an OAuth2 server platform.",
        relatedSkillKeys: ['openid-connect', 'saml'],
        subSkills: [
            { name: 'PKCE', url: 'https://datatracker.ietf.org/doc/html/rfc7636' },
            { name: 'DotNetOpenAuth', url: 'https://github.com/DotNetOpenAuth/DotNetOpenAuth' }
        ]
    },
    {
        key: 'saml',
        title: 'SAML 2.0',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Expert,
        description: 'I have a lot of experience with SAML 2.0 on the Service Provider side, integrating with dozens of university identity providers. That includes parsing assertions, exchanging metadata, mapping attributes and debugging signature problems across different IdP implementations.',
        relatedSkillKeys: ['openid-connect', 'oauth', 'authentication', 'security-best-practices'],
        subSkills: [
            { name: 'SAML Service Provider' },
            { name: 'SAML Identity Provider' },
            { name: 'SAML Metadata' },
        ]
    },
    {
        key: 'openapi',
        title: 'OpenAPI',
        categories: [SkillCategory.Concepts],
        proficiency: SkillProficiency.Expert,
        description: 'I have used OpenAPI 2 and 3 to design and document APIs, with tools such as Swagger UI and ReDoc. I have also generated client libraries from the specs.',
        relatedSkillKeys: ['rest', 'asyncapi'],
        link: 'https://www.openapis.org/',
        subSkills: [
            { name: 'Swagger UI', url: 'https://swagger.io/tools/swagger-ui/' },
            { name: 'ReDoc', url: 'https://github.com/Redocly/redoc' },
            { name: 'NSwag', url: 'https://github.com/RicoSuter/NSwag' },
            { name: 'Scalar', url: 'https://scalar.com/' },
            { name: 'openapi-typescript', url: 'https://openapi-ts.dev/' }
        ]
    },
    {
        key: 'asyncapi',
        title: 'AsyncAPI',
        categories: [SkillCategory.Concepts],
        proficiency: SkillProficiency.Learning,
        description: "I have started to use AsyncAPI to document and design asynchronous APIs.",
        relatedSkillKeys: ['openapi', 'websockets'],
        link: 'https://www.asyncapi.com/'
    },
    {
        key: 'horizontal-scaling',
        title: 'Horizontal Scaling',
        categories: [SkillCategory.Concepts, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: "I have designed and implemented horizontally scalable architectures using load balancers, container orchestration, and auto-scaling groups on AWS.",
        relatedSkillKeys: ['aws', 'serverless', 'docker', 'load-balancing'],
    },
    {
        key: 'event-driven-architecture',
        title: 'Event-Driven Architecture',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        description: "I have designed and built event-driven systems using message buses, queues, and pub/sub patterns. I have extensive experience with Rebus on .NET and AWS SNS/SQS.",
        relatedSkillKeys: ['aws', 'csharp', 'websockets', 'dotnet'],
        subSkills: [
            { name: 'Rebus', url: 'https://github.com/rebus-org/Rebus' },
            { name: 'AWS SNS', url: 'https://aws.amazon.com/sns/' },
            { name: 'AWS SQS', url: 'https://aws.amazon.com/sqs/' },
            { name: 'MassTransit', url: 'https://masstransit.io/' },
            { name: 'RabbitMQ', url: 'https://www.rabbitmq.com/' }
        ]
    },
    {
        key: 'load-balancing',
        title: 'Load Balancing',
        categories: [SkillCategory.Concepts, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: "I have configured and managed load balancers for high-availability web applications, including AWS ALB/NLB and reverse proxy setups.",
        relatedSkillKeys: ['aws', 'horizontal-scaling', 'docker'],
        subSkills: [
            { name: 'AWS ALB', url: 'https://aws.amazon.com/elasticloadbalancing/application-load-balancer/' },
            { name: 'AWS NLB', url: 'https://aws.amazon.com/elasticloadbalancing/network-load-balancer/' },
            { name: 'Nginx', url: 'https://nginx.org/' },
        ]
    },
    {
        key: 'llm-integration',
        title: 'LLM Integration',
        categories: [SkillCategory.Concepts, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: 'I have added large language models to production applications, using OpenAI, AWS Bedrock and custom prompt pipelines.',
        relatedSkillKeys: ['aws', 'javascript', 'csharp'],
        subSkills: [
            { name: 'OpenAI SDK (via LiteLLM)', url: 'https://platform.openai.com/' },
            { name: 'AWS Bedrock', url: 'https://aws.amazon.com/bedrock/' },
            { name: 'Anthropic Claude', url: 'https://www.anthropic.com/' },
            { name: 'Prompt Engineering' },
            { name: 'OpenAI Responses API', url: 'https://platform.openai.com/docs/api-reference/responses' },
            { name: 'OpenRouter', url: 'https://openrouter.ai/' }
        ]
    },
    {
        key: 'clean-architecture',
        title: 'Clean Architecture',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        subSkills: [
            { name: 'Hexagonal Architecture (Ports & Adapters)', url: 'https://alistair.cockburn.us/hexagonal-architecture/' },
        ],
        description: "I separate infrastructure from business logic, with clear boundaries between the domain, application and infrastructure layers. The core logic doesn't depend on a framework, so it can be tested on its own.",
        link: 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html',
        relatedSkillKeys: ['oop', 'dependency-injection', 'modular-monolith', 'domain-driven-design'],
    },
    {
        key: 'modular-monolith',
        title: 'Modular Monolith Architecture',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        description: 'I usually start with a modular monolith: separate modules with clear interfaces and dependency rules, deployed as one unit. It is much simpler to run than microservices, and modules can be split out later if they need to be.',
        relatedSkillKeys: ['oop', 'dependency-injection', 'event-driven-architecture', 'dotnet', 'horizontal-scaling', 'microservices'],
    },
    {
        key: 'caching',
        title: 'Caching Strategies',
        categories: [SkillCategory.Concepts, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: 'I have used application-level, distributed and edge caching to reduce latency and database load, with Redis, ElastiCache and CDN cache headers.',
        relatedSkillKeys: ['aws', 'performance-optimisation', 'horizontal-scaling'],
        subSkills: [
            { name: 'Redis', url: 'https://redis.io/' },
            { name: 'AWS ElastiCache', url: 'https://aws.amazon.com/elasticache/' },
            { name: 'CDN Caching' },
            { name: 'HTTP Cache Headers', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control' },
        ]
    },
    {
        key: 'monitoring',
        title: 'Monitoring & Observability',
        categories: [SkillCategory.Concepts, SkillCategory.DevOps, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: 'I have set up monitoring, alerting, structured logging and distributed tracing for production systems, using CloudWatch and X-Ray.',
        relatedSkillKeys: ['aws', 'cicd', 'docker'],
        subSkills: [
            { name: 'Sentry', url: 'https://sentry.io/' },
            { name: 'AWS CloudWatch', url: 'https://aws.amazon.com/cloudwatch/' },
            { name: 'AWS X-Ray', url: 'https://aws.amazon.com/xray/' },
            { name: 'Structured Logging' },
            { name: 'Datadog', url: 'https://www.datadoghq.com/' },
        ]
    },
    {
        key: 'database-design',
        title: 'Database Design',
        categories: [SkillCategory.Concepts, SkillCategory.Databases],
        proficiency: SkillProficiency.Expert,
        description: 'I design relational and NoSQL schemas, covering normalisation, indexing, query performance and data integrity. I have modelled complex domains in several production systems.',
        relatedSkillKeys: ['sql', 'entityframework', 'drizzle', 'aws'],
        subSkills: [
            { name: 'Normalisation' },
            { name: 'Indexing' },
            { name: 'DynamoDB Modelling', url: 'https://www.alexdebrie.com/posts/dynamodb-single-table/' },
        ]
    },
    {
        key: 'performance-optimisation',
        title: 'Performance Optimisation',
        categories: [SkillCategory.Concepts, SkillCategory.Frontend],
        proficiency: SkillProficiency.Expert,
        description: 'I profile and speed up both front ends and back ends. That covers Core Web Vitals, bundle size, database query tuning and N+1 queries.',
        relatedSkillKeys: ['react', 'nextjs', 'caching', 'database-design'],
        subSkills: [
            { name: 'Core Web Vitals', url: 'https://web.dev/vitals/' },
            { name: 'Lighthouse', url: 'https://developer.chrome.com/docs/lighthouse/' },
            { name: 'Bundle Analysis' },
            { name: 'Code Splitting' },
            { name: 'MiniProfiler', url: 'https://miniprofiler.com/' },
            { name: 'Flame Graphs', url: 'https://www.brendangregg.com/flamegraphs.html' }
        ]
    },
    {
        key: 'api-design',
        title: 'API Design',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        description: 'I design consistent, well-documented APIs with clear rules for versioning, pagination, errors and rate limiting. I prefer to design the contract first, using OpenAPI.',
        relatedSkillKeys: ['rest', 'openapi', 'asyncapi', 'websockets', 'webapi'],
        subSkills: [
            { name: 'Versioning' },
            { name: 'Pagination' },
            { name: 'Error Contracts (RFC 7807)', url: 'https://www.rfc-editor.org/rfc/rfc7807' },
        ]
    },
    {
        key: 'microservices',
        title: 'Microservices Architecture',
        categories: [SkillCategory.Concepts, SkillCategory.Backend, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: 'I have designed and run microservices in production. They help when parts of a system need to scale or deploy separately, so I split out a service when there is a clear domain boundary and an operational need for it.',
        relatedSkillKeys: ['modular-monolith', 'event-driven-architecture', 'docker', 'aws', 'horizontal-scaling', 'api-design'],
        subSkills: [
            { name: 'Service Discovery' },
            { name: 'Circuit Breakers' },
            { name: 'Saga Pattern' },
        ]
    },
    {
        key: 'domain-driven-design',
        title: 'Domain-Driven Design',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I use DDD to model complex business domains, with bounded contexts, aggregates and a shared language. It helps me decide where service and module boundaries go, and keeps the domain logic readable and testable.',
        relatedSkillKeys: ['modular-monolith', 'microservices', 'oop', 'event-driven-architecture', 'cqrs'],
        subSkills: [
            { name: 'Bounded Contexts' },
            { name: 'Aggregates' },
            { name: 'Domain Events' },
        ]
    },
    {
        key: 'data-migration',
        title: 'Data Migration & Schema Evolution',
        categories: [SkillCategory.Concepts, SkillCategory.Databases],
        proficiency: SkillProficiency.Expert,
        description: 'I plan and run database schema migrations without downtime, using expand-contract changes, backfill scripts and incremental rollouts. I have managed migrations with EF Core, Drizzle and raw SQL.',
        relatedSkillKeys: ['database-design', 'sql', 'postgresql', 'entityframework', 'drizzle'],
        subSkills: [
            { name: 'EF Core Migrations', url: 'https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/' },
            { name: 'Drizzle Migrations', url: 'https://orm.drizzle.team/docs/migrations' },
            { name: 'Expand-Contract Pattern' },
            { name: 'node-pg-migrate', url: 'https://salsita.github.io/node-pg-migrate/' },
            { name: 'pgroll', url: 'https://github.com/xataio/pgroll' }
        ]
    },
    {
        key: 'responsive-design',
        title: 'Responsive Design',
        categories: [SkillCategory.Concepts, SkillCategory.Frontend],
        proficiency: SkillProficiency.Proficient,
        description: 'I build mobile-first interfaces with fluid layouts and modern CSS so they work on any screen size. This site is one example.',
        relatedSkillKeys: ['css', 'tailwindcss', 'bootstrap', 'html', 'accessibility-audits'],
    },
    {
        key: 'authentication',
        title: 'Authentication & Authorisation',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Expert,
        description: 'I have designed and built authentication and authorisation for several products, including identity provider integrations and role-based and policy-based access control. I work out the auth model early, as part of the architecture.',
        relatedSkillKeys: ['openid-connect', 'oauth', 'security-best-practices', 'aws', 'secrets-management'],
        subSkills: [
            { name: 'RBAC' },
            { name: 'Policy-Based Auth' },
            { name: 'AWS Cognito', url: 'https://aws.amazon.com/cognito/' },
            { name: 'Better Auth', url: 'https://www.better-auth.com/' },
            { name: 'JWT', url: 'https://jwt.io/' },
            { name: 'Passkeys (WebAuthn)', url: 'https://passkeys.dev/' },
            { name: 'Multi-Factor Authentication' },
            { name: 'OAuth Device Authorization Grant', url: 'https://datatracker.ietf.org/doc/html/rfc8628' },
            { name: 'iron-session', url: 'https://github.com/vvo/iron-session' },
            { name: 'Single Sign-On (SSO)' }
        ]
    },
    {
        key: 'resilience',
        title: 'Error Handling & Resilience',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I use retries, circuit breakers, timeouts, fallbacks and dead-letter queues so that when one part of a system fails, the rest keeps working.',
        relatedSkillKeys: ['microservices', 'event-driven-architecture', 'monitoring', 'aws', 'logging'],
        subSkills: [
            { name: 'Polly (.NET)', url: 'https://github.com/App-vNext/Polly' },
            { name: 'Dead-Letter Queues' },
            { name: 'Exponential Backoff' },
        ]
    },
    {
        key: 'rate-limiting',
        title: 'Rate Limiting & Throttling',
        categories: [SkillCategory.Concepts, SkillCategory.Backend, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: 'I add rate limiting in both the application and the infrastructure to protect APIs from abuse and keep usage fair. I have configured API Gateway throttling, .NET rate-limiting middleware and CloudFront policies.',
        relatedSkillKeys: ['api-design', 'security-best-practices', 'aws', 'resilience'],
        subSkills: [
            { name: 'API Gateway Throttling', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html' },
            { name: '.NET Rate Limiting', url: 'https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit' },
            { name: 'Token Bucket Algorithm' },
        ]
    },
    {
        key: 'cqrs',
        title: 'CQRS (Command Query Responsibility Segregation)',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I use CQRS to separate the read and write models when the two have different needs. It works well alongside event-driven architecture and domain-driven design.',
        relatedSkillKeys: ['domain-driven-design', 'event-driven-architecture', 'microservices', 'modular-monolith'],
    },
    {
        key: 'webhooks',
        title: 'Webhooks',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I build and consume webhooks for communication between services, including signature verification, retries and idempotency.',
        relatedSkillKeys: ['event-driven-architecture', 'api-design', 'resilience'],
        subSkills: [
            { name: 'Hookdeck', url: 'https://hookdeck.com/' },
        ]
    },
    {
        key: 'architecture-decision-records',
        title: 'Architecture Decision Records',
        categories: [SkillCategory.Concepts, SkillCategory.Management],
        proficiency: SkillProficiency.Expert,
        description: 'I use architecture decision records to keep track of how a system is designed and why. Code, including AI-generated code, is checked against them.',
        link: 'https://adr.github.io/',
        relatedSkillKeys: ['documentation', 'clean-architecture', 'ai-assisted-development'],
    },
    {
        key: 'device-licensing',
        title: 'Device Licensing & Attestation',
        categories: [SkillCategory.Security, SkillCategory.Backend],
        proficiency: SkillProficiency.Familiar,
        description: 'I have designed hardware-bound licensing that is hard to copy but still lets people move to a new device. It uses KMS-signed JWTs tied to TPM 2.0 keys, with proof-of-possession, transfer quotas and peppered hardware anchors.',
        relatedSkillKeys: ['crypto', 'authentication', 'aws'],
        subSkills: [
            { name: 'TPM 2.0', url: 'https://trustedcomputinggroup.org/resource/tpm-library-specification/' },
            { name: 'AWS KMS', url: 'https://aws.amazon.com/kms/' },
            { name: 'Proof-of-Possession (DPoP)', url: 'https://datatracker.ietf.org/doc/html/rfc9449' },
        ]
    },
    {
        key: 'third-party-integrations',
        title: 'Third-Party Integrations',
        categories: [SkillCategory.Backend, SkillCategory.Concepts],
        proficiency: SkillProficiency.Expert,
        description: 'I build integrations with external systems, mapping their data to ours and handling failures with retries, idempotency and monitoring. I also work directly with partner teams.',
        relatedSkillKeys: ['webhooks', 'resilience', 'api-design', 'saml'],
    },
    {
        key: 'multi-tenancy',
        title: 'Multi-Tenancy',
        categories: [SkillCategory.Concepts, SkillCategory.Backend, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: 'I design multi-tenant SaaS platforms that isolate each organisation in the schema, the API layer and the routing, including per-tenant subdomains. Administration across tenants is kept separate and audited.',
        relatedSkillKeys: ['authentication', 'database-design', 'security-best-practices'],
        subSkills: [
            { name: 'Tenant-scoped RBAC' },
            { name: 'Host-based routing' },
        ]
    },
    {
        key: 'financial-ledgers',
        title: 'Financial Ledgers',
        categories: [SkillCategory.Concepts, SkillCategory.Backend, SkillCategory.Security],
        proficiency: SkillProficiency.Familiar,
        description: 'I build append-only, hash-chained ledgers for money and royalties, using double-entry accounting and integer-cents arithmetic, and reconcile them against Stripe.',
        relatedSkillKeys: ['stripe', 'database-design', 'crypto', 'postgresql'],
        subSkills: [
            { name: 'Double-Entry Bookkeeping' },
            { name: 'Hash Chains' },
        ]
    },
    {
        key: 'data-privacy',
        title: 'Data Privacy & GDPR',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Proficient,
        description: 'I plan for privacy when designing the schema. That means collecting less data, supporting export and erasure, pseudonymising records while keeping the audit trail intact, and storing data in the right region.',
        relatedSkillKeys: ['security-audits', 'database-design', 'authentication', 'financial-ledgers'],
        subSkills: [
            { name: 'Right to Erasure' },
            { name: 'Pseudonymisation' },
            { name: 'Data Residency' },
        ]
    },
    {
        key: 'geospatial',
        title: 'Geospatial & Mapping',
        categories: [SkillCategory.Concepts, SkillCategory.Frontend, SkillCategory.Databases],
        proficiency: SkillProficiency.Proficient,
        description: 'I have built location-aware features with PostGIS queries on the back end and interactive maps on the front end.',
        relatedSkillKeys: ['postgresql', 'react'],
        subSkills: [
            { name: 'PostGIS', url: 'https://postgis.net/' },
            { name: 'Mapbox GL JS', url: 'https://docs.mapbox.com/mapbox-gl-js/' },
            { name: 'Leaflet', url: 'https://leafletjs.com/' },
            { name: 'D3 Geo', url: 'https://d3js.org/d3-geo' },
            { name: 'TopoJSON', url: 'https://github.com/topojson/topojson' },
        ]
    },
    {
        key: 'api-contracts',
        title: 'API Contracts & SDK Generation',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        description: 'I generate OpenAPI and AsyncAPI documents from the code, commit them and check them for drift in CI. Typed clients are generated from those documents, including a TypeScript client and a C++ SDK for a game engine, so breaking changes show up in review.',
        relatedSkillKeys: ['openapi', 'asyncapi', 'api-design', 'rest', 'typescript'],
        subSkills: [
            { name: 'openapi-typescript', url: 'https://openapi-ts.dev/' },
            { name: 'openapi-fetch', url: 'https://openapi-ts.dev/openapi-fetch/' },
            { name: 'Contract Testing' },
        ]
    },
    {
        key: 'authorisation-architecture',
        title: 'Authorisation Architecture',
        categories: [SkillCategory.Concepts, SkillCategory.Security, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        description: 'I design authorisation in three layers: role permissions attached to an organisation membership, OAuth scopes that can only narrow what a client may do, and tenant ownership of every resource. A single policy decision point checks all three.',
        relatedSkillKeys: ['authentication', 'oauth', 'multi-tenancy', 'security-best-practices'],
        subSkills: [
            { name: 'Policy Decision Point' },
            { name: 'OAuth Scopes' },
            { name: 'RBAC' },
        ]
    },
    {
        key: 'real-time-architecture',
        title: 'Real-Time Architecture',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I design real-time systems around a separately scaled WebSocket service with pub/sub fan-out, per-subscription authorisation and in-place credential refresh. Messages are delivered at most once, so every live read has an HTTP equivalent that clients can use to catch up.',
        relatedSkillKeys: ['websockets', 'asyncapi', 'redis', 'horizontal-scaling'],
        subSkills: [
            { name: 'Pub/Sub Fan-out' },
            { name: 'AsyncAPI', url: 'https://www.asyncapi.com/' },
        ]
    },
    {
        key: 'capacity-planning',
        title: 'Capacity Planning',
        categories: [SkillCategory.Concepts, SkillCategory.Cloud],
        proficiency: SkillProficiency.Proficient,
        description: 'I size systems for the load expected two years out, around a billion events a year with realistic peaks, while keeping first-year costs low. Growing should only need configuration changes.',
        relatedSkillKeys: ['horizontal-scaling', 'performance-optimisation', 'aws', 'cloud-cost-optimisation'],
    },
    {
        key: 'multi-app-topology',
        title: 'Multi-App Platform Topology',
        categories: [SkillCategory.Concepts, SkillCategory.Frontend, SkillCategory.Backend],
        proficiency: SkillProficiency.Proficient,
        description: 'I split platforms into separately deployed apps, each on its own host: marketing, auth, API, customer workspace, tenant storefronts, admin and docs. The apps all sign in through one OIDC identity issuer, and no app is reachable at two URLs.',
        relatedSkillKeys: ['openid-connect', 'multi-tenancy', 'nextjs', 'cloudflare'],
        subSkills: [
            { name: 'Host-based Routing' },
            { name: 'OIDC Relying Parties' },
        ]
    },
    {
        key: 'cloud-cost-optimisation',
        title: 'Cloud Cost Optimisation',
        categories: [SkillCategory.Concepts, SkillCategory.Cloud, SkillCategory.DevOps],
        proficiency: SkillProficiency.Proficient,
        description: 'I keep cloud and CI costs down with opt-in preview environments that shut themselves down, grouped CI work, services that scale to zero, and managed services where I would otherwise have to host my own.',
        relatedSkillKeys: ['aws', 'cicd', 'serverless', 'capacity-planning'],
        subSkills: [
            { name: 'FinOps', url: 'https://www.finops.org/' },
            { name: 'AWS Cost Explorer', url: 'https://aws.amazon.com/aws-cost-management/aws-cost-explorer/' },
        ]
    },
    {
        key: 'threat-modelling',
        title: 'Security Threat Modelling',
        categories: [SkillCategory.Concepts, SkillCategory.Security],
        proficiency: SkillProficiency.Familiar,
        description: 'I look at how a change could be attacked, such as sign-in messages that reveal which accounts exist, token and cookie scopes that grow too wide, or trusting data reported by the client. Changes that could do more damage get a closer review.',
        link: 'https://owasp.org/www-community/Threat_Modeling',
        relatedSkillKeys: ['security-best-practices', 'owasp', 'authentication'],
        subSkills: [
            { name: 'STRIDE' },
            { name: 'OWASP Threat Modeling', url: 'https://owasp.org/www-community/Threat_Modeling' },
        ]
    },
    {
        key: 'legacy-modernisation',
        title: 'Legacy Modernisation',
        categories: [SkillCategory.Concepts, SkillCategory.Backend],
        proficiency: SkillProficiency.Expert,
        description: 'I modernise long-lived applications while they stay in use: framework upgrades, replacing jQuery and Web Forms screens with React, moving hosting to AWS, and planning strangler fig migrations so features can move across one at a time.',
        relatedSkillKeys: ['dotnet', 'react', 'webforms', 'jquery', 'aws', 'modular-monolith'],
        subSkills: [
            { name: 'Strangler Fig Pattern', url: 'https://martinfowler.com/bliki/StranglerFigApplication.html' },
            { name: '.NET Framework Upgrades', url: 'https://learn.microsoft.com/en-us/dotnet/framework/migration-guide/' },
        ]
    }
] as readonly Skill[];

export default concepts;