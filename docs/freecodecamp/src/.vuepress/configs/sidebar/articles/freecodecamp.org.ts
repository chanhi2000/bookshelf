import type { SidebarInfoTemplate, SidebarInfoSubgroupTemplate, SidebarYeargroupTemplate } from ".";

const GIT_INTERNALS_OBJECTS_BRANCHES_CREATE_REPO: SidebarInfoSubgroupTemplate = { // 2020-12-15
  text: 'A Visual Guide to Git Internals — Objects, Branches, and How to Create a Repo From Scratch',
  collapsible: true,
  icon: 'iconfont icon-git',
  subPath: 'git-internals-objects-branches-create-repo',
  children: [
    'README',
    'git-objects-blob-tree-and-commit',
    'branches-in-git',
    'how-to-record-changes-in-git',
    'how-to-create-a-repo-the-conventional-way',
    'how-to-set-up-git',
    'plumbing-vs-porcelain-commands-in-git',
    'how-to-create-objects-in-git',
    'how-to-work-with-branches-in-git-under-the-hood',
  ]
}

const DEVOPS_WITH_GITLAB_CI_COURSE: SidebarInfoSubgroupTemplate = { // 2022-03-02
  text: 'DevOps with GitLab CI Course',
  collapsible: true,
  icon: 'fa-brands fa-gitlab',
  subPath: 'devops-with-gitlab-ci-course',
  children: [
    'README',
    'unit-1-introduction-to-gitLab',
    'unit-2-continuous-integration-with-gitlab-ci',
    'unit-3-continuous-deployment-with-gitlab-aws',
    'unit-4-deploying-a-dockerized-application-to-aws',
    'unit-5-conclusion',
  ]
}

const COMMAND_LINE_FOR_BEGINNERS: SidebarInfoSubgroupTemplate = { // 2022-04-06
  text: 'Command Line for Beginners - How to Use the Terminal Like a Pro [Full Handbook]',
  collapsible: true,
  icon: 'iconfont icon-shell',
  subPath: 'command-line-for-beginners',
  children: [
    'README',
  ]
}

const THE_DEFINITIVE_GUIDE_TO_GIT_MERGE: SidebarInfoSubgroupTemplate = { // 2023-04-28
  text: 'The Git Merge Handbook - Definitive Guide to Merging',
  collapsible: true,
  icon: 'iconfont icon-git',
  subPath: 'the-definitive-guide-to-git-merge',
  children: [
    'README',
    'what-is-a-merge-in-git',
    'time-to-get-hands-on',
    'time-for-a-more-advanced-case',
    'quick-recap-on-a-three-way-merge',
    'moving-on',
    'more-advanced-git-merge-cases',
    'how-gits-3-way-merge-algorithm-works',
    'how-to-resolve-merge-conflicts',
    'how-to-use-vs-code-to-resolve-conflicts',
    'one-more-powerful-tool',
  ]
}

const GIT_REBASE_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2023-07-03
  text: 'The Git Rebase Handbook - A Definitive Guide to Rebasing',
  collapsible: true,
  icon: 'iconfont icon-git',
  subPath: 'git-rebase-handbook',
  children: [
    'README',
    'what-is-git-merge',
    'cherry-pick-as-a-basis-for-rebase',
    'time-to-get-hands-on-with-rebase',
    'advanced-rebasing-in-git',
    'how-to-rebase-on-a-single-branch',
    'more-rebase-use-cases-more-practice',
    'a-note-about-conflicts',
    'zooming-out-for-the-big-picture',
  ]
}

const A_BEGINNERS_GUIDE_TO_SQL: SidebarInfoSubgroupTemplate = { // 2023-09-05
  text: 'The SQL Handbook - A Free Course for Web Developers',
  collapsible: true,
  icon: 'fas fa-database',
  subPath: 'a-beginners-guide-to-sql',
  children: [
    'README',
    'chapter-1-introduction',
    'chapter-2-sql-tables',
    'chapter-3-constraints',
    'chapter-4-crud-operations-in-sql',
    'chapter-5-basic-sql-queries',
    'chapter-6-how-to-structure-return-data-in-sql',
    'chapter-7-how-to-perform-aggregations-in-sql',
    'chapter-8-sql-subqueries',
    'chapter-9-database-normalization',
    'chapter-10-how-to-join-tables-in-sql',
    'chapter-11-database-performance',
  ]
}

const GO_BEGINNERS_HANDBOOK: SidebarInfoSubgroupTemplate = {  // 2022-10-19
  text: 'The Go Handbook - Learn Golang for Beginners',
  collapsible: true,
  icon: 'fa-brands fa-golang',
  subPath: 'go-beginners-handbook',
  children: [
    'README',
    'how-to-get-started-with-go',
    'how-to-install-go',
    'how-to-setup-your-editor',
    'how-to-write-hello-world-in-go',
    'how-to-compile-and-run-a-go-program',
    'the-go-workspace',
    'diving-into-the-go-language',
    'variables-in-go',
    'basic-types-in-go',
    'strings-in-go',
    'arrays-in-go',
    'slices-in-go',
    'maps-in-go',
    'loops-in-go',
    'conditionals-in-go',
    'operators-in-go',
    'structs-in-go',
    'functions-in-go',
    'pointers-in-go',
    'methods-in-go',
    'interfaces-in-go',
  ]
}

const GET_STARTED_WITH_QUARKUS_AND_JPASTREAMER_2: SidebarInfoSubgroupTemplate = { // 2023-11-03
  text: 'Get started with Quarkus and JPAStreamer',
  collapsible: true,
  icon: 'iconfont icon-quarkus',
  subPath: 'get-started-with-quarkus-and-jpastreamer-2',
  children: [
    'README',
    'project-setup',
    'getting-started',
    'jpa-jpastreamer',
    'testing',
    'others',
  ]
}

const GITTING_THINGS_DONE_BOOK: SidebarInfoSubgroupTemplate = { // 2024-01-09
  text: 'Gitting Things Done - A Visual and Practical Guide to Git [Full Book]',
  collapsible: true,
  icon: 'iconfont icon-git',
  subPath: 'gitting-things-done-book',
  children: [
    'README',
    'introduction',
    'part-1-main-objects-and-introducing-changes',
    'part-2-branching-and-integrating-changes',
    'part-3-undoing-changes',
    'part-4-amazing-and-useful-git-tools',
    'summary',
  ],
}

const HOW_TO_CREATE_A_GREAT_PERSONAL_PORTFOLIO_PAGE_A_STEP_BY_STEP_GUIDE: SidebarInfoSubgroupTemplate = { // 2024-03-23
  text: 'How to Create a Great Personal Portfolio Page - a Handbook for Beginners',
  collapsible: true,
  icon: 'fas fa-user-tie',
  subPath: 'how-to-create-a-great-personal-portfolio-page-a-step-by-step-guide',
  children: [
    'README',
    'why-is-a-personal-portfolio-website-important',
    'how-to-choose-the-right-domain-name',
    'how-to-design-your-portfolio-site',
    'how-to-pick-the-right-tools',
    'how-to-showcase-your-best-work',
    'how-to-craft-your-brand-story-and-unique-voice',
    'how-to-add-additional-content',
    'what-pages-you-need-in-your-portfolio',
    'how-to-organize-the-home-page',
    'how-to-keep-your-portfolio-fresh',
  ],
}

const HOW_TO_CREATE_AN_INTERACTIVE_TERMINAL_PORTFOLIO_WEBSITE: SidebarInfoSubgroupTemplate = { // 2024-04-29
  text: 'How to Create an Interactive Terminal Portfolio Website',
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-to-create-an-interactive-terminal-portfolio-website',
  children: [
    'README',
    'what-is-the-terminal-and-its-history',
    'what-is-jquery-terminal',
    'base-html-file',
    'how-to-initialize-the-terminal',
    'welcome-message',
    'line-gaps',
    'how-to-add-colors-to-ascii-art',
    'how-to-make-your-first-command',
    'default-commands',
    'how-to-make-help-commands-executable',
    'syntax-highlighting',
    'tab-completion',
    'how-to-add-shell-commands',
    'how-to-improve-completion',
    'typing-animation-command',
    'credits-command',
    'prefilled-commands',
    'sharing-link-to-terminal-session',
    'working-terminal-portfolio-demo',
    'adding-executables-to-home-directory',
  ],
}

const EMPIRE_STATE_BUILDING_RUN_UP_ANALYSIS_WITH_PYTHON: SidebarInfoSubgroupTemplate = { // 2024-05-09
  text: "Data Analysis with Python - How I Analyzed My Empire State Building Run-Up Performance",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'empire-state-building-run-up-analysis-with-python',
  children: [
    'README',
    'how-to-get-the-data-using-web-scraping',
    'how-to-clean-up-the-data',
    'how-to-analyze-the-data',
    'how-to-visualize-the-results',
    'how-to-run-the-applications',
  ],
}

const JS_INTERVIEW_PREP_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2024-05-22
  text: 'The JavaScript Interview Prep Handbook - Essential Topics to Know + Code Examples',
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'js-interview-prep-handbook',
  children: [
    'README',
    'how-to-use-var-let-and-const-keywords',
    'what-is-hoisting',
    'how-do-closures-work',
    'how-to-implement-debouncing',
    'how-to-implement-throttling',
    'what-is-currying',
    'what-is-the-difference-between-and',
    'how-does-the-this-keyword-work',
    'how-to-use-the-call-apply-and-bind-methods',
    'what-are-prototypes-and-prototypal-inheritance',
    'how-to-use-the-spread-operator',
    'how-does-array-and-object-destructuring-work',
    'what-are-promises',
    'how-to-use-the-async-and-await-keywords',
    'what-is-an-event-loop',
    'how-event-propagation-works-bubbling-and-capturing',
    'what-are-generator-functions',
    'how-to-implement-polyfills-for-arraymap-arrayreduce-and-arrayfilter',
  ]
}

const BUILD_AND_DEPLOY_SMART_CONTRACT_RUST_GEAR_PROTOCOL: SidebarInfoSubgroupTemplate = { // 2024-06-04
  text: 'How to Build and Deploy a Smart Contract With Rust and the Gear Protocol',
  collapsible: true,
  icon: 'fa-brands fa-rust',
  subPath: 'build-and-deploy-smart-contract-rust-gear-protocol',
  children: [
    'README',
    'introduction-to-vara-network-amp-gear-protocol',
    'why-use-the-web2-analogy',
    'message-based-communication',
    'illustration',
    'vara-networks-role',
    'first-project-reading-a-joke',
    'next-project-input-msg',
    'metadata-amp-state',
    'third-project-building-messages',
    'final-project',
  ],
}

const APPLIED_DATA_SCIENCE_WITH_PYTHON_BOOK: SidebarInfoSubgroupTemplate = { // 2024-06-04
  text: 'Applied Data Science with Python - Business Intelligence for Developers [Full Book]',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'applied-data-science-with-python-book',
  children: [
    'README',
    '1-python-foundations-building-blocks-for-data-mastery',
    '2-essential-libraries-your-data-wrangling-dream-team',
    '3-practical-examples-from-theory-to-action',
    '4-data-analysis-fundamentals-the-art-of-making-sense-of-data',
    '5-introduction-to-the-project',
    '6-code-walkthrough',
    '7-analyzing-the-results',
    '8-conclusion-and-future-steps',
  ],
}

const HOW_DATA_FLOWS_IN_REDUX: SidebarInfoSubgroupTemplate = { // 2024-06-04
  text: 'Data Flow in Redux Explained - A State Management Handbook',
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'how-data-flows-in-redux',
  children: [
    'README',
    // TODO: 페이지 작성
  ],
}

const HOW_TO_SECURE_A_NEXTJS_AI_APPLICATION_DEPLOYED_ON_VERCEL: SidebarInfoSubgroupTemplate = { // 2024-08-20
  text: 'How to Secure a Next.js AI Application Deployed on Vercel',
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'how-to-secure-a-nextjs-ai-application-deployed-on-vercel',
  children: [
    'README',
    // TODO: 페이지 작성
  ],
}

const USING_ENTITY_FRAMEWORK_CORE_WITH_MONGODB: SidebarInfoSubgroupTemplate = { // 2024-09-10
  text: 'Using Entity Framework Core with MongoDB',
  collapsible: true,
  icon: 'iconfont icon-blazor',
  subPath: 'using-entity-framework-core-with-mongodb',
  children: [
    'README',
    // TODO: 페이지 작성
  ],
}

const HOW_AI_AGENTS_CAN_SUPERCHARGE_LANGUAGE_MODELS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2024-09-10
  text: 'How AI Agents Can Help Supercharge Language Models - A Handbook for Developers',
  collapsible: true,
  icon: 'fas fa-language',
  subPath: 'how-ai-agents-can-supercharge-language-models-handbook',
  children: [
    'README',
    'the-emergence-of-ai-agents-in-language-models',
    'chapter-1-introduction-to-ai-agents-and-language-models',
    'chapter-2-the-history-of-artificial-intelligence-and-ai-agents',
    'chapter-3-where-ai-agents-shine-the-brightest',
    'chapter-4-the-philosophical-foundation-of-intelligent-systems',
    'chapter-5-ai-agents-as-llm-enhancers',
    'chapter-6-architectural-design-for-integrating-ai-agents-with-llms',
    'chapter-7-the-future-of-ai-agents-and-llms',
    'chapter-8-ai-agents-in-mission-critical-fields',
    'conclusion',
  ]
}

const WORK_WITH_SQLITE_IN_PYTHON_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2024-10-02
  text: 'How to Work with SQLite in Python - A Handbook for Beginners',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'work-with-sqlite-in-python-handbook',
  children: [
    'README',
    'how-to-set-up-your-python-environment',
    'how-to-create-an-sqlite-database',
    'how-to-create-database-tables',
    'how-to-insert-data-into-a-table',
    'how-to-query-data',
    'how-to-update-and-delete-data',
    'how-to-use-transactions',
    'how-to-optimize-sqlite-query-performance-with-indexing',
    'how-to-handle-errors-and-exceptions',
    'how-to-export-and-import-data-bonus-section',
  ]
}

const LEARN_HTTP_METHODS_LIKE_GET_POST_AND_DELETE_A_HANDBOOK_WITH_CODE_EXAMPLES: SidebarInfoSubgroupTemplate = { // 2024-10-02
  text: 'Learn HTTP Methods like GET, POST, and DELETE - a Handbook with Code Examples',
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'learn-http-methods-like-get-post-and-delete-a-handbook-with-code-examples',
  children: [
    'README',
    'get-method',
    'post-method',
    'put-method',
    'patch-method',
    'delete-method',
    'head-method',
    'options-method',
    'trace-method',
    'connect-method',
  ]
}

const REACT_INTERVIEW_PREP_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2024-10-11
  text: 'The React Interview Prep Handbook - Essential Topics and Code Examples',
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'react-interview-prep-handbook',
  children: [
    'README',
    'javascript-fundamentals',
    'react-essentials',
    'react-hooks',
    'additional-concepts',
    'react-redux',
    'additional-notes',
  ]
}

const LEARN_PYTHON_FOR_JAVASCRIPT_DEVELOPERS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2024-11-22
  text: 'How to Learn Python for JavaScript Developers [Full Handbook]',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'learn-python-for-javascript-developers-handbook',
  children: [
    'README',
    '1-brief-overview-of-javascript-and-python',
    '2-language-paradigms-and-use-cases',
    '3-syntax-and-language-features',
    '4-data-structures-and-collections',
    '5-functions-and-scope',
    '6-object-oriented-programming-oop',
    '7-asynchronous-programming',
    '8-modules-packages-and-dependency-management',
    '9-error-handling-and-debugging',
    '10-testing-and-frameworks',
    '11-practical-applications-and-examples',
    '12-community-libraries-and-ecosystem',
  ]
}

const THE_MICROSERVICES_BOOK_BUILD_AND_MANAGE_SERVICES_IN_THE_CLOUD: SidebarInfoSubgroupTemplate = { // 2024-11-29
  text: 'The Microservices Book - Learn How to Build and Manage Services in the Cloud',
  collapsible: true,
  icon: 'fa-brands fa-node',
  subPath: 'the-microservices-book-build-and-manage-services-in-the-cloud',
  children: [
    'README',
    'what-are-microservices',
    'microservices-vs-monolithic-architecture',
    'core-microservices-components-and-concepts',
    'data-management-in-microservices',
    'service-discovery-and-load-balancing',
    'how-to-build-and-design-microservices',
    'how-to-implement-microservices',
    'how-to-test-microservices',
    'how-to-deploy-microservices',
    'how-to-manage-microservices-in-the-cloud',
    'containerization-and-orchestration',
    'continuous-integration-and-continuous-deployment-cicd',
    'monitoring-and-logging',
    'security-considerations',
    'case-studies-and-real-world-examples',
    'real-world-examples-of-microservices',
    'common-pitfalls-and-how-to-avoid-them-in-microservices',
    'future-trends-and-innovations',
  ]
}

const CREATE_A_MINIMAL_API_IN_NET_CORE_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2024-12-03
  text: 'How to Create a Minimal API in .NET Core - A Step By Step Handbook',
  collapsible: true,
  icon: 'iconfont icon-csharp',
  subPath: 'create-a-minimal-api-in-net-core-handbook',
  children: [
    'README',
    'introduction-to-minimal-apis',
    'how-to-create-a-minimal-api',
    'http-methods-in-controller-based-and-minimal-apis',
    'minimal-api-project-files',
    'how-to-create-the-models',
    'how-to-create-the-database-context',
    'how-to-create-a-contract',
    'how-to-add-services',
    'how-to-create-exceptions',
    'how-to-create-the-api-endpoints',
    'how-to-add-seed-data-to-the-database',
    'how-to-perform-a-migration',
    'how-to-test-the-api-endpoints',
  ]
}

const AI_IN_AGRICULTURE_BOOK: SidebarInfoSubgroupTemplate = { // 2025-01-15
  text: 'AI in Agriculture: How AI-Enhanced Farming Can Increase Crop Yields [Full Book]',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'ai-in-agriculture-book',
  children: [
    'README',
    'the-role-of-ai-in-transforming-agriculture',
    'chapter-1-precision-agriculture-techniques-and-benefits',
    'chapter-2-how-to-enhance-crop-yields-and-productivity',
    'chapter-3-labor-optimization-solutions-through-ai-in-agriculture',
    'chapter-4-predictive-analytics-and-machine-learning-in-crop-yield-improvement',
    'chapter-5-how-to-leverage-big-data-and-computer-vision-in-farming',
    'chapter-6-optimizing-soil-moisture-and-quality-with-ai-models',
    'chapter-7-sustainable-land-use-strategies-with-agricultural-technology',
    'chapter-8-efficient-water-use-and-irrigation-systems-with-ai-guidance',
  ]
}

const THE_AI_ENGINEERING_HANDBOOK_HOW_TO_START_A_CAREER_AND_EXCEL_AS_AN_AI_ENGINEER: SidebarInfoSubgroupTemplate = { // 2025-01-16
  text: 'The AI Engineering Handbook - How to Start a Career and Excel as an AI Engineer',
  collapsible: true,
  icon: 'fas fa-user-tie',
  subPath: 'the-ai-engineering-handbook-how-to-start-a-career-and-excel-as-an-ai-engineer',
  children: [
    'README',
    'introduction-to-ai-engineering',
    'what-is-ai-engineering',
    'must-have-skills-to-start-a-career-in-ai',
    'career-tips-for-aspiring-ai-engineers',
    'the-future-of-ai-engineering',
    'recommended-resources-for-becoming-ai-engineer',
    'practical-ai-engineering-code-examples-and-implementation',
    'real-world-global-applications-of-ai-engineering',
  ]
}

const THE_CLEAN_CODE_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-01-30
  text: 'The Clean Code Handbook: How to Write Better Code for Agile Software Development',
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'the-clean-code-handbook',
  children: [
    'README',
    'the-cost-of-bad-code',
    'clean-coder-vs-messy-coder',
    'ai-cant-save-you-if-your-code-is-a-mess',
    '12-clean-code-design-patterns-for-building-agile-applications',
    'modern-best-practices-to-help-you-write-clean-code-a-summary',
    'automated-tools-for-maintaining-clean-code',
    'the-role-of-documentation-in-agile-software-development',
  ]
}

const NEXT_GEN_HEALTHCARE_WITH_AI_EPIGENETICS_AND_BIOENGINEERING: SidebarInfoSubgroupTemplate = { // 2025-02-05
  text: 'Pioneering Next-Gen Healthcare with AI, Epigenetics, and Bioengineering',
  collapsible: true,
  icon: 'fas fa-brain',
  subPath: 'next-gen-healthcare-with-ai-epigenetics-and-bioengineering',
  children: [
    'README',
    'an-overview-of-bioengineering',
    'regenerative-medicine',
    'gene-editing',
    'personalized-medicine',
    'bioelectronic-medicine',
    'synthetic-biology',
    'environmental-engineering',
    'aging-and-longevity',
    'ethical-challenges-in-bioengineering',
    'bioengineering-physical-devices-and-language-models',
    'how-to-get-started-in-bioengineering',
  ]
}

const HOW_TO_BUILD_SCALABLE_ACCESS_CONTROL_FOR_YOUR_WEB_APP: SidebarInfoSubgroupTemplate = { // 2025-02-05
  text: 'How to Build Scalable Access Control for Your Web App [Full Handbook]',
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'how-to-build-scalable-access-control-for-your-web-app',
  children: [
    'README',
    'what-is-access-control-how-is-it-different-from-authz-authn-and-permissions',
    'multi-layered-access-control',
    'access-control-models',
    'why-abac',
    'attribute-based-access-control-in-depth',
    '1-implementing-permissions-with-casl',
    '2-build-your-custom-permissions-validation-framework',
    'lets-summarize',
  ]
}

const CLUSTERING_IN_PYTHON_A_MACHINE_LEARNING_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-02-06
  text: 'Learn Clustering in Python - A Machine Learning Engineering Handbook',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'clustering-in-python-a-machine-learning-handbook',
  children: [
    'README',
    'introduction-to-unsupervised-learning',
    'supervised-vs-unsupervised-learning',
    'important-terminology',
    'how-to-prepare-data-for-unsupervised-learning',
    'clustering-explained',
    'k-means-clustering',
    'elbow-method-for-optimal-number-of-clusters-k',
    'hierarchical-clustering',
    'dbscan-clustering',
    'how-to-use-t-sne-for-visualizing-clusters-with-python',
    'more-unsupervised-learning-techniques',
  ]
}

const LEARN_TYPESCRIPT_WITH_REACT_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-02-08
  text: 'Learn TypeScript - A Handbook for Developers',
  collapsible: true,
  icon: 'iconfont icon-tyepscript',
  subPath: 'learn-typescript-with-react-handbook',
  children: [
    'README',
    'what-is-typescript',
    'setting-up-the-project',
    'type-annotations-and-type-inference',
    'the-union-and-any-types',
    'objects-in-typescript',
    'function-params-and-function-returns',
    'rest-parameters',
    'objects-as-parameters-in-typescript',
    'type-aliases-in-typescript',
    'interfaces-in-typescript',
    'tuples-and-enums',
    'type-assertion-type-unknown-and-type-never-in-typescript',
    'generics-in-typescript',
  ]
}

const HOW_TO_CREATE_AN_NPM_LIBRARY: SidebarInfoSubgroupTemplate = { // 2025-02-08
  text: 'How to Create an npm Library',
  collapsible: true,
  icon: 'fa-brands fa-node',
  subPath: 'how-to-create-an-npm-library',
  children: [
    'README',
    'what-is-npm',
    'why-use-npm-libraries',
    'introducing-yarn-an-alternative-to-npm',
    'how-to-create-your-own-npm-library',
    'how-to-publish-your-library-to-npm',
    'how-to-use-your-npm-library-in-a-react-project',
    'best-practices-for-npm-and-yarn-libraries',
  ]
}

const HOW_TO_USE_CLASSES_IN_JAVASCRIPT_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-02-18
  text: 'How to Use Classes in JavaScript - A Handbook for Beginners',
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-to-use-classes-in-javascript-handbook',
  children: [
    'README',
    'functions-functions-everywhere-i-turn',
    'hold-on-a-second-are-we-saying-functions-are-bad-now',
    'wait-what-javascript-has-no-real-classes',
    'lets-talk-about-objects-in-javascript',
    'constructor-functions-object-blueprintslets-get-practical',
    'constructor-functions-great-for-blueprints-but-memory-waste',
    'prototypes-to-the-rescue-again-sharing-methods-efficiently',
    'constructor-functions-prototypes-a-powerful-combo',
    'inheritance-with-constructor-functions-passing-down-the-family-traits-the-constructor-way',
    'enter-es6-classes-syntactic-sugar-for-prototypes',
    'es6-classes-class-syntax-prototypes-in-disguise',
    'whats-next-more-class-features-and-real-world-examples',
  ]
}

const HOW_TO_BUILD_A_REPLIT_CLONE_WITH_SOCKETIO_MONACO_EDITOR_AND_COPILOTKIT: SidebarInfoSubgroupTemplate = { // 2025-02-21
  text: 'How to Build a Replit Clone with Socket.io, Monaco Editor, and Copilotkit',
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'how-to-build-a-replit-clone-with-socketio-monaco-editor-and-copilotkit',
  children: [
    'README',
    'how-does-the-app-work',
    'how-to-set-up-your-tools',
    'structure-and-features-of-the-app',
    'how-to-build-the-back-end',
    'how-to-build-the-front-end',
    'playing-with-the-replit-clone',
  ]
}

const HOW_TO_BUILD_A_SOCIAL_LEARNING_PLATFORM_USING_NEXTJS_STREAM_AND_SUPABASE: SidebarInfoSubgroupTemplate = { // 2025-03-04
  text: 'How to Build a Social Learning Platform using Next.js, Stream, and Supabase',
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'how-to-build-a-social-learning-platform-using-nextjs-stream-and-supabase',
  children: [
    'README',
    'how-to-set-up-server-side-authentication-with-supabase',
    'the-application-database-design',
    'how-to-add-a-video-conferencing-feature-with-stream',
    'how-to-integrate-a-group-chat-feature-using-stream-chat-messaging',
  ]
}

const BECOME_A_FULL_STACK_DEVELOPER_AND_GET_A_JOB: SidebarInfoSubgroupTemplate = { // 2025-03-04
  text: 'How to Become a Full-Stack Developer in 2025 (and Get a Job) - A Handbook for Beginners',
  collapsible: true,
  icon: 'fas fa-user-tie',
  subPath: 'become-a-full-stack-developer-and-get-a-job',
  children: [
    'README',
    'what-is-full-stack-development-including-devops',
    'devops-for-full-stack-developers',
    'how-to-learn-full-stack-development',
    'how-to-use-ai-in-your-development',
    'building-full-stack-projects-with-ai',
    'how-to-land-a-full-stack-developer-job-in-2025',
  ]
}

const THE_WEB_ACCESSIBILITY_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-03-19
  text: 'Everything You Need to Know About Web Acessibility',
  collapsible: true,
  icon: 'fa-brands fa-css3-alt',
  subPath: 'the-web-accessibility-handbook',
  children: [
    'README',
    'what-is-accessibility',
    'basic-accessibility-practices',
    'additional-css-and-javascript-practices',
    'advanced-accessibility-practices-wai-aria',
    'multimedia-accessibility',
    'mobile-accessibility',
  ]
}

const PYTHON_MAGIC_METHODS_PRACTICAL_GUIDE: SidebarInfoSubgroupTemplate = { // 2025-03-21
  text: 'How Python Magic Methods Work: A Practical Guide',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'python-magic-methods-practical-guide',
  children: [
    'README',
    'what-are-magic-methods',
    'object-representation',
    'operator-overloading',
    'container-methods',
    'attribute-access',
    'context-managers',
    'callable-objects',
    'advanced-magic-methods',
    'performance-considerations',
    'best-practice',
  ]
}

const WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE: SidebarInfoSubgroupTemplate = { // 2025-03-29
  text: 'Why Your Code is Slow: Common Performance Mistakes Beginners Make',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'why-your-code-is-slow-common-performance-mistakes-beginners-make',
  children: [
    'README',
    'mistake-1-logging-everything-in-production-without-realizing-it',
    'mistake-2-using-the-wrong-loops-when-theres-a-faster-alternative',
    'mistake-3-writing-database-queries-inside-loops-killer-of-speed',
    'mistake-4-not-knowing-your-hardwares-dirty-secrets',
    'mistake-5-memory-fragmentation',
    'mistake-6-the-cache-catch',
    'mistake-7-the-copy-paste-trap',
    'how-do-pro-developers-write-faster-code',
  ]
}

const BUILD_A_TEAM_OF_AI_AGENTS_FOR_YOUR_WEBSITE_FOR_FREE: SidebarInfoSubgroupTemplate = { // 2025-04-01
  text: 'How to Build a Team of AI Agents for Your Website for Free Using Agno and Groq',
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'build-a-team-of-ai-agents-for-your-website-for-free',
  children: [
    'README',
    'building-our-python-backend',
    'building-our-react-frontend',
  ]
}

const THE_CRYPTOGRAPHY_HANDBOOK_RSA_ALGORITHM: SidebarInfoSubgroupTemplate = { // 2025-04-03
  text: 'The Cryptography Handbook: Exploring RSA PKCSv1.5, OAEP, and PSS',
  collapsible: true,
  icon: 'fas fa-shield-halved',
  subPath: 'the-cryptography-handbook-rsa-algorithm',
  children: [
    'README',
    'the-alice-bob-paradigm',
    'the-birth-of-the-rsa-cryptosystem',
    'rsa-operations',
    'issues-with-eulers-totient-function-in-rsa',
    'the-carmichael-function',
    'issues-with-raw-rsa',
    'exploiting-textbook-rsas-determinism-and-malleability',
    'low-exponent-attacks',
    'hastads-broadcast-attack-low-exponent-meets-multiple-recipients',
    'introduction-to-padding-schemes-in-rsa',
    'public-key-cryptography-standards-pkcs1-v15',
    'the-bleichenbacher-attack',
    'optimal-asymmetric-encryption-padding-oaep',
    'why-sha-1-or-md5-are-safe-in-rsa-oaep',
    'adoption-in-cryptographic-libraries-pkcs1-v15-vs-oaep',
    'enhancing-digital-signatures-the-transition-to-pss',
    'the-road-ahead-assessing-rsas-long-term-viability',
  ]
}
const BUILD_A_MULTILINGUAL_SOCIAL_RECIPE_APP_WITH_FLUTTER_AND_STRAPI: SidebarInfoSubgroupTemplate = { // 2025-04-09
  text: 'How to Build a Multilingual Social Recipe Application with Flutter and Strapi',
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'build-a-multilingual-social-recipe-app-with-flutter-and-strapi',
  children: [
    'README',
    'create-models',
    'add-languages-and-enable-internationalization-in-strapi',
    'add-recipe-content',
    'generate-api-token-and-set-permissions',
    'set-up-flutter',
    'install-packages',
    'add-environment-variables',
    'create-models-1',
    'create-services',
    'authorization-and-authentication',
    'build-app-components',
    'fetch-recipes',
    'view-recipe',
    'create-request-recipe-screen',
    'create-user-profile-screen',
    'test-the-app',
  ]
}

const BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R: SidebarInfoSubgroupTemplate = { // 2025-04-15
  text: 'How to Build a Local RAG App with Ollama and ChromaDB in the R Programming Language',
  collapsible: true,
  icon: 'iconfont icon-r',
  subPath: '"build-a-local-rag-app-with-ollama-and-chromadb-in-r',
  children: [
    'README',
    'ollama-installation',
    'data-collection-and-cleaning',
    'how-to-create-chunks',
    'how-to-generate-sentence-embeddings',
    'how-to-set-up-the-vector-database-for-embedding-storage',
    'how-to-write-the-user-input-query-embedding-function',
    'tool-calling',
    'how-to-initialize-the-chat-system-design-prompts-and-integrate-tools',
    'how-to-interact-with-your-chatbot-using-a-shiny-app',
  ]
}

const SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS: SidebarInfoSubgroupTemplate = { // 2025-04-18
  text: 'How to Build a Local RAG App with Ollama and ChromaDB in the R Programming Language',
  collapsible: true,
  icon: 'fas fa-computer',
  subPath: 'scale-testops-for-global-software-development-teams',
  children: [
    'README',
    'strategies-for-scaling-testops',
    'how-to-integrate-testops-into-global-devops-pipelines',
    'how-to-use-ai-and-analytics-in-testops',
    'future-of-testops-in-global-development',
  ]
}

const HOW_TO_BUILD_A_PRODUCTION_READY_DEVOPS_PIPELINE_WITH_FREE_TOOLS: SidebarInfoSubgroupTemplate = { // 2025-04-29
  text: 'How to Build a Production-Ready DevOps Pipeline with Free Tools',
  collapsible: true,
  icon: 'iconfont icon-github',
  subPath: 'how-to-build-a-production-ready-devops-pipeline-with-free-tools',
  children: [
    'README',
    // TODO: 페이지 작성
    // 'how-to-set-up-your-source-control-and-project-structure',
    // 'how-to-build-your-ci-pipeline-with-github-actions',
    // 'how-to-optimize-docker-builds-for-ci',
    // 'infrastructure-as-code-using-terraform-and-free-cloud-providers',
    // 'how-to-set-up-container-orchestration-on-minimal-resources',
    // 'how-to-create-a-free-deployment-pipeline',
    // 'how-to-build-a-comprehensive-monitoring-system',
    // 'how-to-implement-security-testing-and-scanning',
    // 'performance-optimization-and-scaling',
    // 'complete-cicd-pipeline-example',
  ]
}

const ORACLE_ERP_TEST_AUTOMATION_GUIDE: SidebarInfoSubgroupTemplate = { // 2025-05-01
  text: 'Oracle ERP Test Automation Guide - Examples and Best Practices',
  collapsible: true,
  icon: 'fa-brands fa-java',
  subPath: 'oracle-erp-test-automation-guide',
  children: [
    'README',
    'testing-example',
    'best-practices-for-oracle-test-automation',
    'role-of-ai-driven-tools-in-oracle-erp-automation',
    'automating-testing-in-cicd-pipelines',
    'challenges-and-solutions',
  ]
}

const HOW_IPV4_WORKS_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-05-01
  text: 'How IPv4 Works - A Handbook for Developers',
  collapsible: true,
  icon: 'fas fa-computer',
  subPath: 'how-ipv4-works-a-handbook-for-developers',
  children: [
    'README',
    'classful-addressing',
    'cidr-classless-interdomain-routing',
    'subnet-masks',
    'interim-summary-ipv4-addresses',
    'test-yourself',
    'special-ipv4-addresses',
    'ipv4-header',
    'ipv4-fragmentation',
  ]
}

const LEARN_KUBERNETES_HANDBOOK_DEVS_STARTUPS_BUSINESSES: SidebarInfoSubgroupTemplate = { // 2025-05-03
  text: 'Learn Kubernetes - Full Handbook for Developers, Startups, and Businesses',
  collapsible: true,
  icon: 'iconfont icon-k8s',
  subPath: 'learn-kubernetes-handbook-devs-startups-businesses',
  children: [
    'README',
    'the-problem-kubernetes-solves',
    'how-kubernetes-works-components-of-a-kubernetes-environment',
    'kubernetes-workloads-pods-deployments-services-amp-more',
    'how-to-create-a-kubernetes-cluster-in-a-demo-environment-with-play-with-k8s',
    'how-to-deploy-your-application-on-a-kubernetes-cluster',
    'advantages-of-using-kubernetes-in-business',
    'disadvantages-of-using-kubernetes',
    'use-cases-when-and-when-not-to-use-kubernetes',
  ]
}

const THE_FRONT_END_PERFORMANCE_OPTIMIZATION_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-05-07
  text: 'The Front-End Performance Optimization Handbook - Tips and Strategies for Devs',
  collapsible: true,
  icon: 'fa-brands fa-node',
  subPath: 'the-front-end-performance-optimization-handbook',
  children: [
    'README',
    'reduce-http-requests',
    'use-http2',
    'use-server-side-rendering',
    'use-a-cdn-for-static-resources',
    'place-css-in-the-head-and-javascript-files-at-the-bottom',
    'use-font-icons-iconfont-instead-of-image-icons',
    'make-good-use-of-caching-avoid-reloading-the-same-resources',
    'compress-files',
    'image-optimization',
    'load-code-on-demand-through-webpack-extract-third-party-libraries-reduce-redundant-code-when-converting-es6-to-es5',
    'reduce-reflows-and-repaints',
    'use-event-delegation',
    'pay-attention-to-program-locality',
    'if-else-vs-switch',
    'lookup-tables',
    'avoid-page-stuttering',
    'use-requestanimationframe-to-implement-visual-changes',
    'use-web-workers',
    'use-bitwise-operations',
    'dont-override-native-methods',
    'reduce-the-complexity-of-css-selectors',
    'use-flexbox-instead-of-earlier-layout-models',
    'use-transform-and-opacity-properties-to-implement-animations',
    'use-rules-reasonably-avoid-over-optimization',
  ]
}

const HOW_TO_BECOME_AN_ANALYTICAL_PROGRAMMER_COMPARE_FIVE_PROJECTS: SidebarInfoSubgroupTemplate = { // 2025-05-12
  text: "How to Become an Analytical Programmer - Solve the “Rock, Paper, Scissors” Game 5 Ways Using JavaScript & Mermaid.js",
  collapsible: true,
  icon: 'iconfont icon-mermaid',
  subPath: 'how-to-become-an-analytical-programmer-compare-five-projects',
  children: [
    'README',
    '1-cpc-rock-paper-scissors-by-amit-a-project-with-fireworks-animations',
    '2-rock-paper-scissors-game-using-native-drag-drop-by-hmz-c-a-project-using-the-html-drag-element',
    '3-rock-paper-scissors-by-brad-traversy-a-project-with-a-modal-and-a-reset',
    '4-rock-paper-scissors-oop-by-damian-a-project-written-in-oop',
    '5-recurrent-neural-network-rock-paper-scissors-by-andrew-worcerster-a-project-implementing-ai',
    // TODO: 페이지 생성
  ]
}

const LOAD_BALANCING_WITH_AZURE_APPLICATION_GATEWAY_AND_AZURE_LOAD_BALANCER: SidebarInfoSubgroupTemplate = { // 2025-05-15
  text: "Load Balancing with Azure Application Gateway and Azure Load Balancer - When to Use Each One",
  collapsible: true,
  icon: 'iconfont icon-microsoftazure',
  subPath: 'load-balancing-with-azure-application-gateway-and-azure-load-balancer',
  children: [
    'README',
    'what-are-load-balancers',
    'how-applications-were-deployed-before-load-balancers',
    'azure-virtual-machines-vms-the-building-blocks',
    'the-need-for-scaling-vertical-vs-horizontal',
    'azure-virtual-machine-scale-sets-vmss-scaling-made-simple',
    'azure-load-balancer-spreading-the-traffic',
    'azure-application-gateway-smart-routing-for-modern-apps',
    'azure-load-balancer-vs-azure-application-gateway',
    'use-cases-when-to-use-each-one',
  ]
}

const BUILD_AN_AI_POWERED_COOKING_ASSISTANT_WITH_FLUTTER_AND_GEMINI: SidebarInfoSubgroupTemplate = { // 2025-05-30
  text: "How to Build an AI-Powered Cooking Assistant with Flutter and Gemini",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'build-an-ai-powered-cooking-assistant-with-flutter-and-gemini',
  children: [
    'README',
    'how-to-get-your-gemini-api-key',
    'set-up-your-flutter-project-and-dependencies',
    'project-structure',
    'permissions-ensuring-app-functionality-and-user-privacy',
    'assets-managing-application-resources',
    'app-icons-customizing-your-applications-identity',
    'splash-screen-the-first-impression',
  ]
}

const LEETCODE_DSA_CONCEPTS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-05-30
  text: "LeetCode Meditations: A Visual Handbook of Data Structures and Algorithms Concepts",
  collapsible: true,
  icon: 'fas fa-computer',
  subPath: 'leetcode-dsa-concepts-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_SIMPLE_PORTFOLIO_BLOG_WITH_NEXTJS: SidebarInfoSubgroupTemplate = { // 2025-05-30
  text: "How To Build A Simple Portfolio Blog With Next.js",
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'how-to-build-a-simple-portfolio-blog-with-nextjs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_A_MULTILAYER_PERCEPTRON_WITH_EXAMPLES_AND_PYTHON_CODE: SidebarInfoSubgroupTemplate = { // 2025-05-31
  text: "Learn to Build a Multilayer Perceptron with Real-Life Examples and Python Code",
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'build-a-multilayer-perceptron-with-examples-and-python-code',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}


const HOW_TO_CODE_LINKED_LISTS_WITH_TYPESCRIPT_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-06-03
  text: "How to Code Linked Lists with TypeScript: A Handbook for Developers",
  collapsible: true,
  icon: 'iconfont icon-typescript',
  subPath: 'how-to-code-linked-lists-with-typescript-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_FRONT_END_MONITORING_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-06-03
  text: "The Front-End Monitoring Handbook: Track Performance, Errors, and User Behavior",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'the-front-end-monitoring-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_OPEN_SOURCE_LLM_AGENT_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-06-03
  text: "The Open Source LLM Agent Handbook: How to Automate Complex Tasks with LangGraph and CrewAI",
  collapsible: true,
  icon: 'fas fa-language',
  subPath: 'the-open-source-llm-agent-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const FROM_COMMIT_TO_PRODUCTION_HANDS_ON_GITOPS_PROMOTION_WITH_GITHUB_ACTIONS_ARGO_CD_HELM_AND_KARGO: SidebarInfoSubgroupTemplate = { // 2025-06-06
  text: "From Commit to Production: Hands-On GitOps Promotion with GitHub Actions, Argo CD, Helm, and Kargo",
  collapsible: true,
  icon: 'iconfont icon-k8s',
  subPath: 'from-commit-to-production-hands-on-gitops-promotion-with-github-actions-argo-cd-helm-and-kargo',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const COMPLETE_MICRO_FRONTENDS_GUIDE: SidebarInfoSubgroupTemplate = { // 2025-06-06
  text: "The Micro-Frontend Architecture Handbook",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'complete-micro-frontends-guide',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const GET_LINUX_SYSTEM_INFO_THROUGH_CLI: SidebarInfoSubgroupTemplate = { // 2025-06-11
  text: "The Micro-Frontend Architecture Handbook",
  collapsible: true,
  icon: 'fa-brands fa-linux',
  subPath: 'get-linux-system-info-through-cli',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_NESTJS_HANDBOOK_LEARN_TO_USE_NEST_WITH_CODE_EXAMPLES: SidebarInfoSubgroupTemplate = { // 2025-06-14
  text: "The NestJS Handbook - Learn to Use Nest with Code Examples",
  collapsible: true,
  icon: 'iconfont icon-nestjs',
  subPath: 'the-nestjs-handbook-learn-to-use-nest-with-code-examples',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_REALTIME_CHAT_APP_WITH_ANGULAR_20_AND_SUPABASE: SidebarInfoSubgroupTemplate = { // 2025-06-17
  text: "How to Build a Realtime Chat Application with Angular 20 and Supabase",
  collapsible: true,
  icon: 'fa-brands fa-angular',
  subPath: 'how-to-build-a-realtime-chat-app-with-angular-20-and-supabase',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-06-17
  text: "How to Debug CI/CD Pipelines: A Handbook on Troubleshooting with Observability Tools",
  collapsible: true,
  icon: 'fa-brands fa-docker',
  subPath: 'how-to-debug-cicd-pipelines-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_LOGIC_PHILOSOPHY_AND_SCIENCE_OF_SOFTWARE_TESTING_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-06-18
  text: "How to Debug CI/CD Pipelines: A Handbook on Troubleshooting with Observability Tools",
  collapsible: true,
  icon: 'fa-brands fa-docker',
  subPath: 'the-logic-philosophy-and-science-of-software-testing-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_DATA_COMMUNICATION_AND_NETWORKING_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-06-19
  text: "The Data Communication and Networking Handbook",
  collapsible: true,
  icon: 'fas fa-computer',
  subPath: 'the-data-communication-and-networking-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const IMPLEMENT_A_SERVICE_WORKER_WITH_WORKBOX_IN_A_PWA: SidebarInfoSubgroupTemplate = { // 2025-06-23
  text: "How to Implement a Service Worker with WorkBox in a Progressive Web App",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'implement-a-service-worker-with-workbox-in-a-pwa',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const KUBERNETES_NETWORKING_TUTORIAL_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-06-24
  text: "Kubernetes Networking Tutorial: A Guide for Developers",
  collapsible: true,
  icon: 'iconfont icon-k8s',
  subPath: 'kubernetes-networking-tutorial-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const LEARN_EMBEDDED_SYSTEMS_FIRMWARE_BASICS_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2025-06-24
  text: "Learn Embedded Systems Firmware Basics - A Handbook for Developers",
  collapsible: true,
  icon: 'iconfont icon-c',
  subPath: 'learn-embedded-systems-firmware-basics-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_CUSTOM_MCP_SERVER_WITH_TYPESCRIPT_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-06-26
  text: "How to Build a Custom MCP Server with TypeScript - A Handbook for Developers",
  collapsible: true,
  icon: 'iconfont icon-typescript',
  subPath: 'how-to-build-a-custom-mcp-server-with-typescript-a-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const WHEN_TO_USE_ASYNCAWAIT_VS_PROMISES_IN_JAVASCRIPT: SidebarInfoSubgroupTemplate = { // 2025-07-02
  text: "When to Use Async/Await vs Promises in JavaScript",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'when-to-use-asyncawait-vs-promises-in-javascript',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_PRODUCTION_READY_FULL_STACK_APPS_WITH_THE_MERN_STACK: SidebarInfoSubgroupTemplate = { // 2025-07-07
  text: "How to Build Production-Ready Full Stack Apps with the MERN Stack",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'how-to-build-production-ready-full-stack-apps-with-the-mern-stack',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_THE_THIS_KEYWORD_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2025-07-10
  text: "How to Use the “this” Keyword in JavaScript: A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-to-use-the-this-keyword-in-javascript-a-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_TELEHEALTH_APP_USING_STREAM_VIDEO_AND_CHAT_SDK_IN_REACT: SidebarInfoSubgroupTemplate = { // 2025-07-19
  text: "How to Use the “this” Keyword in JavaScript: A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'how-to-build-a-telehealth-app-using-stream-video-and-chat-sdk-in-react',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_INTEGRATE_FIREBASE_INTO_YOUR_FLUTTER_APPLICATIONS_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-07-25
  text: "How to Integrate Firebase into Your Flutter Applications: A Handbook for Developers",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-integrate-firebase-into-your-flutter-applications-a-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const SHARED_STATE_COMPLEXITY_IN_REACT_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-08-01
  text: "Shared State Complexity in React - A Complete Handbook for Developers",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'shared-state-complexity-in-react-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const AI_IN_FINANCE_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-08-02
  text: "AI in Finance: Transforming Investments and Banking in the Digital Age",
  collapsible: true,
  icon: 'fas fa-brain',
  subPath: 'ai-in-finance-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_NEXTJS_15_STREAMING_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-08-07
  text: "The Next.js 15 Streaming Handbook — SSR, React Suspense, and Loading Skeleton",
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'the-nextjs-15-streaming-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const GET_STARTED_WITH_ASPNET_CORE_AND_GRPC_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-08-13
  text: "How to Get Started with ASP.NET Core and gRPC: A Handbook for Developers",
  collapsible: true,
  icon: 'iconfont icon-csharp',
  subPath: 'get-started-with-aspnet-core-and-grpc-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_DESIGN_STRUCTURED_DATABASE_SYSTEMS_USING_SQL_FULL_BOOK: SidebarInfoSubgroupTemplate = { // 2025-08-14
  text: "How to Design Structured Database Systems Using SQL [Full Book]",
  collapsible: true,
  icon: 'iconfont icon-postgresql',
  subPath: 'how-to-design-structured-database-systems-using-sql-full-book',
  children: [
    'README',
    'the-role-of-data-in-todays-digital-world',
    'chapter-1-what-is-data',
    'chapter-2-what-is-a-database',
    'chapter-3-data-management-models-and-technologies',
    'chapter-4-database-design',
    'chapter-5-relational-model-structured-data',
    'chapter-6-relational-schema-diagram',
    'chapter-7-normalization',
    'chapter-8-query-languages',
    'chapter-9-sql-structured-query-language',
    'chapter-10-database-design-process-example',
    'chapter-11-example-queries',
  ]
}

const HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE: SidebarInfoSubgroupTemplate = { // 2025-08-14
  text: "How to Build a Machine Learning System on Serverless Architecture",
  collapsible: true,
  icon: 'fas fa-pen-ruler',
  subPath: 'how-to-build-a-machine-learning-system-on-serverless-architecture',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-09-03
  text: "How to Become an Expert in AI-Assisted Coding – A Handbook for Developers",
  collapsible: true,
  icon: 'fas fa-language',
  subPath: 'how-to-become-an-expert-in-ai-assisted-coding-a-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_WORK_WITH_COLLECTIONS_IN_GO_USING_THE_STANDARD_LIBRARY_HELPERS: SidebarInfoSubgroupTemplate = { // 2025-09-13
  text: "How to Work with Collections in Go Using the Standard Library Helpers",
  collapsible: true,
  icon: 'fa-brands fa-golang',
  subPath: 'how-to-work-with-collections-in-go-using-the-standard-library-helpers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_DEPENDENCY_INJECTION_IN_GO: SidebarInfoSubgroupTemplate = { // 2025-09-13
  text: "How to Implement Dependency Injection in Go - Explained with Code Examples",
  collapsible: true,
  icon: 'fa-brands fa-golang',
  subPath: 'how-to-use-dependency-injection-in-go',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_AN_AI_CODING_AGENT_WITH_PYTHON_AND_GEMINI: SidebarInfoSubgroupTemplate = { // 2025-10-03
  text: "How to Build an AI Coding Agent with Python and Gemini",
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'build-an-ai-coding-agent-with-python-and-gemini',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_A_CUSTOM_AI_CHAT_APPLICATION_WITH_NEXTJS: SidebarInfoSubgroupTemplate = { // 2025-10-07
  text: "How to Build an AI Coding Agent with Python and Gemini",
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'build-a-custom-ai-chat-application-with-nextjs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_AN_ADAPTIVE_TIC_TAC_TOE_AI_WITH_REINFORCEMENT_LEARNING_IN_JAVASCRIPT: SidebarInfoSubgroupTemplate = { // 2025-10-08
  text: "How to Build an Adaptive Tic-Tac-Toe AI with Reinforcement Learning in JavaScript",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-to-build-an-adaptive-tic-tac-toe-ai-with-reinforcement-learning-in-javascript',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_CREATE_KUBERNETES_CLUSTER_AND_SECURITY_GROUPS_FOR_PODS_IN_AWS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-10-16
  text: "How to Create Kubernetes Cluster and Security Groups for Pods in AWS [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-k8s',
  subPath: 'how-to-create-kubernetes-cluster-and-security-groups-for-pods-in-aws-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE: SidebarInfoSubgroupTemplate = { // 2025-10-16
  text: "How to Build End-to-End Machine Learning Lineage",
  collapsible: true,
  icon: 'iconfont icon-dvc',
  subPath: 'how-to-build-end-to-end-machine-learning-lineage',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_SCALABLE_AND_PERFORMANT_FLUTTER_APPLICATIONS_A_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2025-10-23
  text: "How to Build Scalable and Performant Flutter Applications: A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-scalable-and-performant-flutter-applications-a-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_TO_DO_LIST_MCP_SERVER_USING_TYPESCRIPT: SidebarInfoSubgroupTemplate = { // 2025-10-23
  text: "How to Build a To-Do List MCP Server Using TypeScript – with Auth, Database, and Billing",
  collapsible: true,
  icon: 'iconfont icon-expressjs',
  subPath: 'how-to-build-a-to-do-list-mcp-server-using-typescript',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const REACT_HANDBOOK_FOR_BEGINNERS_LEARN_JSX_HOOKS_RENDERING: SidebarInfoSubgroupTemplate = { // 2025-10-23
  text: "How to Build a To-Do List MCP Server Using TypeScript – with Auth, Database, and Billing",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'react-handbook-for-beginners-learn-jsx-hooks-rendering',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_IMPLEMENT_MULTI_THREADING_IN_NODEJS_WITH_WORKER_THREADS_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-10-25
  text: "How to Implement Multi-Threading in Node.js With Worker Threads [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-expressjs',
  subPath: 'how-to-implement-multi-threading-in-nodejs-with-worker-threads-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const EVENT_BASED_ARCHITECTURES_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2025-10-25
  text: "Event-Based Architectures in JavaScript: A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'event-based-architectures-in-javascript-a-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_I_BUILT_A_MAKATON_AI_COMPANION_USING_GEMINI_NANO_AND_THE_GEMINI_API: SidebarInfoSubgroupTemplate = { // 2025-11-08
  text: "How I Built a Makaton AI Companion Using Gemini Nano and the Gemini API",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-i-built-a-makaton-ai-companion-using-gemini-nano-and-the-gemini-api',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const SYSTEM_DESIGN_PATTERNS_IN_ANDROID_BLUETOOTH_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-11-14
  text: "System Design Patterns in Android Bluetooth [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-android',
  subPath: 'system-design-patterns-in-android-bluetooth-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_TO_DOCKER_WITH_NODEJS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-11-19
  text: "How to Use to Docker with Node.js: A Handbook for Developers",
  collapsible: true,
  icon: 'fa-brands fa-docker',
  subPath: 'how-to-use-to-docker-with-nodejs-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_NLP_TECHNIQUES_AND_TOOLS_IN_YOUR_PROJECTS_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-11-22
  text: "How to Use NLP Techniques and Tools in Your Projects [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-docker',
  subPath: 'how-to-use-nlp-techniques-and-tools-in-your-projects-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_CLOSURES_WORK_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-11-26
  text: "How Closures Work in JavaScript: A Handbook for Developers",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-closures-work-in-javascript-a-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const DEPLOY_YOUR_OWN_COCKROACH_DB_INSTANCE_ON_KUBERNETES_FULL_BOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2025-11-26
  text: "How to Deploy Your Own Cockroach DB  Instance on Kubernetes [Full Book for Devs]",
  collapsible: true,
  icon: 'iconfont icon-cockroach-db',
  subPath: 'deploy-your-own-cockroach-db-instance-on-kubernetes-full-book-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THEMING_AND_CUSTOMIZATION_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2025-11-27
  text: "Theming and Customization in Flutter: A Handbook for Developers",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'theming-and-customization-in-flutter-a-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_AN_ADMIN_DASHBOARD_WITH_SHADCNUI_AND_TANSTACK_START: SidebarInfoSubgroupTemplate = { // 2025-12-04
  text: "How to Build an Admin Dashboard with shadcn/ui and TanStack Start",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'build-an-admin-dashboard-with-shadcnui-and-tanstack-start',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const LEARN_HOW_TO_USE_GIT_AND_GITHUB_A_BEGINNER_FRIENDLY_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2025-12-04
  text: "How to Build an Admin Dashboard with shadcn/ui and TanStack Start",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'learn-how-to-use-git-and-github-a-beginner-friendly-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_MATH_BEHIND_ARTIFICIAL_INTELLIGENCE_BOOK: SidebarInfoSubgroupTemplate = { // 2026-01-07
  text: "The Math Behind Artificial Intelligence: A Guide to AI Foundations [Full Book]",
  collapsible: true,
  icon: 'fas fa-square-root-variable',
  subPath: 'the-math-behind-artificial-intelligence-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_LOCAL_FIRST_CLI_FINANCIAL_TRACKER_WITH_RUST: SidebarInfoSubgroupTemplate = { // 2026-01-10
  text: "How to Build a Local-First CLI Financial Tracker with Rust [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-rust',
  subPath: 'how-to-build-a-local-first-cli-financial-tracker-with-rust',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const STOP_MANAGING_KAFKA_MANUALLY_A_GUIDE_TO_KAFKA_UI_AND_CRUISE_CONTROL: SidebarInfoSubgroupTemplate = { // 2026-01-15
  text: "Why You Should Stop Managing Kafka Manually – A Guide to Kafka UI and Cruise Control",
  collapsible: true,
  icon: 'fa-brands fa-docker',
  subPath: 'stop-managing-kafka-manually-a-guide-to-kafka-ui-and-cruise-control',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_A_PAYROLL_SYSTEM_WITH_EXPRESS_AND_MONNIFY_USING_BACKGROUND_JOBS: SidebarInfoSubgroupTemplate = { // 2026-01-15
  text: "How to Build a Payroll System with Express and Monnify Using Background Jobs",
  collapsible: true,
  icon: 'iconfont icon-expressjs',
  subPath: 'build-a-payroll-system-with-express-and-monnify-using-background-jobs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_EXECUTION_CONTEXT_WORKS_IN_JAVASCRIPT_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-01-21
  text: "How Execution Context Works in JavaScript – A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'how-execution-context-works-in-javascript-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_AN_AI_POWERED_RAG_SEARCH_APPLICATION_WITH_NEXTJS_SUPABASE_AND_OPENAI: SidebarInfoSubgroupTemplate = { // 2026-01-28
  text: "How to Build an AI-Powered RAG Search Application with Next.js, Supabase, and OpenAI",
  collapsible: true,
  icon: 'iconfont icon-supabase',
  subPath: 'how-to-build-an-ai-powered-rag-search-application-with-nextjs-supabase-and-openai',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}
const HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS: SidebarInfoSubgroupTemplate = { // 2026-01-31
  text: "How to Go From Hello World to Building Real World Applications",
  collapsible: true,
  icon: 'iconfont icon-fastapi',
  subPath: 'how-to-go-from-hello-world-to-building-real-world-applications',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_PRODUCTION_READY_FEATURE_FLAG_SYSTEM_WITH_NEXTJS_AND_SUPABASE: SidebarInfoSubgroupTemplate = { // 2026-02-06
  text: "How to Build a Production-Ready Feature Flag System with Next.js and Supabase",
  collapsible: true,
  icon: 'iconfont icon-nextjs',
  subPath: 'how-to-build-a-production-ready-feature-flag-system-with-nextjs-and-supabase',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_OPTIMIZE_PYSPARK_JOBS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-02-06
  text: "How to Build a Production-Ready Feature Flag System with Next.js and Supabase",
  collapsible: true,
  icon: 'iconfont icon-pyspark',
  subPath: 'how-to-optimize-pyspark-jobs-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_PRODUCTION_GRADE_DISTRIBUTED_CHATROOM_IN_GO_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-02-14
  text: "How to Build a Production-Ready Feature Flag System with Next.js and Supabase",
  collapsible: true,
  icon: 'iconfont icon-pyspark',
  subPath: 'how-to-build-a-production-grade-distributed-chatroom-in-go-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const PRODUCT_LED_RESEARCH_A_PRACTICAL_GUIDE_FOR_RANDD_LEADERS_FULL_BOOK: SidebarInfoSubgroupTemplate = { // 2026-02-19
  text: "How to Build a Production-Ready Feature Flag System with Next.js and Supabase",
  collapsible: true,
  icon: 'fas fa-computer',
  subPath: 'product-led-research-a-practical-guide-for-randd-leaders-full-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_ULTIMATE_WEB_DEVELOPER_JOB_SEARCH_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-02-26
  text: "The Ultimate Web Developer Job Search Handbook",
  collapsible: true,
  icon: 'fas fa-user-tie',
  subPath: 'the-ultimate-web-developer-job-search-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_MCP_SERVERS_FOR_YOUR_INTERNAL_DATA: SidebarInfoSubgroupTemplate = { // 2026-03-05
  text: "How to Build MCP Servers for Your Internal Data",
  collapsible: true,
  icon: 'iconfont icon-typescript',
  subPath: 'how-to-build-mcp-servers-for-your-internal-data',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_END_TO_END_ML_PLATFORM_LOCALLY_FROM_EXPERIMENT_TRACKING_TO_CICD: SidebarInfoSubgroupTemplate = { // 2026-03-18
  text: "How to Build an End-to-End ML Platform Locally: From Experiment Tracking to CI/CD",
  collapsible: true,
  icon: 'iconfont icon-fastapi',
  subPath: 'build-end-to-end-ml-platform-locally-from-experiment-tracking-to-cicd',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_PRODUCTION_READY_FLUTTER_CI_CD_PIPELINE_WITH_GITHUB_ACTIONS_QUALITY_GATES_ENVIRONMENTS_AND_STORE_DEPLOYMENT: SidebarInfoSubgroupTemplate = { // 2026-03-19
  text: "How to Build a Production-Ready Flutter CI/CD Pipeline with GitHub Actions: Quality Gates, Environments, and Store Deployment",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-a-production-ready-flutter-ci-cd-pipeline-with-github-actions-quality-gates-environments-and-store-deployment',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_SECURE_A_KUBERNETES_CLUSTER_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-03-26
  text: "How to Secure a Kubernetes Cluster: RBAC, Pod Hardening, and Runtime Protection",
  collapsible: true,
  icon: 'iconfont icon-k8s',
  subPath: 'how-to-secure-a-kubernetes-cluster-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const CLAUDE_CODE_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-03-26
  text: "The Claude Code Handbook: A Professional Introduction to Building with AI-Assisted Development",
  collapsible: true,
  icon: 'iconfont icon-claude',
  subPath: 'claude-code-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const AI_IN_HEALTHCARE_HANDBOOK_INTELLIGENT_CARE_FROM_LAB_TO_CLINIC: SidebarInfoSubgroupTemplate = { // 2026-03-27
  text: "The AI in Healthcare Handbook: Intelligent Care from Lab to Clinic",
  collapsible: true,
  icon: 'fas fa-brain',
  subPath: 'ai-in-healthcare-handbook-intelligent-care-from-lab-to-clinic',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2026-04-01
  text: "How to Build AI-Powered Flutter Applications with Genkit Dart – Full Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-ai-powered-flutter-applications-with-genkit-dart-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const FULL_STACK_SAAS_TANSTACK_START_ELYSIA_NEON: SidebarInfoSubgroupTemplate = { // 2026-04-03
  text: "How to Build a Full-Stack SaaS App with TanStack Start, Elysia, and Neon",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'full-stack-saas-tanstack-start-elysia-neon',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_AND_DEPLOY_A_FITNESS_TRACKER_USING_PYTHON_DJANGO_AND_PYTHONANYWHERE: SidebarInfoSubgroupTemplate = { // 2026-04-04
  text: "How to Build and Deploy a Fitness Tracker Using Python Django and PythonAnywhere - A Beginner Friendly Guide",
  collapsible: true,
  icon: 'iconfont icon-django',
  subPath: 'build-and-deploy-a-fitness-tracker-using-python-django-and-pythonanywhere',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_GRAPHQL_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS: SidebarInfoSubgroupTemplate = { // 2026-04-06
  text: "How to Use GraphQL in Flutter: A Handbook for Developers",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-use-graphql-in-flutter-a-handbook-for-developers',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_BLUETOOTH_LE_AUDIO_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-04-09
  text: "The Bluetooth LE Audio Handbook: From “Why Does My Call Sound Like a Tin Can?” to AOSP Implementation",
  collapsible: true,
  icon: 'fa-brands fa-android',
  subPath: 'the-bluetooth-le-audio-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_MIXINS_IN_FLUTTER_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-04-14
  text: "How to Use Mixins in Flutter [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-use-mixins-in-flutter-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_AI_GOVERNANCE_HANDBOOK_BUILD_RESPONSIBLE_AI_SYSTEMS: SidebarInfoSubgroupTemplate = { // 2026-04-14
  text: "The AI Governance Handbook: How to Build Responsible AI Systems That Actually Ship",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'the-ai-governance-handbook-build-responsible-ai-systems',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_YOUR_OWN_LANGUAGE_SPECIFIC_LLM_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-04-25
  text: "The AI Governance Handbook: How to Build Responsible AI Systems That Actually Ship",
  collapsible: true,
  icon: 'fas fa-language',
  subPath: 'how-to-build-your-own-language-specific-llm-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK: SidebarInfoSubgroupTemplate = { // 2026-04-30
  text: "How to Build a Multi-Agent AI System with LangGraph, MCP, and A2A [Full Book]",
  collapsible: true,
  icon: 'iconfont icon-mcp',
  subPath: 'how-to-build-a-multi-agent-ai-system-with-langgraph-mcp-and-a2a-full-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_MARKET_RESEARCH_COPILOT_WITH_MCP_AND_PYTHON_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-05-07
  text: "How to Build a Market Research Copilot with MCP and Python [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'how-to-build-a-market-research-copilot-with-mcp-and-python-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const QURT_THE_REAL_TIME_OS_INSIDE_YOUR_PHONE_S_PROCESSOR_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-05-07
  text: "QuRT: The Real-Time OS Inside Your Phone's Processor [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-c',
  subPath: 'qurt-the-real-time-os-inside-your-phone-s-processor-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_SCONS_TO_BUILD_SOFTWARE_PROJECTS_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-05-08
  text: "How to Use SCons to Build Software Projects [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-c',
  subPath: 'how-to-use-scons-to-build-software-projects-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const SAAS_PAYMENT_FLOW_STRIPE_WEBHOOKS_EMAIL: SidebarInfoSubgroupTemplate = { // 2026-05-09
  text: "How to Build a Complete SaaS Payment Flow with Stripe, Webhooks, and Email Notifications",
  collapsible: true,
  icon: 'iconfont icon-c',
  subPath: 'saas-payment-flow-stripe-webhooks-email',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const LEARN_COMMAND_LINE_INTERFACE_CLI_DEVELOPMENT_WITH_DART_FROM_ZERO_TO_A_FULLY_PUBLISHED_DEVELOPER_TOOL: SidebarInfoSubgroupTemplate = { // 2026-05-09
  text: "Learn Command Line Interface (CLI) Development with Dart: From Zero to a Fully Published Developer Tool",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'learn-command-line-interface-cli-development-with-dart-from-zero-to-a-fully-published-developer-tool',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_CODEX_HANDBOOK_A_PRACTICAL_GUIDE_TO_OPENAI_S_CODING_PLATFORM: SidebarInfoSubgroupTemplate = { // 2026-05-09
  text: "The Codex Handbook: A Practical Guide to OpenAI's Coding Platform",
  collapsible: true,
  icon: 'iconfont icon-openai',
  subPath: 'the-codex-handbook-a-practical-guide-to-openai-s-coding-platform',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_DEVELOP_CHROME_EXTENSIONS_USING_PLASMO_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-05-12
  text: "How to Develop Chrome Extensions using Plasmo [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-chrome',
  subPath: 'how-to-develop-chrome-extensions-using-plasmo-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_PRODUCTION_READY_AI_FEATURES_WITH_FLUTTER_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2026-05-12
  text: "How to Build Production-Ready AI Features with Flutter [Full Handbook for Devs]",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-production-ready-ai-features-with-flutter-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_SOFTWARE_FACTORY_WITH_CLAUDE_CODE: SidebarInfoSubgroupTemplate = { // 2026-05-22
  text: "How to Build a Software Factory with Claude Code: From Vibe Coding to Agentic Development",
  collapsible: true,
  icon: 'iconfont icon-claude',
  subPath: 'how-to-build-software-factory-with-claude-code',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_DART_CLOUD_FUNCTIONS_AND_THE_FIREBASE_ADMIN_SDK: SidebarInfoSubgroupTemplate = { // 2026-05-23
  text: "How to Build Production-Ready AI Features with Flutter [Full Handbook for Devs]",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-use-dart-cloud-functions-and-the-firebase-admin-sdk',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_AND_SHIP_PRODUCTION_REST_APIS_WITH_DART_AND_SHELF: SidebarInfoSubgroupTemplate = { // 2026-06-01
  text: "From Flutter to Backend: How to Build and Ship Production REST APIs with Dart and Shelf",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-and-ship-production-rest-apis-with-dart-and-shelf',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_BLUETOOTH_APPLICATIONS_WITH_ZEPHYR_OS_A_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2026-06-02
  text: "How to Build Bluetooth Applications with Zephyr OS: A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-bluetooth-applications-with-zephyr-os-a-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_PRODUCTION_GRADE_REST_APIS_WITH_DART_AND_DART_FROG: SidebarInfoSubgroupTemplate = { // 2026-06-02
  text: "From Flutter to Backend: How to Build Production-Grade REST APIs with Dart and Dart Frog",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-build-production-grade-rest-apis-with-dart-and-dart-frog',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_AN_AI_POWERED_LOCAL_FIRST_CHROME_EXTENSION: SidebarInfoSubgroupTemplate = { // 2026-06-20
  text: "How to Build an AI-Powered, Local-First Chrome Extension That Turns Your Browsing History into an Intent Map",
  collapsible: true,
  icon: 'fa-brands fa-chrome',
  subPath: 'how-to-build-an-ai-powered-local-first-chrome-extension',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_DART_DOT_SHORTHANDS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-06-26
  text: "How to Use Dart Dot Shorthands: A Handbook for Devs",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-use-dart-dot-shorthands-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP: SidebarInfoSubgroupTemplate = { // 2026-07-10
  text: "How to Use Dart Dot Shorthands: A Handbook for Devs",
  collapsible: true,
  icon: 'iconfont icon-mcp',
  subPath: 'how-to-build-your-own-mcp-server-and-publish-your-chatgpt-app',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const REACT_NATIVE_LIVE_ACTIVITIES_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-07-15
  text: "The React Native Live Activities Handbook: How to Build iOS Live Activities and Android 16 Live Updates",
  collapsible: true,
  icon: 'fa-brands fa-react',
  subPath: 'react-native-live-activities-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const REMOTE_PROCEDURE_CALLS_PROTOCOL_BUFFERS_AND_MODERN_DISTRIBUTED_SYSTEMS_COMMUNICATION: SidebarInfoSubgroupTemplate = { // 2026-07-23
  text: "From RPC to gRPC: Understanding Remote Procedure Calls, Protocol Buffers, and Modern Distributed Systems Communication",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'remote-procedure-calls-protocol-buffers-and-modern-distributed-systems-communication',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_ETL_PIPELINE_HANDBOOK_HOW_TO_BUILD_A_PRODUCTION_GRADE_PIPELINE_IN_PYTHON: SidebarInfoSubgroupTemplate = { // 2026-07-28
  text: "The ETL Pipeline Handbook: How to Build a Production-Grade Pipeline in Python",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'the-etl-pipeline-handbook-how-to-build-a-production-grade-pipeline-in-python',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_PRODUCTION_READY_DEVSECOPS_PLATFORM_FROM_HOMELAB_TO_AWS_FULL_BOOK: SidebarInfoSubgroupTemplate = { // 2026-07-28
  text: "How to Build a Production-Ready DevSecOps Platform from Homelab to AWS [Full Book]",
  collapsible: true,
  icon: 'iconfont icon-k8s',
  subPath: 'how-to-build-a-production-ready-devsecops-platform-from-homelab-to-aws-full-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const CSRF_FROM_SCRATCH_BROWSER_MECHANICS_ATTACKS_AND_SPRING_SECURITY_IMPLEMENTATION_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-08-07
  text: "CSRF from Scratch: Browser Mechanics, Attacks, and Spring Security Implementation [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-spring',
  subPath: 'csrf-from-scratch--mechanics-attacks-and-spring-security-implementation-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_TEST_AI_FEATURES_IN_FLUTTER_FULL_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-08-08
  text: "How to Test AI Features in Flutter [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-test-ai-features-in-flutter-full-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const AI_EVALUATION_ENGINEERING_BUILD_A_PRODUCTION_GRADE_LLM_EVALUATION_PLATFORM_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-08-11
  text: "AI Evaluation Engineering: Build a Production-Grade LLM Evaluation Platform from Scratch [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-fastapi',
  subPath: 'ai-evaluation-engineering-build-a-production-grade-llm-evaluation-platform-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_A_MULTI_AGENT_TRADING_RESEARCH_SYSTEM_WITH_LANGCHAIN_DEEP_AGENTS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-08-15
  text: "How to Build a Multi-Agent Trading Research System with LangChain Deep Agents [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'build-a-multi-agent-trading-research-system-with-langchain-deep-agents-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_BASIC_DISCORD_BOT_WITH_PYTHON: SidebarInfoSubgroupTemplate = { // 2026-08-15
  text: "How to Build a Basic Discord Storytelling, Chat, and Mental Wellness Bot with Python",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'how-to-build-a-basic-discord-bot-with-python',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_KNOWLEDGE_GRAPH_WITH_PYTHON_AND_NEO4J_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-08-21
  text: "How to Build a Knowledge Graph with Python and Neo4j [Full Handbook]",
  collapsible: true,
  icon: 'fa-brands fa-python',
  subPath: 'how-to-build-a-knowledge-graph-with-python-and-neo4j-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const AI_AGENT_ENGINEERS_GUIDE_60_PATTERNS_FOR_BUILDING_AUTONOMOUS_SYSTEMS_BOOK: SidebarInfoSubgroupTemplate = { // 2026-08-21
  text: "How to Build a Knowledge Graph with Python and Neo4j [Full Handbook]",
  collapsible: true,
  icon: 'iconfont icon-fastapi',
  subPath: 'ai-agent-engineers-guide-60-patterns-for-building-autonomous-systems-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_SANITIZERS_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-08-22
  text: "The Sanitizers Handbook: Memory, Initialization, and Races",
  collapsible: true,
  icon: 'iconfont icon-cpp',
  subPath: 'the-sanitizers-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const NEURAL_NETWORKS_EXPLAINED_SIMPLY_IN_PYTHON: SidebarInfoSubgroupTemplate = { // 2026-08-22
  text: "Neural Networks Explained: What They Are and How to Build One in Python",
  collapsible: true,
  icon: 'iconfont icon-numpy',
  subPath: 'neural-networks-explained-simply-in-python',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const UNDERSTANDING_DATA_MANAGEMENT_WITH_A_REAL_WORLD_USE_CASE_BOOK: SidebarInfoSubgroupTemplate = { // 2026-08-26
  text: "From Data to Value: Understanding Data Management Through a Real World Use Case [Full Book]",
  collapsible: true,
  icon: 'fas fa-database',
  subPath: 'understanding-data-management-with-a-real-world-use-case-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_A_MARKET_TIME_MACHINE_REPLAY_TRADING_SESSIONS_WITH_PYTHON_AND_WEBSOCKETS: SidebarInfoSubgroupTemplate = { // 2026-08-27
  text: "Build a Market Time Machine: Replay Trading Sessions with Python and WebSockets",
  collapsible: true,
  icon: 'iconfont icon-fastapi',
  subPath: 'build-a-market-time-machine-replay-trading-sessions-with-python-and-websockets',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_AN_AI_ANALYSIS_AGENT: SidebarInfoSubgroupTemplate = { // 2026-09-02
  text: "How to Build an AI File Analysis Agent with Python",
  collapsible: true,
  icon: 'iconfont icon-openai',
  subPath: 'build-an-ai-analysis-agent',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_SKILLS_IN_AGENTIC_FLUTTER_DEVELOPMENT_A_HANDBOOK_FOR_DEVS: SidebarInfoSubgroupTemplate = { // 2026-09-03
  text: "How to Build an AI File Analysis Agent with Python",
  collapsible: true,
  icon: 'fa-brands fa-dart-lang',
  subPath: 'how-to-use-skills-in-agentic-flutter-development-a-handbook-for-devs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_DESIGN_PATTERNS_HANDBOOK_LEARN_POPULAR_DESIGN_PATTERNS_WITH_C_CODE_EXAMPLES: SidebarInfoSubgroupTemplate = { // 2026-09-08
  text: "The Design Patterns Handbook: Learn Popular Design Patterns with C# Code Examples",
  collapsible: true,
  icon: 'fas fa-pen-ruler',
  subPath: 'the-design-patterns-handbook-learn-popular-design-patterns-with-c-code-examples',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_USE_GRADIO_WITH_PYTHON_BEGINNER_TO_ADVANCED_BOOK: SidebarInfoSubgroupTemplate = { // 2026-09-10
  text: "The Design Patterns Handbook: Learn Popular Design Patterns with C# Code Examples",
  collapsible: true,
  icon: 'iconfont icon-gradio',
  subPath: 'how-to-use-gradio-with-python-beginner-to-advanced-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_GRAPHRAG_SYSTEM_WITH_PYTHON_NEO4J_AND_SERVICENOW: SidebarInfoSubgroupTemplate = { // 2026-09-20
  text: "How to Build a GraphRAG System with Python, Neo4j and ServiceNow [Full Book]",
  collapsible: true,
  icon: 'iconfont icon-gradio',
  subPath: 'how-to-build-a-graphrag-system-with-python-neo4j-and-servicenow',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const NODEJS_AND_EXPRESSJS_HANDBOOK_FOR_BEGINNERS: SidebarInfoSubgroupTemplate = { // 2026-10-01
  text: "The Node.js and Express.js Handbook for Beginners – Servers, Routes, Routers, and Views Explained",
  collapsible: true,
  icon: 'iconfont icon-gradio',
  subPath: 'nodejs-and-expressjs-handbook-for-beginners',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const THE_STATE_OF_AI_AND_SOFTWARE_ENGINEERING_BOOK: SidebarInfoSubgroupTemplate = { // 2026-10-12
  text: "The State of AI and Software Engineering: Code is Cheaper but Expertise are More Valuable [Full Book]",
  collapsible: true,
  icon: 'fas fa-brain',
  subPath: 'the-state-of-ai-and-software-engineering-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const DISASTER_SIMULATION_REAL_MAP_MAPBOX_THREE_JS: SidebarInfoSubgroupTemplate = { // 2026-10-15
  text: "How to Build Disaster Simulations on a Real Map: Animated Canvas Layers and Collapsing 3D Buildings with Mapbox GL JS and Three.js",
  collapsible: true,
  icon: 'iconfont icon-threejs',
  subPath: 'disaster-simulation-real-map-mapbox-three-js',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_EPHEMERAL_PR_PREVIEW_ENVIRONMENTS_ON_GKE_WITH_GITHUB_ACTIONS_INGRESS_AUTOMATIC_TLS: SidebarInfoSubgroupTemplate = { // 2026-10-15
  text: "How to Build Ephemeral PR Preview Environments on GKE with GitHub Actions, Ingress, and Automatic TLS",
  collapsible: true,
  icon: 'iconfont icon-gcp',
  subPath: 'build-ephemeral-pr-preview-environments-on-gke-with-github-actions-ingress-automatic-tls',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const AGENTIC_AI_RELIABILITY_BOOK_BUILD_A_TESTING_HARNESS: SidebarInfoSubgroupTemplate = { // 2026-10-17
  text: "Agentic AI Reliability: Build a Testing Harness for Tool Use, Guardrails, Loops, & Workflow Outcomes [Full Book]",
  collapsible: true,
  icon: 'fas fa-language',
  subPath: 'agentic-ai-reliability-book-build-a-testing-harness',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK: SidebarInfoSubgroupTemplate = { // 2026-10-17
  text: "How to Migrate an Application from AWS to GKE [Full Book]",
  collapsible: true,
  icon: 'iconfont icon-gcp',
  subPath: 'how-to-migrate-an-application-from-aws-to-gke-full-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_PUBLISH_NATIVE_ANDROID_APP_FROM_JETPACK_COMPOSE_TO_GOOGLE_PLAY_STORE_HANDBOOK: SidebarInfoSubgroupTemplate = { // 2026-10-19
  text: "How to Build and Publish a Native Android App in 2026: From Jetpack Compose to the Google Play Store",
  collapsible: true,
  icon: 'fa-brands fa-android',
  subPath: 'build-publish-native-android-app-from-jetpack-compose-to-google-play-store-handbook',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const PYTHON_IN_MARKETING_A_PRACTICAL_BOOK: SidebarInfoSubgroupTemplate = { // 2026-10-30
  text: "Python in Marketing: A Practical Guide to Marketing Analytics, Automation, and Data-Driven Growth [Full Book]",
  collapsible: true,
  icon: 'iconfont icon-pandas',
  subPath: 'python-in-marketing-a-practical-book',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const BUILD_PDF_STORYBOARD_GENERATOR_JAVASCRIPT: SidebarInfoSubgroupTemplate = { // 2026-11-07
  text: "How to Build a PDF Storyboard Generator Using JavaScript",
  collapsible: true,
  icon: 'fa-brands fa-js',
  subPath: 'build-pdf-storyboard-generator-javascript',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const HOW_TO_BUILD_A_PRODUCTION_READY_AUTHENTICATION_AUTHORIZATION_SYSTEM_WITH_ANGULAR_AND_NESTJS: SidebarInfoSubgroupTemplate = { // 2026-11-30
  text: "How to Build a Production-Ready Authentication & Authorization System with Angular and NestJS",
  collapsible: true,
  icon: 'iconfont icon-nestjs',
  subPath: 'how-to-build-a-production-ready-authentication-authorization-system-with-angular-and-nestjs',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const SOCKET_IO_HANDBOOK_BUILD_SCALABLE_REAL_TIME_SYSTEMS_WITH_NODE_JS: SidebarInfoSubgroupTemplate = { // 2026-12-19
  text: "Socket.IO From Fundamentals to Production: Build Scalable Real-Time Systems with Node.js",
  collapsible: true,
  icon: 'fa-brands fa-node',
  subPath: 'socket-io-handbook-build-scalable-real-time-systems-with-node-js',
  children: [
    'README',
    // TODO: 페이지 생성
  ]
}

const Y2026: SidebarYeargroupTemplate = {
  text: '2026',
  collapsible: true,
  children: [
    // END: 2026
    SOCKET_IO_HANDBOOK_BUILD_SCALABLE_REAL_TIME_SYSTEMS_WITH_NODE_JS, // 2026-12-19
    "multi-layered-security-in-aspnet-core", /// 2026-12-19
    "n8n-error-handling-and-retries", // 2026-12-18
    "introducing-contributor-cohorts", // 2026-12-17
    "what-happens-when-rsa-encryption-actually-breaks", // 2026-12-17
    "how-rate-limiting-works-token-bucket-leaky-bucket-and-sliding-window-explained", // 2026-12-16
    "build-a-data-lake-using-s3-glue-and-athena", // 2026-12-15
    "how-to-build-an-ai-agent-with-encryption-and-cryptographic-authorization", // 2026-12-15
    "weight-space-programming-explained", // 2026-12-12
    "build-ai-agents-from-scratch-with-javascript", // 2026-12-10
    "how-to-manage-context-for-long-running-ai-agents", // 2026-12-09
    "material-and-cupertino-decoupling-in-flutter-migrate-without-breaking-dependencies", // 2026-12-09
    "how-to-debug-scroll-driven-animations-with-chrome-devtools-ai-assistance", // 2206-12-09
    "how-to-build-an-agentic-home-network-security-system", // 2026-12-09
    "build-job-search-engine-postgresql-pgvector", // 2026-12-09
    "how-to-build-a-container-runtime-in-go", // 2026-12-08
    "how-to-build-a-retro-dashboard-with-webdatarocks-highcharts-and-pure-css", // 2026-12-07
    "dmarc-rfc-9989-changes", // 2026-12-07
    "how-to-build-an-llm-traffic-aware-ai-inference-platform-on-kubernetes-with-prefix-cache-aware-routing-and-openrouter-fallback", // 2026-12-05
    "build-ios-android-apps-with-claude-code-expo-and-parallel-ai-agents", // 2026-12-05
    "localize-react-app-german-i18next", // 2026-12-04
    "deploy-genkit-apps-on-cloudflare-workers", // 2026-12-04
    "ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent", // 2026-12-04
    "the-math-behind-using-lora-to-fine-tune-llms", // 2026-12-03
    "how-to-use-sqlalchemy-orm-to-work-with-databases-in-python", // 2026-12-03
    "social-engineering-attacks-developers", // 2026-12-02
    "how-to-standardize-healthcare-data-using-omop-cdm-and-pyspark", // 2026-12-02
    "learn-cybersecurity-for-back-end-developers", // 2026-12-02
    "how-to-build-a-secure-password-generator-with-python", // 2206-12-01
    HOW_TO_BUILD_A_PRODUCTION_READY_AUTHENTICATION_AUTHORIZATION_SYSTEM_WITH_ANGULAR_AND_NESTJS, // 2026-11-30
    "how-wearables-can-turn-your-body-into-a-dashboard", // 2026-11-26
    "how-to-deploy-to-amazon-s3-using-gitlab-ci-cd-and-aws-oidc-without-aws-access-keys", // 2026-11-26
    "how-to-set-up-and-customize-light-and-dark-mode-in-shadcn-with-next-js", // 2026-11-25
    "how-phishing-attacks-work", // 2026-11-25
    "pass-the-microsoft-azure-ai-fundamentals-ai-901-certification-exam", // 2026-11-25
    "how-to-use-the-github-cli-with-github-actions", // 2026-11-24
    "how-to-standardize-mlops-reporting-and-evaluation-using-an-open-source-python-package", // 2026-11-2
    "ai-network-firewalls-for-enterprise-security-architecture", // 2026-11-24
    "how-to-write-an-api-migration-guide", // 2026-11-21
    "how-to-generate-synthetic-healthcare-data-using-synthea-a-hands-on-tutorial", // 2026-11-20
    "how-to-scrape-websites-in-python-with-olostep", // 2026-11-20
    "build-pdf-password-protector-javascript", // 2026-11-20
    "learn-data-structures-and-algorithms-in-python-with-visualizations", // 2026-11-19
    "build-nlp-pipeline-python-therapy-notes", // 2026-11-17
    "how-to-build-a-translator-with-chrome-s-built-in-ai", // 2026-11-17
    "build-and-train-a-glm-53-flash-model-from-scratch-with-python", // 2026-11-15
    "speed-up-ci-in-the-age-of-ai-written-code", // 2026-11-13
    "schema-drift-vs-semantic-drift-in-data-pipelines", // 2026-11-13
    "build-image-storyboard-to-pdf-tool-javascript", // 2026-11-13
    "learn-agentic-coding-with-codex-ai-coding-agents", // 2026-11-11
    "how-file-transfer-services-work", // 2026-11-10
    BUILD_PDF_STORYBOARD_GENERATOR_JAVASCRIPT, // 2026-11-07
    "godot-4-roguelike-course-build-a-complete-top-down-action-game", // 2026-11-07
    "how-to-use-shadcn-ui-in-react-native-applications-full-handbook", // 2026-11-06
    "captcha-farm-attack", // 2026-11-05
    "fix-common-technical-seo-issues", // 2026-11-04
    "how-to-automate-docker-image-creation-for-postgres-using-shell", // 2026-11-04
    "freelance-developer-design-studios", // 2026-11-04
    "learn-vector-databases-for-beginners-embeddings-similarity-search-chromadb", // 2026-11-04
    "how-to-detect-financial-fraud-patterns-with-knowledge-graphs-a-production-guide", // 2026-10-30
    "ai-search-visibility", // 2026-10-30
    "learn-real-world-penetration-testing-hands-on-ethical-hacking-crash-course", // 2026-10-30
    "high-speed-decision-pipelines-jev-and-prefill-only-inference-from-scratch", // 2026-10-30
    "build-with-gemini-4-argon-fast-track-api-crash-course", // 2026-10-30
    "secure-your-ai-agents-free-model-context-protocol-mcp-security-course", // 2026-10-30
    PYTHON_IN_MARKETING_A_PRACTICAL_BOOK, // 2026-10-30
    "cloud-service-models-explained-iaas-vs-paas-vs-saas", // 2026-10-30
    "how-to-build-a-command-line-weather-app-with-python", // 2026-10-29
    "how-to-build-passkey-authentication-with-webauthn-next-js-and-nestjs", // 2026-10-28
    "how-to-build-a-simple-data-analyzer-in-python-with-pandas", // 2026-10-27
    "how-noise-cancelling-headphones-work", // 2026-10-26
    "learn-model-context-protocol-mcp-security", // 2026-10-23
    "what-is-model-distillation-a-guide-for-developers", // 2026-10-22
    "diagnose-vite-not-found-npm-ci-container-build", // 2026-10-22
    "build-a-hybrid-search-engine-in-postgresql-bm25-vector-retrieval", // 2026-10-21
    "how-neural-networks-work-why-straight-lines-aren-t-enough", // 2026-10-21
    "how-wearables-can-adapt-when-pregnancy-changes-a-user-s-regular-baseline", // 2026-10-21
    "how-to-build-an-ai-agent-harness-from-scratch-in-typescript", // 2026-10-20 
    "how-to-make-your-coding-agent-check-its-work-in-the-browser", // 2026-10-20
    BUILD_PUBLISH_NATIVE_ANDROID_APP_FROM_JETPACK_COMPOSE_TO_GOOGLE_PLAY_STORE_HANDBOOK, // 2026-10-19
    "detect-operational-drift-before-incident", // 2026-10-19
    "how-to-build-a-website-user-interface-faster-using-ai-prompts", // 2026-10-19
    HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK, // 2026-10-17
    AGENTIC_AI_RELIABILITY_BOOK_BUILD_A_TESTING_HARNESS, // 2026-10-17
    "the-anatomy-of-an-ai-data-center", // 2026-10-16
    "learn-how-to-design-software-systems-like-a-senior-engineer-in-our-new-course", // 2026-10-16
    BUILD_EPHEMERAL_PR_PREVIEW_ENVIRONMENTS_ON_GKE_WITH_GITHUB_ACTIONS_INGRESS_AUTOMATIC_TLS, // 2026-10-15
    "how-to-give-ai-agent-safe-access-internal-api-mcp", // 2026-10-15
    "secure-by-design-engineer-security-into-architecture-before-writing-code", // 2026-10-15
    DISASTER_SIMULATION_REAL_MAP_MAPBOX_THREE_JS, // 2026-10-15
    "how-to-stop-an-ai-agent-from-inventing-nigerian-postcodes", // 2026-10-15
    "how-to-keep-a-file-for-minutes-not-years-on-cloud-run", // 2026-10-14
    THE_STATE_OF_AI_AND_SOFTWARE_ENGINEERING_BOOK, // 2026-10-12
    "what-to-do-when-your-constants-are-someone-else-s-law", // 2026-10-11
    "measure-conformance-operational-specification-execution", // 2026-10-11
    "nextjs-json-ld-structured-data", // 2026-10-11
    "create-scalable-ai-automations-with-n8n", // 2026-10-10
    "master-modern-react-routing-tanstack-router-crash-course", // 2026-10-09
    "how-to-create-system-design-diagrams-using-python", // 2026-10-08
    "build-and-train-a-25m-parameter-llm-from-scratch-on-your-cpu", // 2026-10-08
    "claude-code-in-a-docker-sandbox", // 2026-10-06
    "how-to-encrypt-pii-in-data-pipelines-while-keeping-it-searchable", // 2026-10-06
    "api-authentication-authorization-mechanisms-trade-offs-and-failure-modes", // 2026-10-05
    "how-to-break-the-ai-coding-agent-fix-loop", // 2026-10-05
    "how-to-use-nestjs-observe-an-observability-handbook-for-devs", // 2026-10-05
    "ai-email-deliverability-explained", // 2026-10-05
    "engineering-anatomy-of-api-vulnerabilities-owasp-api-security-top-10", // 2026-10-05
    "how-to-avoid-jni-crashes-by-managing-local-and-global-references-correctly", // 2026-10-04
    "how-to-submit-a-quarterly-update-to-hmrc-making-tax-digital-api", // 2026-10-04
    "separate-operational-intent-from-executor", // 2026-10-04
    "learn-modern-kotlin", // 2026-10-03
    "build-an-ai-support-system-that-automatically-routes-bugs-to-github", // 2026-10-02
    "build-an-ai-support-system-that-automatically-routes-bugs-to-github", // 2026-60-02
    "build-your-own-ai-app-builder-with-next-js-aws-and-sandboxes", // 2026-10-02
    "how-to-add-shadcn-ui-charts-to-nextjs", // 2026-10-02
    "build-and-publish-a-full-stack-mobile-app-with-ai", // 2026-10-02
    "how-to-stop-your-android-app-from-draining-the-battery-with-wake-locks", // 2026-10-01
    "how-to-debug-a-stuck-kubernetes-rollout-with-a-hands-on-lab", // 2026-10-01
    "how-to-build-a-code-graph-in-typescript-using-vs-code-language-apis", // 2026-10-01
    NODEJS_AND_EXPRESSJS_HANDBOOK_FOR_BEGINNERS, // 2026-10-01
    "healthcare-ai-won-t-work-until-you-fix-your-data", // 2026-10-01
    "are-screenless-wearables-better-for-health-tracking", // 2026-10-01
    "css-content-visibility-rendering-performance", // 2026-10-01
    "how-to-build-a-real-time-word-counter-tool-with-html-css-and-javascript", // 2026-09-30
    "how-to-diagnose-and-fix-ai-inference-latency-on-kubernetes", // 2026-09-30
    "python-algorithmic-trading-with-snaptrade-massive-alpaca", // 2026-09-29
    "how-to-build-a-reliable-ai-assistant-with-the-claude-api", // 2026-09-29
    "fullscreen-api-javascript-wake-lock", // 2026-09-29
    "how-orms-still-let-sql-injection-through-and-how-to-close-the-gaps", // 2026-09-29
    "build-an-ai-resume-screening-tool-with-next-js-supabase-and-typesafe-jev", // 2026-09-29
    "how-to-govern-ai-generated-infrastructure-with-policy-as-code-and-opa-full-handbook", // 2026-09-29
    "how-to-level-up-your-portfolio-in-the-ai-era-from-technical-writer-to-developer-educator", // 2026-09-27
    "executable-operational-specifications-software-automation", // 2026-09-25
    "timescaledb-course-postgresql-for-time-series-data", // 2026-09-24
    "unlock-the-power-of-ai-agents-with-the-new-claude-certified-developer-foundations-course", // 2026-09-24
    "build-a-dart-package-analytics-tool-with-the-pub-dev-api", // 2026-09-24
    "how-to-build-a-reading-focused-blog-with-python-markdown-and-github-pages-for-free", // 2026-09-22
    "why-you-should-never-embed-your-gemini-api-key-in-client-code-and-how-firebase-ai-logic-fixes-it", // 2026-09-20
    HOW_TO_BUILD_A_GRAPHRAG_SYSTEM_WITH_PYTHON_NEO4J_AND_SERVICENOW, // 2026-09-20
    "how-to-detect-hidden-target-leakage-in-public-datasets-with-python-and-a-dependency-graph", // 2026-09-20
    "the-ios-nfc-handbook-how-to-read-write-and-lock-nfc-tags-with-react-native", // 2026-09-20
    "how-to-turn-a-recist-line-into-a-3d-tumor-segmentation-mask", // 2026-09-19
    "how-ai-coding-assistants-can-help-you-debug-without-writing-the-code-for-you", // 2026-09-19
    "how-to-prevent-poisoned-github-actions-dependencies", // 2026-09-19
    "how-to-build-a-bulk-image-compressor-tool-with-html-css-and-javascript", // 2026-09-19
    "migrate-legacy-monolith-incrementally", // 2026-09-18
    "hands-on-evolution-of-deep-learning-geoffrey-hinton-s-ai-legacy", // 2026-09-18
    "learn-how-to-deploy-secure-and-automate-full-stack-web-apps", // 2026-09-17
    "how-to-write-a-linux-kernel-module-that-actually-builds", // 2026-09-16
    "the-7-essential-parts-of-your-online-presence", // 2026-09-16
    "build-an-endpoint-data-loss-prevention-strategy-for-your-dev-team", // 2026-09-16
    "whats-new-in-macos-27-for-developers", // 2026-09-16
    "how-webrtc-scales-signaling-nat-traversal-and-the-mesh-sfu-mcu-tradeoff", // 2026-09-16
    "catch-security-vulnerabilities-code-pull-requests", // 2026-09-15
    "differential-testing-legacy-migration", // 2026-09-15
    "how-to-implement-feature-flags-for-safe-and-gradual-rollouts", // 2026-09-14
    "how-to-design-gifting-features-people-actually-use-evidence-from-58-apps", // 2026-09-14
    "how-to-prevent-race-conditions-in-django", // 2026-09-12
    "apple-watch-vo2-max-test-cardiorespiratory-fitness", // 2026-09-12
    "how-to-sandbox-a-linux-process-with-landlock-no-root-required", // 2026-09-12
    "how-to-build-an-ai-chat-app-interface-with-the-ai-sdk", // 2026-09-12
    "build-a-self-evaluating-ai-system-automated-testing-and-evaluation-pipelines-for-llm-apps", // 2026-09-12
    "how-ai-is-changing-malware-detection", // 2026-09-12
    "apple-watch-health-age-whats-it-actually-measuring", // 2026-09-12
    "how-to-implement-lego-architecture-in-flutter-handbook", // 2026-09-12
    "what-is-an-agent-harness", // 2026-09-12
    "how-to-use-lovable-responsibly", // 2026-09-11
    "openai-codex-crash-course", // 2026-09-11
    "how-linux-actually-boots-from-firmware-to-the-login-screen", // 2026-09-10
    "what-a-machine-learning-model-is-and-how-to-make-one", // 2026-09-10
    "how-to-build-a-deployment-checklist-that-actually-prevents-production-incidents", // 2026-09-10
    "the-composite-design-pattern-work-with-individual-objects-and-groups-through-the-same-interface", // 2026-09-10
    HOW_TO_USE_GRADIO_WITH_PYTHON_BEGINNER_TO_ADVANCED_BOOK, // 2026-09-10
    "learn-python-interactively", // 2026-09-08
    "gamepad-api-javascript-guide", // 2026-09-08
    "how-to-build-an-ai-chatbot-with-gemini-and-vercel-serverless-functions", // 2026-09-08
    "how-a-system-call-actually-works-in-linux", // 2026-09-08
    "refactor-legacy-application-before-migration", // 2026-09-08
    THE_DESIGN_PATTERNS_HANDBOOK_LEARN_POPULAR_DESIGN_PATTERNS_WITH_C_CODE_EXAMPLES, // 2026-09-08
    "aws-cloud-cost-monitoring-alerting-and-optimization-a-guide-for-devs", // 2026-09-08
    "how-to-build-a-scholarship-research-mcp-server-with-node-js-express-and-mongodb", // 2026-09-05
    "how-ai-receptionists-work-the-architecture-behind-ai-phone-agents", // 2026-09-05
    "using-discord-with-a-screen-reader", // 2026-09-05
    "how-ai-is-breaking-traditional-patch-management", // 2026-09-05
    "agentic-ai-engineering-in-practice-how-to-build-with-claude-code-codex-and-gemini", // 2026-09-05
    "how-ai-chips-are-made", // 2026-09-04
    "how-opentelemetry-works", // 2026-09-04
    HOW_TO_USE_SKILLS_IN_AGENTIC_FLUTTER_DEVELOPMENT_A_HANDBOOK_FOR_DEVS, // 2026-09-03
    "the-builder-design-pattern-a-better-approach-to-complex-object-construction", // 2026-09-03
    "how-quantum-connectivity-shapes-what-your-quantum-computer-can-actually-compute", // 2026-09-03
    "feature-modularization-in-flutter-combine-clean-architecture-and-domain-driven-design", // 2026-09-02
    "why-you-should-never-send-emails-inside-your-api-requests", // 2026-09-02
    "how-to-protect-your-privacy-while-browsing-the-web", // 2026-09-02
    "accessibility-in-jetpack-compose-comprehensive-tutorial", // 2026-09-02
    BUILD_AN_AI_ANALYSIS_AGENT, // 2026-09-02
    "understanding-the-cap-theorem-consistency-availability-and-partition-tolerance-in-system-design", // 2026-09-02
    "learn-excel-formulas-and-functions", // 2026-09-02
    "bloom-filters-explained", // 2026-09-01
    "how-firestore-structures-data-and-how-to-perform-crud-operations-with-it", // 2026-09-01
    "what-devs-should-know-about-tracking-product-data", // 2026-09-01
    "learn-the-ai-sdlc-the-complete-guide-to-building-agent-skills", // 2026-08-31
    "characterization-tests-before-refactoring-legacy-code", // 2026-08-31
    "how-to-build-api-documentation-from-scratch-roadmap", // 2026-08-31
    "how-to-automate-your-tests-in-express-using-vitest", // 2026-08-29
    "from-mixtral-to-kimi-k3-how-mixture-of-experts-models-evolved", // 2026-08-28
    "cdn-cache-made-my-site-slower", // 2026-08-28
    "how-to-get-reliable-structured-data-out-of-an-llm", // 2026-08-28
    "how-to-test-flutter-apps-unit-widget-golden-and-integration-tests-explained", // 2026-08-28
    "build-ai-agents-apis-and-full-stack-apps-with-meta-muse-code-muse-spark", // 2026-08-2
    "stop-building-ai-slop-build-high-end-web-apps-with-ai", // 2026-08-27
    "the-paper-that-created-modern-ai-the-story-behind-the-transformer", // 2026-08-27
    "how-to-tell-if-search-console-impressions-are-human-or-machine", // 2026-08-27
    BUILD_A_MARKET_TIME_MACHINE_REPLAY_TRADING_SESSIONS_WITH_PYTHON_AND_WEBSOCKETS, // 2026-08-27
    "how-to-build-a-flashcard-study-app-with-next-js-and-mongodb", // 2026-08-27
    "how-to-stop-letting-ai-agents-fake-their-own-tests", // 2026-08-27
    "how-to-fix-a-leaked-api-key", // 2026-08-26
    UNDERSTANDING_DATA_MANAGEMENT_WITH_A_REAL_WORLD_USE_CASE_BOOK, // 2026-08-26
    "what-happens-to-a-medical-image-before-and-after-a-model-sees-it", // 2026-08-25
    "how-to-build-referral-aware-split-payment-flows-in-django", // 2026-08-25
    "mobile-background-execution-ios-background-modes-android-workmanager-and-background-services-in-dart", // 2026-08-25
    "how-to-test-conversational-ai-practical-guide-for-qa-engineers", // 2026-08-24
    "how-to-build-type-safe-apis-with-hono-and-zod", // 2026-08-24
    "how-to-convert-prometheus-histogramsotlp-with-the-opentelemetry-collector", // 2026-08-22
    NEURAL_NETWORKS_EXPLAINED_SIMPLY_IN_PYTHON, // 2026-08-22
    "chain-of-responsibility-design-pattern-decoupling-complex-business-rules", // 2026-08-22
    "how-to-host-odoo", // 2026-08-22
    "understand-a-legacy-codebase-with-ai", // 2026-08-22
    "kubernetes-networking-explained-from-clusterip-to-cilium-service-mesh", // 2026-08-22
    "how-sensors-collect-process-and-track-data-in-wearables", // 2026-08-22
    THE_SANITIZERS_HANDBOOK, // 2026-08-22
    AI_AGENT_ENGINEERS_GUIDE_60_PATTERNS_FOR_BUILDING_AUTONOMOUS_SYSTEMS_BOOK, // 2026-08-21
    HOW_TO_BUILD_A_KNOWLEDGE_GRAPH_WITH_PYTHON_AND_NEO4J_HANDBOOK, // 2026-08-21
    "the-hidden-risks-lurking-in-your-cloud-infrastructure", // 202-08-21
    "learn-system-design-for-ai-agents-build-a-production-ready-multi-agent-pr-reviewer", // 2026-08-20
    "learn-data-structures-and-algorithms-visually", // 2026-08-20
    "building-a-reinforcement-learning-framework-from-scratch-in-pure-c", // 2026-08-19
    "high-frequency-real-time-data-in-react-from-ring-buffers-to-offscreencanvas", // 2026-08-19
    "what-to-do-if-your-site-is-about-to-hit-vercels-free-image-optimization-cap", // 2026-08-19
    "how-to-build-more-accessible-websites-with-wcag-2-2", // 2026-08-19
    "how-to-work-with-material-and-cupertino-decoupling-in-flutter-full-handbook", // 2026-08-19
    "how-to-work-with-subqueries-in-sql", // 2026-08-18
    "how-to-scale-llm-inference-for-ai-agents-using-vllm", // 2026-08-18
    "how-to-manage-context-files-in-your-codebase-and-get-better-agent-output", // 2026-08-17
    HOW_TO_BUILD_A_BASIC_DISCORD_BOT_WITH_PYTHON, // 2026-08-15
    BUILD_A_MULTI_AGENT_TRADING_RESEARCH_SYSTEM_WITH_LANGCHAIN_DEEP_AGENTS_HANDBOOK, // 2026-08-15
    "why-your-wearable-needs-weeks-of-data-before-it-becomes-useful", // 2026-08-15
    "build-pdf-to-grayscale-converter-javascript", // 2026-08-15
    "modernize-legacy-applications-with-ai", // 2026-08-14
    "building-agents-with-pydantic-ai", // 2026-08-14
    "how-to-create-a-kyc-onboarding-flow-with-shadcn-ui", // 2026-08-14
    "how-the-chrome-dino-game-works", // 2026-08-14
    "how-to-build-a-production-ready-ai-agent-for-0-month-using-php-cpanel-and-gemini-flash", // 2026-08-14
    "python-for-mechanical-engineering", // 2026-08-13
    "master-low-level-graphics-in-c-build-a-software-renderer-from-scratch", // 2026-08-13
    "build-pdf-filter-studio-javascript", // 2026-08-13
    "causal-inference-at-scale-with-case-studies", // 2026-08-12
    "how-to-automate-flutter-releases-with-fastlane-and-github-actions", // 2026-08-12
    "doubly-robust-estimation-for-llm-product-experiments", // 2026-08-11
    "how-to-get-your-side-project-seen-and-gain-paying-users", // 2026-08-11
    AI_EVALUATION_ENGINEERING_BUILD_A_PRODUCTION_GRADE_LLM_EVALUATION_PLATFORM_HANDBOOK, // 2026-08-11
    "flutter-frontend-systems-design-how-to-think-like-a-senior-engineer-in-the-ai-age", // 2026-08-10
    "how-to-add-dynamic-features-to-a-static-site-without-a-server", // 2026-08-10
    HOW_TO_TEST_AI_FEATURES_IN_FLUTTER_FULL_HANDBOOK, // 2026-08-08
    "how-to-harden-github-actions-permissions", // 2026-08-07
    "build-pdf-color-inverter-tool-javascript", // 2026-08-07
    CSRF_FROM_SCRATCH_BROWSER_MECHANICS_ATTACKS_AND_SPRING_SECURITY_IMPLEMENTATION_HANDBOOK, // 2026-08-07
    "why-2d-trapped-ion-quantum-computers-could-be-easier-to-scale-than-1d-architectures", // 2026-08-07
    "how-smartwatch-ecg-works", // 2026-08-07
    "how-to-customize-an-llm-for-ai-agents-using-sft-and-qlora", // 2026-08-07
    "the-visitor-design-pattern-and-its-clean-operations-across-complex-object-structures", // 2026-08-07
    "build-a-privacy-first-medical-image-de-identification-agent", // 2026-08-06
    "bluetooth-low-energy-in-flutter-a-handbook-for-devs", // 2026-08-06
    "how-to-fix-the-dual-write-problem-in-node-js-with-the-outbox-pattern", // 2026-08-06
    "claude-code-full-course", // 2026-08-05
    "how-gps-works-in-wearables-and-why-it-kills-your-battery", // 2026-08-05
    "what-does-a-modern-qa-engineer-do", // 2026-08-05
    "how-to-implement-hipaa-technical-safeguards-on-aws-full-handbook", // 2026-08-04
    "how-to-implement-privacy-by-design-in-modern-apis", // 2026-08-04
    "why-your-quantum-circuit-works-in-a-simulator-but-fails-on-real-hardware-full-handbook", // 2026-08-04
    "how-to-build-landing-page-nextjs-shadcn", // 2026-08-04
    "what-happens-during-a-production-deployment", // 2026-08-04
    "what-is-agentic-ai-from-chatbot-to-co-worker", // 2026-08-01
    "how-to-create-a-marketing-landing-page-using-shadcn-ui", // 2026-07-31
    "agentic-ai-using-langgraph-build-ai-agents-automate-workflows", // 2026-07-30
    "how-to-build-kubernetes-operators-a-handbook-for-devs", // 2026-07-29
    "instrumental-variables-for-llm-routing-in-python", // 2026-07-29
    "build-ai-applications-that-switch-models-automatically", // 2026-07-29
    "make-your-antigravity-agent-skills-configurable-without-forking-them", // 2026-07-29
    "oauth-2-0-guide-for-backend-developers", // 2026-07-29
    "prompt-vs-loop-engineering-a-guide-for-developers", // 2026-07-29
    "master-3d-printing-additive-manufacturing", // 2026-07-29
    "the-internet-s-longest-running-joke-a-field-guide-to-the-april-fools-rfcs", // 2026-07-29
    "a-guide-to-modern-react-form-architecture-tanstack-form-zod-shadcn", // 2026-07-29
    "how-to-build-an-automated-workload-model-for-peak-readiness", // 2026-07-28
    HOW_TO_BUILD_A_PRODUCTION_READY_DEVSECOPS_PLATFORM_FROM_HOMELAB_TO_AWS_FULL_BOOK, // 2026-07-28
    THE_ETL_PIPELINE_HANDBOOK_HOW_TO_BUILD_A_PRODUCTION_GRADE_PIPELINE_IN_PYTHON, // 2026-07-28
    "how-to-build-a-real-time-object-detection-and-tracking-pipeline-with-ros-2-and-yolov11", // 2026-07-25
    "how-to-diagnose-production-bugs-when-you-can-t-reproduce-them-locally", // 2026-07-25
    "build-pdf-blur-tool-javascript", // 2026-07-25
    "how-to-use-prompt-engineering-and-context-engineering-for-ai-agents", // 2026-07-25
    "what-to-do-if-you-ve-outgrown-your-cron-job-scheduler", // 2026-07-25
    "how-to-build-ai-agent-function-calling-nodejs-gemini", // 2026-07-25
    "the-new-agency-stack-how-dev-shops-use-claude-cursor-and-copilot-in-production", // 2026-07-25
    "firestore-data-modeling-guide-embedded-documents-vs-referencing-with-a-blog-case-study", // 2026-07-25
    "build-bulletproof-apis-using-typescript-in-express", // 2026-07-24
    "how-clients-and-servers-communicate-handbook-http-rest-websockets-graphql-grpc-protobuf", // 2026-07-24
    "counterfactual-meta-learners-for-llm-prompt-decisions", // 2026-07-24
    "multi-agent-coding-deployment-with-trae-ide", // 2026-07-23
    "claude-certified-architect-foundations-prep-for-anthropic-s-new-certification-exam", // 2026-07-23
    // "how-an-apple-engineer-pranked-billion-dollar-lawyers-and-won", // 2026-07-23
    "how-to-run-an-ai-extractability-audit", // 2026-07-23
    "how-to-build-kubernetes-networking-without-kubernetes-do-what-the-cni-does-by-hand", // 2026-07-23
    "how-programmatic-advertising-works", // 2026-07-23
    REMOTE_PROCEDURE_CALLS_PROTOCOL_BUFFERS_AND_MODERN_DISTRIBUTED_SYSTEMS_COMMUNICATION, // 2026-07-23
    "what-is-hyde-how-to-improve-rag-with-hypothetical-documents", // 2026-07-23
    "how-to-make-a-static-html-page-editable-in-the-browser-with-vanilla-javascript", // 2026-07-23
    "how-to-trace-and-monitor-ai-agents-with-langsmith", // 2026-07-23
    "how-to-train-a-tumor-segmentation-model-on-ultrasound-data-with-monai", // 2026-07-23
    "build-a-reusable-date-time-picker-in-react-with-shadcn-ui", // 2026-07-23
    "how-to-build-an-ai-feature-with-gemini-a-practical-guide-to-prompt-engineering-for-developers", // 2026-07-23
    "how-to-evaluate-ai-code-quality-a-practical-guide-for-engineers", // 2026-07-23
    "relaxation-and-its-role-in-vision-the-1977-phd-thesis-that-helped-shape-modern-ai-research", // 2026-07-22
    "how-to-serve-a-multi-user-ai-agent-with-fastapi-and-streamlit", // 2026-07-21
    "how-to-use-apple-s-foundation-models-in-a-web-app-with-a-macos-companion", // 2026-07-21
    "optimize-enterprise-app-performance-with-t-sql-query-tuning-and-indexing-strategies", // 2026-07-21
    "build-pdf-signature-tool-javascript", // 2026-07-21
    "how-to-build-a-multi-tenant-saas-api-with-nodejs-rbac-and-audit-logging", // 2026-07-21
    "hrv-data-is-everywhere-here-s-what-it-actually-means", // 2026-07-21
    "that-s-embarrassing-why-frontier-ai-still-makes-things-up-and-what-to-do-about-it", // 2026-07-21
    "from-manufacturing-to-microservices-universal-lessons-about-reliability", // 2026-07-20
    "how-to-manage-secrets-securely-with-azure-key-vault-in-node-js", // 2026-07-20
    "how-to-evaluate-ai-agents-with-an-llm-as-a-judge-harness-in-python", // 2026-07-18
    "how-to-create-accessible-modals-and-pop-ups-using-html-css-and-minimal-javascript", // 2026-07-18
    "build-pdf-redaction-tool-javascript", // 2026-07-18
    "how-to-build-an-internal-developer-platform-a-complete-guide-to-backstage-argocd-and-crossplane", // 2026-07-18
    "how-neural-machine-translation-works-build-your-own-translation-app-with-react-native-and-qvac", // 2026-07-18
    "how-to-implement-paypal-in-a-microservice-architecture-using-nestjs-grpc-and-docker", // 2026-07-17
    "the-observer-design-pattern-handbook-event-driven-architecture-domain-driven-design-in-dart", // 2026-07-17
    "a-beginner-s-guide-to-python-hands-on-projects-to-get-you-coding", // 2026-07-16
    "intro-to-shaders-javascript-and-p5-js-course-for-beginners", // 2026-07-16
    "master-full-stack-mobile-development-with-react-native", // 2026-07-16
    "understanding-dijkstra-s-algorithm", // 2026-07-16
    "how-to-fix-common-web-application-security-vulnerabilities-in-node-js", // 2026-07-16
    "why-it-worked-on-my-machine-still-happens-in-2026", // 2026-07-16
    "harness-engineering-ai-native-company", // 2026-07-16
    "how-to-build-rag-chatbot-nodejs-gemini-pgvector", // 2026-07-16
    "regression-models-for-causal-inference-on-ai-features", // 2026-07-16
    "ai-paper-review-deep-unsupervised-learning-using-nonequilibrium-thermodynamics", // 2026-07-16
    "how-to-build-your-first-multi-agent-ai-system-in-python-and-langgraph", // 2026-07-15
    "containerize-a-node-js-app-with-docker-and-deploy-with-github-actions", // 2026-07-15
    "a-deep-dive-into-gabeldorsche-the-bluetooth-stack-android-rebuilt-on-purpose", // 2026-07-15
    "how-to-analyze-insider-transactions-with-python-a-ceo-buying-case-study", // 2026-07-15
    REACT_NATIVE_LIVE_ACTIVITIES_HANDBOOK, // 2026-07-15
    "cnns-rnns-and-transformers-explained-a-mental-model-for-key-deep-learning-concepts", // 2026-07-14
    "how-to-build-and-schedule-local-ai-assistants-for-daily-tasks", // 2026-07-14
    "how-to-integrate-ai-agents-in-net-environments-for-faster-development", // 2026-07-13
    "how-to-build-a-shadcn-sheet-component-in-react-cart-and-filter-panel-examples", // 2026-07-13
    "build-pdf-image-extractor-javascript", // 2026-07-13
    "uplift-modeling-for-personalized-ai-rollouts-in-python", // 2026-07-10
    "how-to-turn-a-postman-collection-into-a-maintainable-pytest-suite", // 2026-07-10
    "how-an-lms-software-helps-technical-teams-upskill-faster", // 2026-07-10
    HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
    "role-based-access-control-nodejs-rest-api-jwt", // 2026-07-09
    "build-your-own-healthcare-ai-assistant-with-medgemma-ollama-and-open-webui", // 2026-07-09
    "how-mcp-is-changing-wordpress-development", // 2026-07-09
    "build-an-mcp-server-with-fastmcp-for-local-ai-agent", // 2026-07-09
    "ai-paper-review-self-consistency-improves-chain-of-thought-reasoning-in-language-models", // 2026-07-09
    "how-to-fix-app-jank-profiling-flutter-apps-with-devtools", // 2026-07-09
    "level-up-your-react-skills-with-typescript", // 2026-07-08
    "why-does-the-internet-keep-breaking-a-deep-dive-into-aws-us-east-1", // 2026-07-08
    "implement-zero-trust-workload-identity-in-kubernetes-with-spiffe-spire-and-cilium", // 2026-07-08
    "how-to-build-your-own-local-ai-agent-with-tool-calling-and-memory", // 2026-07-08
    "build-pdf-ocr-to-text-converter-javascript", // 2026-07-08
    "how-to-build-production-ready-card-components-with-shadcn-ui", // 2026-07-08
    "ai-agents-for-beginners", // 2026-07-07
    "the-heroku-nostalgia-trap-why-easy-deploys-arent-the-only-answer", // 2026-07-07
    "the-hidden-engineering-behind-ai-products-what-devs-should-know", // 2026-07-07
    "how-to-take-control-of-your-online-privacy", // 2026-07-06
    "export-a-claude-conversation-as-pdf-complete-guide", // 2026-07-06
    "how-to-build-a-dark-mode-toggle-without-javascript", // 2026-07-06
    "top-ai-productivity-tools-for-developers-and-professionals", // 2026-07-04
    "build-pdf-analyzer-javascript", // 2026-07-04
    "shopify-ajax-cart-drawer", // 2026-07-03
    "build-a-private-rag-qa-ai-agent-for-your-documents-using-langchain", // 2026-07-03
    "codex-vs-claude-code-which-ai-coding-assistant-to-choose", // 2026-07-03
    "stop-early-without-p-hacking-using-msprt-and-sequential-testing-in-python", // 2026-07-03
    "mastering-javascript-dates-and-times", // 2026-07-02
    "defend-your-js-app-against-unsafe-data-with-typescript-guard-utilities", // 2026-07-02
    "the-cloud-pentesting-problem-why-traditional-security-models-stop-working-at-scale", // 2026-07-02
    "build-pdf-margin-tool-javascript", // 2026-07-02
    "what-is-a-json-schema", // 2026-07-02
    "how-to-build-a-zero-cost-personal-project-with-php-wasmer-and-cloudflare", // 2026-07-02
    "how-to-build-text-compare-tool-html-css-javascript", // 2026-07-02
    "my-team-s-experience-moving-from-aws-to-a-paas", // 2026-07-01
    "how-to-use-the-screen-reader-that-s-built-into-your-iphone", // 2026-07-01
    "command-line-basics-for-beginners", // 2026-07-01
    "switchback-experiments-for-ai-platform-features-in-python", // 2026-07-01
    "why-different-wearables-report-different-heart-rates", // 2026-06-30
    "build-pdf-resizer-javascript", // 2026-06-30
    "how-to-write-your-first-quantum-circuit-in-python-a-beginner-s-step-by-step-guide", // 2026-06-30
    "build-an-ai-agent-that-runs-its-own-llm-experiments-with-autoresearch", // 2026-06-29
    "how-bloom-filters-work-build-one-from-scratch-python", // 2026-06-29
    "how-to-use-claude-code-to-build-flutter-apps-faster-best-practices", // 2026-06-29
    "build-a-personal-ai-web-research-agent-with-ollama-and-qwen", // 2026-06-27
    "how-to-choose-the-right-tunneling-tool", // 2026-06-27
    "scaling-your-ai-models-with-micro-ddp", // 2026-06-26
    "why-computers-can-t-count-money", // 2026-06-26
    "build-an-ai-agent-in-telegram-with-vercel-cursor-composio", // 2026-06-26
    "how-to-build-a-reliable-sse-client-in-typescript", // 2026-06-26
    "advanced-dart-learn-async-programming-with-streams-isolates-event-loop", // 2026-06-2
    "how-i-became-brazils-first-visually-impaired-cybersecurity-graduate", // 2026-06-26
    HOW_TO_USE_DART_DOT_SHORTHANDS_HANDBOOK, // 2026-06-26
    "how-to-stop-your-ai-coding-agent-from-writing-outdated-code-with-modern-web-guidance", // 2026-06-25
    "how-to-insert-images-in-google-sheets", // 2026-06-25
    "how-to-build-a-browser-based-pdf-reverse-tool-javascript", // 2026-06-25
    "how-to-build-secure-by-default-node-js-apis", // 2026-06-25
    "how-to-build-production-grade-ai-guardrails-for-enterprise-applications-a-practical-guide", // 2026-06-25
    "how-to-build-an-animated-badge-component-with-shadcn-ui", // 2026-06-25
    "how-to-find-stock-specific-moves-in-the-s-p-500-with-python", // 2026-06-25
    "how-to-structure-large-flutter-applications-for-scalable-and-maintainable-growth", // 2026-06-24
    "how-to-teach-a-small-llm-to-suggest-k12-creative-project-ideas", // 2026-06-24
    "how-to-build-a-durable-autoscaling-ai-agent-with-temporal-composio-keda-and-kubernetes", // 2026-06-24
    "how-enterprise-teams-manage-infrastructure-at-scale-with-terraform", // 2026-06-24
    "from-llms-to-langchain-understanding-how-modern-ai-applications-actually-work", // 2026-06-24
    "how-flutter-renders-under-the-hood-buildcontext-and-element-tree-explained", // 2026-06-24
    "sleep-tracking-bluetooth-signals-and-emf-in-wearables", // 2026-06-24
    "learn-notion-workers", // 2026-06-23
    "what-to-do-when-reflection-won-t-fix-your-ai-agent-s-output", // 2026-06-23
    "how-to-build-a-scalable-design-system-in-a-monorepo", // 2026-06-23
    "how-to-turn-performance-audits-into-ai-fix-prompts-with-a-devtools-extension", // 2026-06-23
    "eks-cost-optimization-reduce-your-aws-bill-using-karpenter-and-rightsizing", // 2026-06-23
    "how-to-organize-and-maintain-azure-repositories-at-scale", // 2026-06-23
    "how-to-handle-errors-the-right-way-in-flutter-a-practical-guide-to-sealed-classes-records-and-result-types", // 2026-06-21
    "build-a-synthetic-dataset-for-ai-de-identification", // 2026-06-20
    "pure-headless-vs-hybrid-headless-cms-for-enterprise-content-management", // 2026-06-20
    HOW_TO_BUILD_AN_AI_POWERED_LOCAL_FIRST_CHROME_EXTENSION, // 2026-06-20
    "how-to-build-an-offline-ai-image-generator-in-node-js-with-qvac-and-socket-io", // 2026-06-1
    "how-wearables-track-the-menstrual-cycle-the-sensors-the-algorithms-and-the-accuracy-gap", // 2026-06-19
    "how-to-analyze-analyst-estimate-ranges-with-python", // 2026-06-19
    "how-to-handle-small-context-window-limits-in-rag-systems", // 2026-06-18
    "how-to-avoid-overusing-usecallback-and-usememo-in-react", // 2026-06-18
    "how-to-build-a-production-architecture-for-small-language-model-fleets", // 2026-06-18
    "how-to-schedule-jobs-in-postgresql-with-pg-cron", // 2026-06-18
    "how-to-use-dartexceptor-a-lighter-way-to-handle-errors-in-dart-3", // 2026-06-18
    "the-2026-finops-roadmap-from-cost-blind-engineer-to-cloud-financial-manager", // 2026-06-16
    "how-to-build-a-production-safe-agent-loop-from-exit-conditions-to-audit-trails", // 2026-06-16
    "ai-paper-review-chain-of-thought-prompting-elicits-reasoning-in-large-language-models", // 2026-06-16
    "build-a-self-healing-ci-cd-pipeline-with-ai", // 2026-06-15
    "how-to-run-private-text-to-speech-on-your-own-hardware-using-qvac", // 2026-06-14
    "mastra-vs-langchain-building-an-ai-agent-pipeline-and-analyzing-the-data", // 2026-06-13
    "how-large-scale-platforms-handle-millions-of-daily-transactions", // 2026-06-13
    "the-saga-pattern-in-node-js-roll-back-distributed-transactions-across-microservices", // 2026-06-13
    "build-pdf-crop-tool-javascript", // 2026-06-13
    "geopolitical-risk-isn-t-one-thing-i-built-a-python-framework-to-prove-it", // 2026-06-13
    "how-to-build-a-case-converter-tool", // 2026-06-12
    HOW_TO_BUILD_PRODUCTION_GRADE_REST_APIS_WITH_DART_AND_DART_FROG, // 2026-06-12
    "how-to-scale-laravel-applications-for-high-traffic-production-systems", // 2026-06-12
    "web-scraping-for-beginners-2026", // 2026-06-10
    "how-to-build-a-postgresql-backed-job-queue-in-go", // 2026-06-10
    "open-source-tools-every-stem-student-should-know-about", // 2026-06-09
    "database-version-control-with-liquibase-and-spring-boot", // 2026-06-09
    "how-to-optimize-enterprise-knowledge-graphs-for-scalable-digital-product-platforms", // 2026-06-09
    "how-to-build-a-browser-based-pdf-metadata-editor-using-javascript", // 2026-06-07
    "how-to-choose-the-best-stock-market-api-for-fintech-projects-and-ai-agents", // 2026-06-07
    "how-attribute-based-access-control-helps-you-write-better-authorization-rules", // 2026-06-05
    "backend-challenges-teams-face-when-processing-repeat-payments", // 2026-06-05
    "how-to-preprocess-medical-images-for-machine-learning", // 2026-06-05
    "docker-full-course", // 2026-06-04
    "technical-design-decisions-educational-app-llms", // 2026-06-04
    "what-production-ready-actually-means-in-flutter", // 2026-06-04
    "ai-paper-review-training-language-models-to-follow-instructions-with-human-feedback-instructgpt", // 2026-06-04
    "how-to-run-an-llm-locally-on-your-mobile-phone-with-qvac-and-expo", // 2026-06-04
    "how-to-understand-the-safe-integer-limit-in-javascript", // 2026-06-04
    "how-to-deploy-a-spring-boot-app-with-mysql-on-amazon-eks", // 2026-06-04
    "the-llm-gateway-pattern-why-every-kubernetes-based-ai-app-needs-one", // 2026-06-04
    "how-to-automate-pdf-data-extraction-using-python", // 2026-06-04
    "how-to-build-a-browser-based-pdf-organizer-tool-using-javascript", // 2026-06-04
    "stop-trusting-ai-code-blindly-a-react-code-refactoring-case-study", // 2026-06-04
    "how-to-build-responsive-designs-and-scroll-effects-with-css-container-queries", // 2026-06-03
    "the-aws-finops-guide-for-series-a-startups", // 2026-06-03
    "how-to-build-production-grade-rest-apis-with-dart-and-serverpod", // 2026-06-03
    "build-your-own-ai-agent", // 2026-06-02
    HOW_TO_BUILD_BLUETOOTH_APPLICATIONS_WITH_ZEPHYR_OS_A_HANDBOOK_FOR_DEVS, // 2026-06-02
    "how-to-build-an-ai-support-agent-that-knows-when-not-to-answer-tickets", // 2026-06-01
    "how-to-self-host-an-s3-compatible-object-store-with-minio-on-your-staging-server", // 2026-06-01
    HOW_TO_BUILD_AND_SHIP_PRODUCTION_REST_APIS_WITH_DART_AND_SHELF, // 2026-06-01
    "the-tradeoff-that-slows-production-teams-down-flexibility-vs-actually-shipping", // 2026-05-30
    "beyond-nvidia-where-the-ai-infra-trade-actually-shows-up", // 2026-05-30
    "build-pdf-page-numbering-tool-javascript", // 2026-05-30
    "tech-giants-wearable-data-race", // 2026-05-30
    "how-declarative-partial-updates-work-in-html", // 2026-05-30
    "how-contextual-embeddings-and-hybrid-search-fix-retrieval-failures", // 2026-05-30
    "how-wearable-iot-enables-real-time-fall-detection-and-alerts", // 2026-05-30
    "why-your-deep-learning-model-isn-t-learning-data-problems-in-medical-imaging", // 2026-05-30
    "build-professional-web-scrapers-that-actually-work", // 2026-05-30
    "a-developers-guide-to-webmcp", // 2026-05-29
    "build-a-hybrid-cloud-platform-with-google-cloud-services-and-on-premise-k8s-infra", // 2026-05-29
    "how-to-design-apis-for-ai-agents", // 2026-05-29
    "learn-figma-for-ui-ux-design", // 2026-05-29
    "what-to-do-when-your-customer-is-an-ai-agent", // 2026-05-29
    "gdpr-article-32-for-software-engineers-technical-controls-implementations-and-auditor-questions", // 2026-05-29
    "rag-explained-simply-with-a-real-project", // 2026-05-29
    "production-rag-with-langchain-vector-databases", // 2026-05-28
    "advanced-error-handling-in-dart-records-result-types-monads-and-freezed-exceptions", // 2026-05-28
    "ai-paper-review-gpt-4-technical-report", // 2026-05-28
    "top-5-proxy-providers-for-developers", // 2026-05-28
    "how-to-use-bash-python-for-real-devops-automation-handbook-with-production-use-cases", // 2026-05-28
    "how-captchas-affect-accessibility-problems-and-alternatives", // 2026-05-28
    "how-to-rotate-pdf-pages", // 2026-05-28
    "build-ai-apps-in-the-browser-with-tensorflow-js-and-webgpu", // 2026-05-27
    "how-to-connect-your-ai-coding-agent-to-a-browser-on-macos", // 2026-05-26
    "cluster-randomization-for-llm-based-tools-in-python", // 2026-05-23
    HOW_TO_USE_DART_CLOUD_FUNCTIONS_AND_THE_FIREBASE_ADMIN_SDK, // 2026-05-23
    "build-ai-image-de-identification-for-clinical-research", // 2026-05-23
    HOW_TO_BUILD_SOFTWARE_FACTORY_WITH_CLAUDE_CODE, // 2026-05-22
    "how-to-avoid-rebuilding-infrastructure-for-every-new-project", // 2026-05-22
    "how-to-use-github-search-like-a-pro", // 2026-05-22
    "learn-latex-in-41-hours", // 2026-05-22
    "think-like-the-javascript-engine", // 2026-05-21
    "how-to-encrypt-kubernetes-traffic", // 2026-05-21
    "migrate-from-asp-net-to-asp-net-core", // 2026-05-20
    "learn-to-build-automated-workflows-with-manus-ai", // 2026-05-20
    "how-to-protect-your-privacy-online-in-2026", // 2026-05-20
    "build-a-pdf-watermark-tool-in-javascript", // 2026-05-20
    "ai-paper-review-language-models-are-few-shot-learners-gpt-3", // 2026-05-19
    "how-to-clean-time-series-data-in-python", // 2026-05-18
    "tools-digital-nomads-need-in-2026", // 2026-05-16
    "build-a-calculator-with-tkinter-in-python", // 2026-05-15
    "build-autonomous-agent-in-python-using-claude", // 2026-05-15
    "how-to-avoid-devops-mistakes", // 2026-05-15
    "claude-code-for-beginners", // 2026-05-14
    "aws-certified-cloud-practitioner-study-course-pass-the-exam-with-this-free-13-hour-course", // 2026-05-14
    "product-experimentation-with-synthetic-control-causal-inference-for-global-llm-rollouts-in-python", // 2026-05-12
    HOW_TO_BUILD_PRODUCTION_READY_AI_FEATURES_WITH_FLUTTER_HANDBOOK_FOR_DEVS, // 2026-05-12
    "pdf-to-image-converter", // 2026-05-12
    "how-to-build-optimal-ai-agents-that-actually-work-a-handbook-for-devs", // 2026-05-12
    HOW_TO_DEVELOP_CHROME_EXTENSIONS_USING_PLASMO_HANDBOOK, // 2026-05-12
    "why-your-simple-deploy-turned-into-a-week-of-infrastructure-work",  // 2026-05-12
    "ai-paper-review-language-models-are-unsupervised-multitask-learners-gpt-2", // 2026-05-12
    "how-to-build-a-self-hosted-whatsapp-bot-with-n8n-and-waha", // 2026-05-11
    THE_CODEX_HANDBOOK_A_PRACTICAL_GUIDE_TO_OPENAI_S_CODING_PLATFORM, // 2026-05-09
    LEARN_COMMAND_LINE_INTERFACE_CLI_DEVELOPMENT_WITH_DART_FROM_ZERO_TO_A_FULLY_PUBLISHED_DEVELOPER_TOOL, // 2026-05-09
    "how-to-bypass-cloud-smtp-restrictions-using-brevo-and-http-apis", // 2026-05-09
    "how-to-apply-academic-theories-to-human-centered-web-design-handbook", // 2026-05-09
    "how-to-convert-images-to-pdf-using-javascript", // 2026-05-09
    "the-rise-of-ai-agents-how-software-is-learning-to-act", // 2026-05-09
    SAAS_PAYMENT_FLOW_STRIPE_WEBHOOKS_EMAIL, // 2026-05-09
    "gen-ai-product-experimentation-with-regression-discontinuity-design", // 2026-05-08
    "how-to-build-a-live-options-database-in-python-a-complete-guide", // 2026-05-08
    "how-to-migrate-to-s3-native-state-locking-in-terraform", // 2026-05-08
    HOW_TO_USE_SCONS_TO_BUILD_SOFTWARE_PROJECTS_FULL_HANDBOOK, // 2026-05-08
    "how-to-run-open-source-llms-locally-and-in-the-cloud", // 2026-05-07
    QURT_THE_REAL_TIME_OS_INSIDE_YOUR_PHONE_S_PROCESSOR_FULL_HANDBOOK, // 2026-05-07
    "the-real-infrastructure-behind-remote-work-it-s-not-just-wi-fi", // 2026-05-07
    "the-lithography-handbook-machines-markets-and-the-next-wave-of-semiconductor-startups", // 2026-05-07
    "itcm-vs-dtcm-vs-ddr-embedded-memory-types-explained-handbook", // 2026-05-07
    "ai-paper-review-improving-language-understanding-by-generative-pre-training-gpt-1", // 2026-05-07
    HOW_TO_BUILD_A_MARKET_RESEARCH_COPILOT_WITH_MCP_AND_PYTHON_HANDBOOK, // 2026-05-07
    "how-to-build-a-scoped-note-taking-api-with-django-rest-framework-and-simplejwt", // 2026-05-06
    "the-complete-soc-2-type-ii-implementation-guide-for-engineers", // 2026-05-06
    "mastering-the-javascript-event-loop", // 2026-05-06
    "data-science-insights-why-the-mean-lies-when-handling-messy-retail-data", // 2026-05-06
    "how-to-build-high-ranking-seo-landing-page", // 2026-05-06
    "how-to-query-data-in-dynamodb-using-net", // 2026-05-06
    "how-to-unblock-ai-pr-review-bottleneck-handbook", // 2026-05-05
    "how-to-navigate-microservices-as-a-frontend-engineer", // 2026-05-05
    "how-to-compress-pdf-files-in-the-browser-using-javascript", // 2026-05-04
    "product-experimentation-with-propensity-scores-causal-inference-for-llm-based-features-in-python", // 2026-05-01
    HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
    "how-to-land-your-first-cloud-or-devops-role-what-hiring-managers-actually-look-for", // 2026-04-30
    "deploying-serverless-spam-classifier", // 2026-04-30
    "how-to-dockerize-a-go-application-full-step-by-step-walkthrough", // 2026-04-30
    "how-to-measure-your-ai-citation-rate-across-chatgpt-perplexity-and-claude", // 2026-04-30
    "how-to-deploy-a-full-stack-next-js-app-on-cloudflare-workers-with-github-actions-ci-cd", // 2026-04-29
    "how-to-build-a-multi-tenant-saas-platform-with-next-js-express-and-prisma", // 2026-04-29
    "how-to-build-an-agentic-terminal-workflow-with-github-copilot-cli-and-mcp-servers", // 2026-04-29
    "how-ai-changed-the-economics-of-writing-clean-code", // 2026-04-28
    "apply-stride-threat-modeling-and-sonarqube-analysis-for-secure-software-development", // 2026-04-28
    "how-to-set-up-openid-connect-oidc-in-github-actions-for-aws", // 2026-04-28
    "split-pdf-files-using-javascript", // 2026-04-27
    HOW_TO_BUILD_YOUR_OWN_LANGUAGE_SPECIFIC_LLM_HANDBOOK, // 2026-04-25
    "how-to-build-a-self-learning-rag-system-with-knowledge-reflection", // 2026-04-25
    "multi-agent-ai-swarms-tracing", // 2026-04-24
    "how-i-tested-malaysia-s-open-data-portals-with-plain-english", // 2026-04-24
    "build-production-ready-ci-cd-pipeline-for-monorepo-based-microservices-system", // 2026-04-24
    "the-hidden-tax-of-infrastructure-why-your-team-shouldn-t-be-running-it-anymore", // 2026-04-24
    "from-metrics-to-meaning-how-paas-helps-developers-understand-production", // 2026-04-24
    "from-symptoms-to-root-cause-how-to-use-the-5-whys-technique", // 2026-04-24
    "why-ab-testing-breaks-in-ai-rollouts-and-how-to-fix-it", // 2026-04-23
    "how-to-create-a-gpu-optimized-machine-image-with-hashicorp-packer-on-gcp", // 2026-04-23
    "3d-web-development-with-blender-and-three-js", // 2026-04-23
    "how-to-fix-failing-github-pr-ci-lint-build-errors", // 2026-04-23
    "merge-pdf-files-using-javascript", // 2026-04-23
    "stripe-webhooks-background-jobs", // 2026-04-23
    "build-automatic-knowledge-graph-php-json-ld", // 2026-04-22
    "understanding-proxies-and-reverse-proxies-your-gateway-to-secure-networking", // 2026-04-22
    "the-evolution-of-nvidia-blackwell-gpu-memory-architecture", // 2026-04-21
    "how-to-use-postgresql-as-a-cache-queue-and-search-engine", // 2026-04-21
    "the-new-definition-of-software-engineering-in-the-age-of-ai", // 2026-04-21
    "reclaim-your-time-master-automation-with-zapier", // 2026-04-21
    "how-to-create-dynamic-emails-in-go-with-react-email", // 2026-04-21
    "why-many-beginner-self-taught-developers-struggle-and-what-to-do-about-it", // 2026-04-21
    "how-to-build-a-headless-wordpress-frontend-with-astro-ssr-on-cloudflare-pages", // 2026-04-21
    "how-to-make-your-github-profile-stand-out", // 2026-04-18
    "how-to-use-context-hub-chub-to-build-a-companion-relevance-engine", // 2026-04-18
    "why-chrome-os-is-the-ai-os", // 2026-04-18
    "how-to-build-microservices-based-rest-apis-for-healthcare-portals", // 2026-04-18
    "shadow-ai-explained-why-employees-are-using-ai-behind-your-back", // 2026-04-17
    "traditional-scraping-vs-ai-scraping", // 2026-04-17
    "how-database-indexes-work-a-practical-guide-with-postgresql-examples", // 2026-04-17
    "streamline-search-functionality-in-web-apps-with-elasticsearch", // 2026-04-17
    "how-to-build-an-open-source-data-lake-for-batch-ingestion", // 2026-04-16
    "openai-codex-essentials-ai-assisted-agentic-development-course", // 2026-04-16
    "learn-software-system-design", // 2026-04-16
    "how-to-generate-pdf-files-in-the-browser-using-javascript", // 2026-04-16
    "how-to-get-started-with-terraform", // 2026-04-16
    "service-to-service-communication-when-to-use-rest-grpc-and-event-driven-messaging", // 2026-04-
    "a-developers-guide-to-lazy-loading-in-react-and-nextjs", // 2026-04-15
    "data-quality-handbook-data-errors-the-developer-s-role-validation-layers", // 2026-04-15
    "us-residential-proxy-why-local-ip-accuracy-matters-for-serp-ads-pricing", // 2026-04-15
    "how-to-build-a-fashion-app-to-organize-your-wardrobe", // 2026-04-15
    "build-an-admin-dashboard-sidebar-with-shadcn-ui-and-base-ui", // 2026-04-15
    THE_AI_GOVERNANCE_HANDBOOK_BUILD_RESPONSIBLE_AI_SYSTEMS, // 2026-04-14
    "how-to-build-a-local-devops-homelab-with-docker-kubernetes-and-ansible", // 2026-04-14
    HOW_TO_USE_MIXINS_IN_FLUTTER_FULL_HANDBOOK, // 2026-04-14
    "how-to-prep-for-technical-interviews-guide-for-web-devs", // 2026-04-14
    "gpt-5-4-vs-glm-5-is-open-source-finally-matching-proprietary-ai", // 2026-04-14
    "data-visualization-tools-for-svelte-developers", // 2026-04-14
    "how-to-keep-human-experts-visible-in-your-ai-assisted-codebase", // 2026-04-14
    "efficient-data-processing-in-python-batch-vs-streaming-pipelines", // 2026-04-13
    "build-and-deploy-multi-architecture-docker-apps-on-google-cloud-using-arm-nodes", // 2026-04-13
    "how-to-build-a-secure-ai-pr-reviewer-with-claude-github-actions-and-javascript", // 2026-04-11
    "build-a-positioning-based-crude-oil-strategy-in-python", // 2026-04-11
    "cuda-programming-for-nvidia-h100s", // 2026-04-10
    "how-to-build-reliable-ai-systems", // 2026-04-10
    "build-online-marketplace-with-next-js-express-stripe-connect", // 2026-04-10
    "how-to-build-a-cost-efficient-ai-agent-with-tiered-model-routing", // 2026-04-09
    "the-webcodecs-handbook-native-video-processing-in-the-browser", // 2026-04-09
    THE_BLUETOOTH_LE_AUDIO_HANDBOOK, // 2026-04-09
    "openclaw-a2a-plugin-architecture-guide", // 2026-04-08
    "how-bluetooth-devices-self-organize-and-communicate", // 2026-04-08
    "master-ai-drone-programming", // 2026-04-08
    "how-the-mixture-of-experts-architecture-works-in-ai-models", // 2026-04-08
    "build-responsive-accessible-ui-with-react-and-semantic-html", // 2026-04-08
    "how-to-go-from-toy-api-calls-to-production-ready-networking-in-javascript", // 2026-04-07
    "how-to-build-and-secure-a-personal-ai-agent-with-openclaw", // 2026-04-07
    "self-host-uptime-kuma-docker", // 2026-04-07
    "how-to-authenticate-users-in-kubernetes-x509-certificates-oidc-and-cloud-identity", // 2026-04-07
    "how-to-build-a-market-pulse-app-in-python-real-time-multi-asset", // 2026-04-06
    HOW_TO_USE_GRAPHQL_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS, // 2026-04-06
    "reusable-architecture-for-large-nextjs-applications", // 2026-04-04
    BUILD_AND_DEPLOY_A_FITNESS_TRACKER_USING_PYTHON_DJANGO_AND_PYTHONANYWHERE, // 2026-04-04
    "how-to-build-a-barcode-generator", // 2026-04-04
    "automate-your-sales-pipeline-with-claude-and-obsidian", // 2026-04-03
    FULL_STACK_SAAS_TANSTACK_START_ELYSIA_NEON, // 2026-04-03
    "ai-tools-for-developers", // 2026-04-02
    HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
    "how-to-build-ai-agents-that-can-control-cloud-infrastructure", // 2026-04-01
    "how-to-build-a-local-seo-audit-agent-with-browser-use-and-claude-api", // 2026-03-31
    "efficient-state-management-in-flutter-using-indexedstack", // 2026-03-31
    "how-to-design-a-type-safe-lazy-and-secure-plugin-architecture-in-react", // 2026-03-31
    "how-to-build-a-qr-code-generator-using-javascript", // 2026-03-30
    "how-to-build-an-animated-shadcn-tab-component-with-shadcn-ui", // 2026-03-30
    "token-bucket-rate-limiting-fastapi", // 2026-03-28
    "how-to-build-your-own-claude-code-skill", // 2026-03-28
    "how-to-share-components-between-server-and-client-in-nextjs", // 2026-03-28
    "how-to-run-multiple-kubernetes-clusters-without-the-overhead-using-kcp", // 2026-03-28
    "what-are-database-triggers-practical-intro-with-postgresql-examples", // 2026-03-28
    "what-happened-when-i-replaced-copilot-with-claude-code-for-2-weeks", // 2026-03-28
    "cloud-native-development-with-azure-devops-ci-cd-pipelines-in-enterprise-net-applications", // 2026-03-28
    "how-to-create-and-use-checkboxes-in-figma", // 2026-03-28
    "how-to-override-api-responses-and-headers-in-chrome-devtools", // 2026-03-27
    "how-to-build-a-voice-powered-ai-application-with-the-web-speech-api", // 2026-03-27
    AI_IN_HEALTHCARE_HANDBOOK_INTELLIGENT_CARE_FROM_LAB_TO_CLINIC, // 2026-03-27
    "ai-literacy-for-everybody", // 2026-03-27
    "claude-code-essentials-exampro", // 2026-03-26
    "how-passing-by-object-reference-works-in-python", // 2026-03-26
    "learn-sql-course-for-beginners-in-spanish", // 2026-03-26
    "how-to-work-with-dapper-in-net", // 2026-03-26
    "an-introduction-to-database-system-design", // 2026-03-26
    CLAUDE_CODE_HANDBOOK, // 2026-03-26
    "build-an-interactive-ranking-system-using-react-and-data-viz-tools", // 2026-03-26
    "deploying-ai-models-with-hugging-face", // 2026-03-26
    "how-to-use-openstreetmap-free-alternative-to-google-maps", // 2026-03-26
    "build-a-bank-ledger-in-go-with-postgresql-using-the-double-entry-accounting-principle", // 2026-03-26
    "how-to-apply-gan-architecture-to-multi-agent-code-generation", // 2026-03-26
    HOW_TO_SECURE_A_KUBERNETES_CLUSTER_HANDBOOK, // 2026-03-26
    "how-to-use-mcp-to-build-a-personal-financial-assistant", // 2026-03-26
    "build-a-complete-flutter-ci-cd-pipeline-with-codemagic", // 2026-03-24
    "how-to-stop-letting-ai-agents-guess-your-requirements", // 2026-03-24
    "how-to-use-the-command-pattern-in-python", // 2026-03-24
    "how-to-use-mlflow-to-manage-your-machine-learning-lifecycle", // 2026-03-24
    "iac-with-apis-how-to-automate-cloud-resources", // 2026-03-24
    "docker-container-doctor-how-i-built-an-ai-agent-that-monitors-and-fixes-my-containers", // 2026-03-24
    "build-a-browser-based-image-converter-using-javascript", // 2026-03-24
    "set-up-webauthn-in-node-js-for-passwordless-biometric-login", // 2026-03-20
    "software-testing-with-playwright", // 2026-03-20
    "automate-form-ux-audits-handbook", // 2026-03-20
    "atomic-and-functional-css", // 2026-03-20
    "how-to-use-claude-code-and-marp-to-think-through-presentations", // 2026-03-20
    "fix-ghost-cms-errors", // 2026-03-20
    "how-to-implement-the-outbox-pattern-in-go-and-postgresql", // 2026-03-20
    "build-a-production-rag-system-with-cloudflare-workers-handbook", // 2026-03-19
    HOW_TO_BUILD_A_PRODUCTION_READY_FLUTTER_CI_CD_PIPELINE_WITH_GITHUB_ACTIONS_QUALITY_GATES_ENVIRONMENTS_AND_STORE_DEPLOYMENT, // 2026-03-19
    "how-to-optimize-your-docker-build-cache", // 2026-03-19
    "build-19-web-dev-projects-using-html-css-javascript", // 2026-03-19
    "build-an-e-commerce-web-app-with-paystack-nextjs-supabase", // 2026-03-19
    BUILD_END_TO_END_ML_PLATFORM_LOCALLY_FROM_EXPERIMENT_TRACKING_TO_CICD, // 2026-03-18
    "how-to-implement-gitops-on-kubernetes-using-argo-cd", // 2026-03-18
    "top-ngrok-alternatives-tunneling-tools", // 2026-03-18
    "full-stack-aws-react-lambda-dynamodb-tutorial", // 2026-03-18
    "build-an-ai-powered-research-automation-system-with-n8n-groq-and-academic-apis", // 2026-03-17
    "penetration-testing-services-vs-automated-platforms-what-is-better", // 2026-03-17
    "how-to-test-a-complex-full-stack-app-manual-vs-ai-assisted-testing", // 2026-03-17
    "how-to-deploy-your-own-24x7-ai-agent-using-openclaw", // 2026-03-17
    "build-rag-app-faiss-fastapi", // 2026-03-17
    "build-end-to-end-llm-observability-in-fastapi-with-opentelemetry", // 2026-03-14
    "containerize-mlops-pipeline-from-training-to-serving", // 2026-03-13
    "passwords-hashing-and-salting-explained", // 2026-03-13
    "self-host-affine-windows", // 2026-03-13
    "recursion-in-python-intro-for-beginners", // 2026-03-13
    "how-to-get-started-coding-in-golang", // 2026-03-13
    "how-to-create-a-table-of-contents-for-your-article", // 2026-03-12
    "how-to-use-websockets-from-python-to-fastapi", // 2026-03-12
    "learn-how-ai-agents-are-changing-development-by-building-a-flutter-app", // 2026-03-12
    "how-to-implement-the-strategy-pattern-in-python", // 2026-03-12
    "financial-storytelling-using-data-visualization", // 2026-03-12
    "how-to-build-an-autonomous-ai-agent-with-n8n-and-decapod", // 2026-03-12
    "how-to-build-a-serverless-rag-pipeline-on-aws-that-scales-to-zero", // 2026-03-12
    "ci-cd-in-production-with-jenkins", // 2026-03-12
    "how-to-use-flex-in-tailwind-css-and-justify-flex-items", // 2026-03-12
    "learn-how-to-fine-tune-llms-in-12-hours", // 2026-03-12
    "how-to-build-a-spam-email-detector-with-python-and-naive-bayes-classifier", // 2026-03-11
    "how-to-find-the-top-k-items-heap-and-streaming-approaches-in-go", // 2026-03-11
    "how-to-build-an-mcp-server-with-python-docker-and-claude-code", // 2026-03-11
    "how-to-build-real-time-update-systems-with-mosquitto-and-expressjs", // 2026-03-11
    "how-to-build-production-ready-voice-agents", // 2026-03-07
    "center-any-element-in-css", // 2026-03-07
    "kubernetes-self-healing-explained", // 2026-03-06
    "how-to-use-docker-compose-for-production-workloads", // 2026-03-06
    "deploy-ai-generated-code-using-paas", // 2026-03-06
    "protect-sensitive-data-with-local-llms", // 2026-03-05
    "learn-mlops-with-mlflow-and-databricks", // 2026-03-05
    "pass-the-nvidia-certified-associate-ai-infrastructure-and-operations-certification-exam", // 2026-03-05
    HOW_TO_BUILD_MCP_SERVERS_FOR_YOUR_INTERNAL_DATA, // 2026-03-05
    "open-source-career-handbook", // 2026-03-04
    "run-and-customize-llms-locally-with-ollama", // 2026-03-03
    "loom-clone-next-javascript-mux", // 2026-03-03
    "disaster-recovery-testing", // 2026-03-02
    "storyteller-a-medium-for-guiding-others-through-code", // 2026-02-28
    "prevent-idor-in-nextjs", // 2026-02-28
    "learn-python-and-build-autonomous-agents", // 2026-02-27
    "master-kubernetes-through-production-ready-practice", // 2026-02-27
    THE_ULTIMATE_WEB_DEVELOPER_JOB_SEARCH_HANDBOOK, // 2026-02-26
    // "how-to-build-an-llm-market-copilot-mvp-with-langchain-apis-and-streamlit", // 2026-02-
    "rest-api-documentation-with-scalar", // 2026-02-26
    "serverless-rag-pipeline-on-aws", // 2026-02-25
    "how-to-guide-ai-with-rules-and-tests", // 2026-02-25
    "lean-notion-in-12-hours", // 2026-02-25
    "build-an-llm-market-copilot-with-langchain", // 2026-02-25
    "build-and-deploy-multi-agent-ai-with-python-and-docker", // 2026-02-24
    "build-reusable-modular-unity-packages-to-speed-up-development", // 2026-02-21
    "how-to-use-documentation-as-a-marketing-tool", // 2026-02-21
    "how-to-install-java-on-mac", // 2026-02-21
    "how-to-run-rust-on-jupyter-notebooks", // 2026-02-21
    "how-to-build-and-deploy-a-production-ready-whatsapp-bot", // 2026-02-21
    "how-to-develop-ai-agents-using-langgraph-a-practical-guide", // 2026-02-19
    PRODUCT_LED_RESEARCH_A_PRACTICAL_GUIDE_FOR_RANDD_LEADERS_FULL_BOOK, // 2026-02-19
    "fdw-pushdown", // 2026-02-19
    "computer-networking-fundamentals", // 2026-02-19
    "how-to-use-different-container-runtimes-docker-podman-and-containerd-explained", // 2026-02-18
    "how-to-implement-the-observer-pattern-in-python", // 2026-02-18
    "how-to-optimize-django-rest-apis-for-performance", // 2026-02-18
    "how-to-use-alphaearth-for-similarity-search-in-google-earth-engine", // 2026-02-18
    "how-to-take-machine-learning-beyond-python-notebooks-with-these-helpful-tools", // 2026-02-17
    "how-to-build-your-own-circuit-breaker-in-spring-boot-and-really-understand-resilience4j", // 2026-02-17
    HOW_TO_BUILD_A_PRODUCTION_GRADE_DISTRIBUTED_CHATROOM_IN_GO_FULL_HANDBOOK, // 2026-02-14
    "understanding-escape-analysis-in-go", // 2026-02-13
    "build-a-custom-pdf-text-extractor-with-nodejs-and-typescript", // 2026-02-13
    "the-modern-react-data-fetching-handbook-suspense-use-and-errorboundary-explained", // 2026-02-13
    "build-a-production-ready-pipeline-with-docker-cicd-and-hostinger", // 2026-02-12
    "how-to-build-a-real-time-public-speaking-and-presentation-coach", // 2026-02-12
    "top-heroku-alternatives-for-deployment", // 2026-02-12
    "how-to-build-ai-agents-that-remember-user-preferences-without-breaking-context", // 2026-02-12
    "learn-cybersecurity-and-ethical-hacking-using-kali-linux", // 2026-02-12
    "how-to-test-react-applications-with-vitest", // 2026-02-11
    "prepare-for-the-kubernetes-administrator-certification-and-pass-2026-update", // 2026-02-11
    "how-to-use-the-factory-pattern-in-python-a-practical-guide", // 2026-02-10
    "how-to-save-multiple-drafts-in-git-a-guide-to-using-stash", // 2026-02-10
    "python-resume-screening-system", // 2026-02-06
    "how-to-dockerize-your-application-and-deploy-it", // 2026-02-06
    HOW_TO_OPTIMIZE_PYSPARK_JOBS_HANDBOOK, // 2026-02-06
    HOW_TO_BUILD_A_PRODUCTION_READY_FEATURE_FLAG_SYSTEM_WITH_NEXTJS_AND_SUPABASE, // 2026-02-06
    "why-your-ui-wont-update-debugging-stale-data-and-caching-in-react-apps", // 2026-02-06
    "harvard-cs50-2026-free-computer-science-university-course", // 2026-02-06
    "openclaw-full-tutorial-for-beginners", // 2026-02-06
    "how-aosp-16-bluetooth-scanner-works-the-ultimate-guide", // 2026-02-05
    "how-to-use-monorepos-in-flutter", // 2026-02-05
    "how-to-build-and-deploy-a-loganalyzer-agent-using-langchain", // 2026-02-05
    "how-tcp-turns-round-trip-time-and-jitter-into-packet-loss", // 2026-02-05
    "how-to-debug-react-state-updates-like-a-pro-without-polluting-production", // 2026-02-03
    "how-to-add-multi-language-support-in-flutter-manual-and-ai-automated-translations-for-flutter-apps", // 2026-01-31
    HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS, // 2026-01-31
    "how-to-build-an-ai-social-media-post-scheduler-using-gemini-and-late-api-in-nextjs", // 2026-01-31
    "how-to-prioritize-as-a-product-manager", // 2026-01-30
    "how-to-use-the-builder-pattern-in-python-a-practical-guide-for-devs", // 2026-01-29
    "how-does-extended-bluetooth-advertising-work-in-aosp", // 2026-01-28
    "how-the-factory-and-abstract-factory-design-patterns-work-in-flutter", // 2026-01-28
    HOW_TO_BUILD_AN_AI_POWERED_RAG_SEARCH_APPLICATION_WITH_NEXTJS_SUPABASE_AND_OPENAI, // 2026-01-28
    "build-pipeline-parallelism-from-scratch", // 2026-01-28
    "learn-relational-database-design", // 2026-01-28
    "how-to-chat-with-your-pdf-using-retrieval-augmented-generation", // 2026-01-27
    "how-to-use-the-singleton-design-pattern-in-flutter-lazy-eager-and-factory-variations", // 2026-01-24
    "how-to-evaluate-and-select-the-right-llm-for-your-genai-application", // 2026-01-24
    "how-to-implement-type-safe-unions-in-c-with-oneof", // 2026-01-24
    "how-to-work-with-pdf-files-in-python-a-pypdf-guide", // 2026-01-24
    "how-to-build-a-singleton-in-python-and-why-you-probably-shouldnt", // 2026-01-23
    "learn-rag-and-mcp-fundamentals", // 2026-01-22
    "how-to-turn-your-favorite-blogs-into-personal-podcast", // 2026-01-22
    "learn-dynamic-programming-through-dynamic-visuals", // 2026-01-22
    "build-a-the-backrooms-game-in-unreal-engine-5", // 2026-01-22
    HOW_EXECUTION_CONTEXT_WORKS_IN_JAVASCRIPT_HANDBOOK, // 2026-01-21
    "how-to-deploy-mern-stack-notes-app-aws", // 2026-01-17
    "decoupling-material-and-cupertino-in-flutter", // 2026-01-17
    "how-to-create-boxplots-and-model-data-in-r", // 2026-01-16
    "how-to-manage-blue-green-deployments-on-aws-ecs-with-database-migrations", // 2026-01-16
    "build-your-own-kubernetes-operators-with-go-and-kubebuilder", // 2026-01-16
    "how-to-choose-the-best-gpu-for-your-ai-workloads", // 2026-01-16
    "how-to-benchmark-embedding-models-on-your-own-data", // 2026-01-16
    "how-relational-database-constraints-work-and-why-theyre-important", // 2026-01-15
    BUILD_A_PAYROLL_SYSTEM_WITH_EXPRESS_AND_MONNIFY_USING_BACKGROUND_JOBS, // 2026-01-15
    "how-to-use-tailwind-sidebar-npm-package-in-react-nextjs", // 2026-01-15
    STOP_MANAGING_KAFKA_MANUALLY_A_GUIDE_TO_KAFKA_UI_AND_CRUISE_CONTROL, // 2026-01-15
    "how-to-use-the-nixos-linux-distro-a-tutorial-for-developers", // 2026-01-14
    "build-and-deploy-blog-to-audio-openai", // 2026-01-14
    "how-to-work-with-the-orc-file-format-in-python-a-guide-with-examples", // 2026-01-14
    "why-is-debugging-hard-how-to-develop-an-effective-debugging-mindset", // 2026-01-14
    "unit-testing-in-go-a-beginners-guide", // 2026-01-13
    "type-safety-without-code-generation-using-trpc-and-hono", // 2026-01-13
    "run-an-llm-locally-to-interact-with-your-documents", // 2026-01-10
    HOW_TO_BUILD_A_LOCAL_FIRST_CLI_FINANCIAL_TRACKER_WITH_RUST, // 2026-01-10
    "how-to-build-an-in-memory-rate-limiter-in-nextjs", // 2026-01-10
    "build-ai-agent-with-langchain-fastapi-and-sevalla", // 2026-01-09
    "qwen-vs-gpt-vs-gemini-which-should-you-use", // 2026-01-09
    "how-to-build-your-first-shopify-app-a-beginners-guide", // 2026-01-09
    "how-to-not-be-overwhelmed-by-ai", // 2026-01-09
    "how-to-optimize-react", // 2026-01-09
    "neural-networks-explained-using-y-ax-b", // 2026-01-08
    "build-an-ai-powered-flutter-app-with-google-antigravity", // 2026-01-08
    "real-time-systems-for-web-developers-from-theory-to-a-live-go-react-app", // 2026-01-08
    "a-developers-guide-to-proxy-servers", // 2026-01-07
    THE_MATH_BEHIND_ARTIFICIAL_INTELLIGENCE_BOOK, // 2026-01-07
    "how-to-build-agentic-ai-workflows", // 2026-01-07
    "oauth-2-course-for-beginners", // 2026-01-07
    "learn-music-production-with-fl-studio", // 2026-01-07
    "how-to-build-an-embeddable-ai-chatbot-widget-with-cloudflare-workers", // 2026-01-06
    "how-to-create-scatterplots-and-model-data-in-r", // 2026-01-05
  ]
}


const Y2025: SidebarYeargroupTemplate = {
  text: '2025',
  collapsible: true,
  children: [
    // END: 2025
    "how-to-run-a-docker-container-in-aws-lambda", // 2025-12-25
    "how-to-prepare-for-technical-job-interviews-based-on-my-experience-landing-a-job", // 2025-12-25
    "how-to-use-genui-in-flutter-to-build-dynamic-ai-driven-interfaces", // 2025-12-24
    "build-a-support-agent-with-vercel-ai-sdk", // 2025-12-24
    "how-to-test-and-improve-ai-applications-with-an-evaluation-flywheel", // 2025-12-22
    "what-firewalls-really-do-and-why-every-network-still-needs-them", // 2025-12-20
    "how-to-build-a-real-time-ai-gym-coach-with-vision-agents", // 2025-12-20
    "create-a-2d-pixel-art-game-in-unity", // 2025-12-19
    "how-does-an-mcp-work-under-the-hood", // 2025-12-17
    "how-to-debug-kubernetes-apps-when-logs-fail-you-an-ebpf-tracing-handbook", // 2025-12-17
    "supabase-for-beginners", // 2025-12-17
    "how-to-perform-secure-hashing-using-pythons-hashlib-module", // 2025-12-16
    LEARN_HOW_TO_USE_GIT_AND_GITHUB_A_BEGINNER_FRIENDLY_HANDBOOK, // 2025-12-13
    "how-to-use-the-optimistic-ui-pattern-with-the-useoptimistic-hook-in-react", // 2025-12-13
    "learn-n8n-to-design-develop-and-deploy-production-grade-ai-agents", // 2025-12-12
    "how-to-work-with-yaml-in-python-a-guide-with-examples", // 2025-12-11
    "how-to-use-the-polars-library-in-python-for-data-analysis", // 2025-12-11
    "reacts-critical-react2shell-vulnerability-what-you-should-know-and-how-to-upgrade-your-app", // 2025-12-11
    "building-nmt-from-scratch-pytorch-replications-of-7-landmark-papers", // 2025-12-11
    "build-ai-agents-with-langbase", // 2025-12-11
    "how-to-reduce-latency-in-your-generative-ai-apps-with-gemini-and-cloud-run", // 2025-12-10
    "how-to-build-production-grade-generative-ai-applications", // 2025-12-09
    "learn-cloud-security-fundamentals-in-aws-a-guide-for-beginners",  // 2025-12-09
    "how-embedded-analytics-makes-your-app-more-valuable", // 2025-12-09
    "figma-mcp-vs-kombai-frontend-clone-comparison", // 2025-12-09
    "how-to-build-no-code-ai-workflows-using-activepieces", // 2025-12-06
    "git-and-github-crash-course-for-beginners", // 2025-12-05
    "become-an-ai-researcher", // 2025-12-05
    BUILD_AN_ADMIN_DASHBOARD_WITH_SHADCNUI_AND_TANSTACK_START, // 2025-12-04
    "how-to-build-an-ai-powered-rag-chatbot", // 2025-12-04
    "how-to-set-up-cuda-and-wsl2-for-windows-11-including-pytorch-and-tensorflow-gpu", // 2025-12-04
    "how-bluetooth-low-energy-devices-work-gatt-services-and-characteristics-explained", // 2025-12-04
    "how-to-build-your-first-mcp-server-using-fastmcp", // 2025-12-04
    "learn-nestjs-for-beginners", // 2025-12-03
    "learn-r-programming-from-harvard-university", // 2025-12-03
    "how-to-build-an-ai-driven-search-experience-using-meilisearch", // 2025-11-27
    THEMING_AND_CUSTOMIZATION_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS, // 2025-11-27
    "how-to-build-a-secure-authentication-system-with-jwt-and-refresh-tokens", // 2025-11-26
    "learn-css-flexbox-for-beginners-free-2-hour-course", // 2025-11-26
    DEPLOY_YOUR_OWN_COCKROACH_DB_INSTANCE_ON_KUBERNETES_FULL_BOOK_FOR_DEVS, // 2025-11-26
    HOW_CLOSURES_WORK_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVELOPERS, // 2025-11-26
    "simplify-react-components-with-derived-state", // 2025-11-25
    "how-to-manage-your-python-projects-with-poetry", // 2025-11-22
    "how-to-use-the-django-rest-framework", // 2025-11-22
    HOW_TO_USE_NLP_TECHNIQUES_AND_TOOLS_IN_YOUR_PROJECTS_FULL_HANDBOOK, // 2025-11-22
    "a-game-developers-guide-to-understanding-screen-resolution", // 2025-11-19
    "create-a-cute-room-portfolio-with-threejs-blender-javascript", // 2025-11-19
    HOW_TO_USE_TO_DOCKER_WITH_NODEJS_HANDBOOK, // 2025-11-19
    "how-to-compress-your-prompts-and-reduce-llm-costs", // 2025-11-19
    "level-up-your-javascript-detect-smells-and-write-clean-code", // 2025-11-18
    "how-to-build-a-portfolio-website-using-figma-and-ai-tools", // 2025-11-18
    "how-to-add-real-time-web-search-to-your-llm-using-tavily", // 2025-11-18
    "how-to-create-fluid-animations-with-react-native-reanimated-v4", // 2025-11-18
    "intro-to-backend-web-development-nodejs-express-mongodb", // 2025-11-18
    "how-to-get-started-with-pocketbase-build-a-lightweight-backend-in-minutes", // 2025-11-15
    "how-to-implement-dependency-injection-in-fastapi", // 2025-11-14
    "how-bluetooth-socket-settings-power-androids-low-power-island-a-friendly-deep-dive-into-aosps-hidden-energy-saver", // 2025-11-14
    "the-secret-life-of-your-cpu-exploring-the-low-power-island-in-android-bluetooth", // 2025-11-14
    "how-to-keep-llm-outputs-predictable-using-pydantic-validation", // 2025-11-14
    "what-is-toon-how-token-oriented-object-notation-could-change-how-ai-sees-data", // 2025-11-14
    SYSTEM_DESIGN_PATTERNS_IN_ANDROID_BLUETOOTH_FULL_HANDBOOK, // 2025-11-14
    "how-to-solve-5-common-rag-failures-with-knowledge-graphs", // 2025-11-14
    "learn-discrete-mathematics", // 2025-11-13
    "build-complex-workflows-with-n8n-and-master-ai-integration", // 2025-11-13
    "how-to-integrate-vector-search-in-columnar-storage", // 2025-11-13
    "how-to-cut-ai-costs-without-losing-capability-the-rise-of-small-llms", // 2025-11-13
    "how-to-parse-xml-in-python-without-using-external-libraries", // 2025-11-13
    "system-architecture-documentation-best-practices-and-tools", // 2025-11-12
    "how-to-set-up-your-own-google-analytics-alternative-using-umami", // 2025-11-12
    "how-to-run-an-open-source-llm-on-your-personal-computer-run-ollama-locally", // 2025-11-12
    "learn-vuejs-javascript-framework-course", // 2205-11-11
    "vpns-vs-proxies-what-are-the-differences", // 2025-11-08
    "the-state-of-bluetooth-whats-new-whats-possible-and-how-to-use-it", // 2025-11-08
    "choose-the-right-llm-for-your-projects-benchmarking-guide", // 2025-11-08
    HOW_I_BUILT_A_MAKATON_AI_COMPANION_USING_GEMINI_NANO_AND_THE_GEMINI_API, // 2025-11-08
    "how-to-structure-your-readme-file", // 2025-11-07
    "how-to-reduce-round-trip-time-rtt-with-nextjs", // 2025-11-06
    "cryptography-for-beginners-full-python-course-sha-256-aes-rsa-passwords", // 2025-11-06
    "creative-web-development-with-threejs-and-blender", // 2025-11-06
    "private-voice-assistant-using-open-source-tools", // 2025-11-06
    "how-to-use-langchain-and-langgraph-a-beginners-guide-to-ai-workflows", // 2025-11-06
    EVENT_BASED_ARCHITECTURES_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVS, // 2025-11-06
    "global-execution-context-and-temporal-dead-zone-explained", // 2025-11-05
    "how-proto-prototype-and-inheritance-actually-work-in-javascript", // 2025-11-05
    "top-cybersecurity-certifications-to-boost-your-career", // 2025-11-04
    "a-beginners-guide-to-automation-with-n8n", // 2025-11-04
    "how-to-manage-python-packages-with-uv", // 2025-11-03
    "learn-cybersecurity-from-harvard-university", // 2025-10-31
    "clawing-out-of-underperformance", // 2025-10-31
    "how-to-build-your-own-mcp-server-with-python", // 2025-10-31
    "mobile-app-development-with-dart-and-flutter", // 2025-10-30
    "how-to-use-streams-in-flutter", // 2025-10-30
    "how-to-parse-json-in-python-with-examples", // 2025-10-30
    "mcp-vs-apis-whats-the-real-difference", // 2025-10-30
    "build-a-website-screenshot-generator-with-python-and-flask", // 2025-10-30
    "serverless-and-microservices-with-c-and-azure", // 2025-10-30
    "prepare-for-the-kubernetes-administrator-certification-and-pass", // 2025-10-29
    "how-to-manage-assets-in-flutter-using-fluttergen", // 2025-10-29
    "how-to-build-responsive-uis-in-flutter", // 2025-10-29
    "how-to-build-a-chrome-extension-using-javascript-and-manifest-v3", // 2025-10-29
    "how-to-build-your-first-dynamic-performance-test-in-apache-jmeter", // 2025-10-29
    "how-to-build-a-crud-app-with-tanstack-start-and-tanstackdb-with-rxdb-integration", // 2025-10-28
    "how-to-build-secure-ios-apps-in-swift-common-security-pitfalls-and-how-to-fix-them", // 2025-10-28
    "how-to-use-closures-in-go", // 2025-10-28
    "how-to-set-up-a-registry-in-shadcn", // 2025-10-27
    "how-to-work-with-toml-files-in-python", // 2025-10-25
    "how-the-model-context-protocol-works", // 2025-10-25
    "how-to-use-the-model-context-protocol-mcp-with-flutter-and-dart", // 2025-10-25
    HOW_TO_IMPLEMENT_MULTI_THREADING_IN_NODEJS_WITH_WORKER_THREADS_FULL_HANDBOOK, // 2025-10-25
    "improve-developer-experience-with-net-aspire", // 2025-10-24
    "how-do-ai-agents-work", // 2025-10-24
    REACT_HANDBOOK_FOR_BEGINNERS_LEARN_JSX_HOOKS_RENDERING, // 2025-10-23
    HOW_TO_BUILD_A_TO_DO_LIST_MCP_SERVER_USING_TYPESCRIPT, // 2025-10-23
    "how-to-turn-websites-into-llm-ready-data-using-firecrawl", // 2025-10-23
    HOW_TO_BUILD_SCALABLE_AND_PERFORMANT_FLUTTER_APPLICATIONS_A_HANDBOOK_FOR_DEVS, // 2025-10-23
    "how-to-create-and-style-tables-with-vanilla-javascript", // 2025-10-2
    "how-to-build-a-voice-ai-agent-using-open-source-tools", // 2025-10-22
    "master-technical-interviews-by-learning-data-structures-and-algorithms", // 2025-10-22
    "learn-swiftui-and-create-an-ios-app-from-scratch", // 2025-10-22
    "how-to-build-a-full-stack-serverless-app", // 2025-10-22
    "how-to-parse-ini-config-files-in-python-with-configparser", // 2025-10-18
    "concurrency-vs-parallelism-whats-the-difference-and-why-should-you-care", // 2025-10-18
    HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE, // 2025-10-16
    "how-to-optimize-a-graphical-react-codebase", // 2025-10-16
    HOW_TO_CREATE_KUBERNETES_CLUSTER_AND_SECURITY_GROUPS_FOR_PODS_IN_AWS_HANDBOOK, // 2025-10-16
    "firebase-rbac-custom-claims-rules", // 2025-10-15
    "learn-mcp-essentials-and-how-to-create-secure-agent-interfaces-with-fastmcp", // 2025-10-15
    "how-to-cache-golang-api-responses", // 2025-10-15
    "deploy-an-ai-agent-with-amazon-bedrock", // 2025-10-15
    "common-pitfalls-to-avoid-when-analyzing-and-modeling-data", // 2025-10-14
    "how-to-use-strix-the-open-source-ai-agent-for-security-testing", // 2025-10-14
    "how-to-build-ai-workflows-with-n8n", // 2025-10-14
    "pass-the-google-generative-ai-leader-certification-exam", // 2025-10-13
    "integrate-ai-into-your-terminal-using-opencode", // 2025-10-10
    "how-to-securely-deploy-apis-to-amazon-lambda-a-practical-guide", // 2025-10-10
    "how-to-use-react-mui-sidebar-to-build-responsive-customizable-sidebars", // 2025-10-10
    "how-to-containerize-and-deploy-your-nodejs-applications", // 2025-10-10
    "machine-learning-tutorial-how-to-program-without-creating-your-own-algorithms", // 2025-10-10
    "learn-databases-and-sql-from-harvard-university", // 2025-10-09
    "react-project-tutorial-build-an-ai-code-explainer", // 2025-10-09
    "the-history-of-deep-learning-vision-architectures", // 2025-10-09
    "compound-components-pattern-in-react", // 2025-10-09
    "how-to-persist-state-in-time-series-models-with-docker-and-redis", // 2025-10-09
    "the-json-web-token-handbook-learn-to-use-jwts-for-web-authentication", // 2025-10-09
    "how-to-work-with-environment-variables-in-python", // 2025-10-09
    "how-to-test-javascript-apps-from-unit-tests-to-ai-augmented-qa", // 2025-10-09
    HOW_TO_BUILD_AN_ADAPTIVE_TIC_TAC_TOE_AI_WITH_REINFORCEMENT_LEARNING_IN_JAVASCRIPT, // 2025-10-08
    "docker-build-tutorial-learn-contexts-architecture-and-performance-optimization-techniques", // 2025-10-08
    BUILD_A_CUSTOM_AI_CHAT_APPLICATION_WITH_NEXTJS, // 2025-10-07
    "create-a-landing-page-with-bootstrap-5-and-context7-mcp-ai", // 2025-10-07
    "how-to-forecast-time-series-data-with-python-darts", // 2025-10-07
    "learn-how-to-use-pointers-in-go-with-example-code", // 2025-10-07
    "how-to-use-freezed-in-flutter", // 2025-10-06
    "using-transformers-for-real-time-gesture-recognition", // 2025-10-06
    "how-to-use-animations-in-flutter", // 2025-10-04
    "build-a-rate-limiter-with-redis-and-python", // 2025-10-04
    BUILD_AN_AI_CODING_AGENT_WITH_PYTHON_AND_GEMINI, // 2025-10-03
    "machine-learning-vs-deep-learning-vs-generative-ai", // 2025-10-03
    "how-llms-work-under-the-hood", // 2025-10-02
    "become-a-full-stack-developer-with-one-video", // 2025-10-02
    "build-a-full-stack-movie-streaming-app-with-go-react-mongodb-openai", // 2025-10-02
    "how-to-fix-cross-origin-errors", // 2025-10-01
    "implement-the-solid-principles-in-flutter-and-dart", // 2025-10-01
    "common-slice-mistakes-in-go", // 2025-10-01
    "how-does-the-morgan-library-work", // 2025-09-30
    "google-16-kb-page-size-requirement-what-to-do", // 2025-09-27
    "how-to-use-github-from-the-command-line", // 2025-09-27
    "how-to-build-a-google-sheet-ai-agent", // 2025-09-26
    "learn-flutter-hooks-with-code-examples", // 2025-09-26
    "build-and-deploy-an-image-hosting-service-on-sevalla", // 2025-09-26
    "build-an-enterprise-grade-ai-project", // 2025-09-25
    "how-to-publish-an-npm-package", // 2025-09-25
    HOW_TO_USE_DEPENDENCY_INJECTION_IN_GO, // 2025-09-25
    "fix-memory-leaks-in-react-apps", // 2025-09-25
    "optimize-search-in-javascript-with-debouncing", // 2025-09-24
    "code-an-llm-from-scratch-theory-to-rlhf", // 2025-09-23
    "integrate-facial-recognition-authentication-in-a-social-application", // 2025-09-23
    "how-to-choose-the-right-nextjs-authentication-library", // 2025-09-23
    "how-to-build-advanced-ai-agents", // 2025-09-22
    "how-to-tokenize-text-in-python", // 2025-09-20
    "a-brief-introduction-to-sqlite", // 2025-09-19
    "nano-banana-for-image-generation", // 2025-09-19
    "store-data-locally-with-isar-in-flutter", // 2025-09-19
    "prepare-for-the-databricks-data-engineer-associate-certification-exam-and-pass", // 2025-09-19
    "master-authentication-and-authorization-in-aspnet", // 2025-09-19
    "build-a-multimodal-translator-for-accessible-education", // 2025-09-18
    "how-does-cosine-similarity-work", // 2025-09-18
    "how-to-use-loops-in-c", // 2025-09-17
    "how-to-use-objectbox-in-flutter", // 2025-09-17
    "how-does-bluetooth-le-secure-pairing-work", // 2025-09-14
    HOW_TO_WORK_WITH_COLLECTIONS_IN_GO_USING_THE_STANDARD_LIBRARY_HELPERS, // 2025-09-13
    "run-python-gui-in-github-codespaces", // 2025-09-13
    "how-transformer-models-work-for-language-processing", // 2025-09-13
    "why-front-end-developers-should-understand-uiux-design", // 2025-09-12
    "prompt-engineering-cheat-sheet-for-gpt-5", // 2025-09-12
    "build-secure-web-applications-with-php-symfony-and-mongodb", // 2025-09-11
    "extend-crud-operations-to-align-with-business-workflows", // 2025-09-11
    "learn-game-development-by-building-your-first-platformer-with-godot", // 2025-09-10
    "how-to-design-accessible-browser-extensions", // 2025-09-10
    "how-to-store-data-locally-using-hive-in-flutter", // 2025-09-09
    "how-to-automate-api-documentation-updates-with-github-actions-and-openapi-specifications", // 2025-09-09
    "build-production-ready-web-apps-with-hono", // 2025-09-09
    "build-smart-expense-tracker-with-python-and-llms", // 2025-09-09
    "how-to-submit-an-app-to-the-ios-app-store", // 2025-09-08
    "how-to-use-postman-scripts", // 2025-09-08
    "how-to-get-started-with-navigation-in-flutter-using-autoroute", // 2025-09-08
    "what-is-new-in-go", // 2025-09-06
    "arrays-slices-and-maps-in-go-a-quick-guide-to-collection-types", // 2025-09-06
    "how-to-build-an-upload-service-in-flutter-web-with-firebase", // 2025-09-06
    "how-to-build-an-ai-study-planner-agent-using-gemini-in-python", // 2025-09-06
    "how-to-fine-tune-large-language-models", // 2025-09-04
    "how-to-enhance-images-with-neural-networks",  // 2025-09-04
    "how-to-get-started-with-gorouter-in-flutter", // 2025-09-04
    "how-to-perform-sentence-similarity-check-using-sentence-transformers", // 2025-09-04
    "how-the-nodejs-event-loop-works", // 2025-09-04
    "graph-algorithms-in-python-bfs-dfs-and-beyond", // 2025-09-04
    "build-an-ai-coding-agent-in-python", // 2025-09-03
    "how-to-save-and-share-flutter-widgets-as-images-a-complete-production-ready-guide", // 2025-09-03
    HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS, // 2025-09-03
    "common-open-source-contribution-myths-debunked", // 2025-09-02
    "build-ai-accessibility-tools-with-python", // 2025-09-01
    "how-to-read-and-write-deeply-partitioned-files-using-apache-spark", // 2025-09-01
    "how-to-debug-kubernetes-pods-with-traceloop-a-complete-beginners-guide", // 2025-08-30
    "how-to-build-a-snake-game-using-phaserjs", // 2025-08-30
    "how-to-build-your-ai-demos-with-gradio", // 2025-08-28
    "create-3d-web-experiences-with-javascript-and-threejs", // 2025-08-28
    "caching-a-nextjs-api-using-redis-and-sevalla", // 2025-08-28
    "how-to-handle-permissions-in-flutter-for-beginners", // 2025-08-28
    "prepare-for-the-google-professional-cloud-architect-certification-exam-and-pass", // 2025-08-27
    "use-arduinos-for-computer-vision", // 2205-08-27
    "how-to-build-micro-frontends-in-react-with-vite-and-module-federation", // 2025-08-27
    HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
    "how-to-build-an-advice-generator-chrome-extension-with-manifest-v3", // 2025-08-26
    "how-webgl-and-threejs-power-interactive-online-stores", // 2025-08-26
    "how-bag-of-words-works", // 2025-08-25
    "how-to-deploy-a-kubernetes-app-on-aws-eks", // 2025-08-22
    "how-to-automate-flutter-testing-and-builds-with-github-actions-for-android-and-ios", // 2025-08-22
    "how-to-set-up-firebase-crashlytics-in-a-flutter-app-ios-and-android", // 2025-08-21
    "how-to-build-a-tic-tac-toe-game-with-phaserjs", // 2025-08-21
    "how-to-deploy-a-flutter-web-app-to-firebase-hosting-with-github-actions", // 2025-08-21
    "learn-key-system-design-principles-behind-high-traffic-platforms-like-gaming-and-job-discovery", // 2025-08-21
    "a-brief-introduction-to-ruby", // 2025-08-21
    "building-an-ai-powered-e-commerce-chat-assistant-with-mongodb", // 2025-08-20
    "what-are-dtos-java", // 2025-08-20
    "how-to-convert-your-website-into-an-android-app-using-bubblewrap", // 2025-08-20
    "how-to-assign-unique-ids-to-express-api-requests-for-tracing", // 2025-08-20
    "code-and-train-qwen3-from-scratch", // 2025-08-19
    "create-a-real-time-gesture-to-text-translator", // 2025-08-18
    "how-to-deploy-a-nextjs-api-with-postgresql-and-sevalla", // 2025-08-18
    "how-to-build-an-always-listening-network-connectivity-checker-in-flutter-using-bloc", // 2025-08-18
    "deep-reinforcement-learning-in-natural-language-understanding", // 2025-08-16
    "github-cli-wsl2-guide", // 2025-08-15
    "how-ai-is-changing-the-way-we-code", // 2025-08-15
    HOW_TO_DESIGN_STRUCTURED_DATABASE_SYSTEMS_USING_SQL_FULL_BOOK, // 2025-08-14
    "integrate-tailwind-with-electron", // 2025-08-14
    "learn-nextjs-15-caching-and-rendering", // 2025-08-14
    GET_STARTED_WITH_ASPNET_CORE_AND_GRPC_HANDBOOK, // 2025-08-13
    "what-wordpress-development-looks-like-in-the-age-of-ai", // 2025-08-13
    "learn-devsecops-and-api-security", // 2025-08-12
    "how-to-choose-the-best-programming-languages-libraries-and-patterns", // 2025-08-11
    "how-to-fix-the-python-enoent-error-when-setting-up-mcp-servers-a-complete-guide", // 2025-08-09
    "learn-time-series-forecasting-in-python", // 2025-08-08
    "pass-the-google-cloud-associate-cloud-engineer-exam", // 2025-08-08
    "how-to-replicate-figma-designs-in-flutter", // 2025-08-08
    "key-metrics-that-can-make-or-break-your-startup", // 2025-08-08
    "how-to-free-up-and-automatically-manage-disk-space-for-wsl-on-windows-1011", // 2025-08-07
    "choose-the-right-language-js-vs-c-sharp", // 2025-08-07
    "how-to-implement-zero-trust-authentication-in-your-web-apps", // 2025-08-07
    THE_NEXTJS_15_STREAMING_HANDBOOK, // 2025-08-07
    "improve-web-accessibility-with-landmarks", // 2025-08-06
    "learn-react-and-tailwind-css-for-front-end-development", // 2025-08-04
    "embedded-swift-a-modern-approach-to-low-level-programming", // 2025-08-02
    "how-to-deploy-a-nextjs-api-to-production-using-sevalla", // 2025-08-02
    "how-infinite-loops-work-in-c", // 2025-08-02
    AI_IN_FINANCE_HANDBOOK, // 2025-08-02
    "how-to-push-silent-updates-in-flutter-using-shorebird", // 2025-08-02
    "extract-insights-from-text-using-named-entity-recognition", // 2025-08-01
    SHARED_STATE_COMPLEXITY_IN_REACT_HANDBOOK, // 2025-08-01
    "learn-enterprise-ai-embeddings-rag-and-multimodal-agents-using-amazon-nova-and-bedrock", // 2025-08-01
    "algorithm-analysis-deep-dive", // 2025-08-01
    "improve-your-technical-writing-skills-to-advance-your-career", // 2025-08-01
    "what-is-unicode-the-secret-language-behind-every-text-you-see", // 2025-07-31
    "how-to-use-mongodb-with-go", // 2025-07-31
    "how-to-upload-large-objects-to-s3-with-aws-cli-multipart-upload", // 2025-07-31
    "how-to-boost-conversions-with-ux-focused-microcopy", // 2025-07-29
    "how-to-build-database-seed-scripts-for-your-node-application", // 2025-07-29
    "object-oriented-design-patterns-with-java", // 2025-07-29
    HOW_TO_INTEGRATE_FIREBASE_INTO_YOUR_FLUTTER_APPLICATIONS_A_HANDBOOK_FOR_DEVELOPERS, // 2025-07-25
    "how-to-use-ai-effectively-in-your-dev-projects", // 2025-07-24
    "a-beginner-developers-guide-to-scrum", // 2025-07-24
    "learn-typescript-in-1-hour", // 2025-07-23
    "how-to-build-robust-networking-layers-in-swift-with-openapi", // 2025-07-23
    "vps-vs-paas-how-to-choose-a-hosting-solution", // 2025-07-23
    "helpful-built-in-functions-in-cpp", // 2025-07-23
    "data-structure-and-algorithm-patterns-for-leetcode-interviews", // 2025-07-22
    "implement-vgg-from-scratch-with-pytorch-deep-learning-theory", // 2025-07-22
    "spring-vs-spring-boot-choosing-a-java-framework", // 2025-07-22
    "how-to-build-simpler-accordion-menus-with-html-details", // 2025-07-21
    HOW_TO_BUILD_A_TELEHEALTH_APP_USING_STREAM_VIDEO_AND_CHAT_SDK_IN_REACT, // 2025-07-19
    "how-to-deploy-a-static-web-app-on-aws-with-amplify-lambda-api-gateway-and-dynamodb", // 2025-07-18
    "shadcn-ui-dropdown-menu", // 2025-07-18
    "how-ai-agents-remember-things-vector-stores-in-llm-memory", // 2025-07-17
    "how-to-revert-a-migration-in-django", // 2025-07-17
    "protect-github-repos-from-malicious-clones", // 2025-07-17
    "learn-interactive-data-visualization-with-svelte-and-d3", // 2025-07-17
    "how-to-activate-your-django-virtual-environment", // 2025-07-17
    "learn-how-to-build-security-into-ai", // 2025-07-17
    "how-to-document-governing-procedures-for-open-source-communities", // 2025-07-17
    "how-to-build-a-sustainable-open-source-contribution-routine", // 2025-07-17
    "how-in-memory-caching-works-in-redis", // 2025-07-17
    "how-to-create-an-aws-free-tier-account", // 2025-07-16
    "build-a-word-search-game-using-html-css-and-javascript", // 2025-07-15
    "the-javascript-error-handling-handbook", // 2025-07-12
    "build-and-deploy-a-polished-ai-project-and-get-sales", // 2025-07-10
    HOW_TO_USE_THE_THIS_KEYWORD_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVS, // 2025-07-10
    "transform-json-data-schema", // 2025-07-10
    "how-to-use-a-resistive-soil-moisture-sensor", // 2025-07-10
    "how-to-deploy-a-nextjs-blog-on-sevalla", // 2025-07-10
    "how-to-vibe-code-with-help-from-n8n", // 2025-07-09
    "how-to-use-pytest-a-guide-to-testing-in-python", // 2025-07-09
    "how-to-use-constructors-in-java-a-beginners-guide", // 2025-07-09
    "what-are-json-web-tokens-jwt", // 2025-07-08
    "how-to-work-with-react-forms", // 2025-07-07
    HOW_TO_BUILD_PRODUCTION_READY_FULL_STACK_APPS_WITH_THE_MERN_STACK, // 2025-07-07
    "build-a-google-calendar-clone-with-php-mysql-and-javascript", // 2025-07-04
    "top-application-monitoring-tools-for-developers", // 2025-07-03
    WHEN_TO_USE_ASYNCAWAIT_VS_PROMISES_IN_JAVASCRIPT, // 2025-07-02
    "how-to-fetch-api-data-in-react-using-axios", // 2025-07-02
    "how-to-use-the-view-transition-api", // 2025-07-02
    "beginners-guide-to-cloud-cybersecurity", // 2025-07-02
    "javascript-frameworks-for-game-developers", // 2025-07-01
    "how-to-audit-android-accessibility-with-the-accessibility-scanner-app", // 2025-07-01
    "how-to-set-up-coolify-in-aws-ec2", // 2025-06-30
    "how-to-use-local-notifications-in-flutter", // 2025-06-27
    "routing-and-multi-screen-development-in-flutter-for-beginners", // 2025-06-27
    "learn-the-evolution-of-the-transformer-architecture-used-in-llms", // 2025-06-26
    "how-to-schedule-tasks-in-red-hat-enterprise-linux", // 2025-06-26
    "an-animated-introduction-to-web-development-from-back-to-front", // 2025-06-26
    "top-hosting-platforms-for-indie-hackers", // 2025-06-26
    HOW_TO_BUILD_A_CUSTOM_MCP_SERVER_WITH_TYPESCRIPT_A_HANDBOOK_FOR_DEVELOPERS, // 2025-06-26
    "build-a-langgraph-composio-powered-discord-bot", // 2025-06-25
    "build-and-deploy-a-calendly-clone-with-google-calendar-integration", // 2025-06-24
    LEARN_EMBEDDED_SYSTEMS_FIRMWARE_BASICS_HANDBOOK_FOR_DEVS, // 2025-06-24
    KUBERNETES_NETWORKING_TUTORIAL_FOR_DEVELOPERS, // 2025-06-24
    IMPLEMENT_A_SERVICE_WORKER_WITH_WORKBOX_IN_A_PWA, // 2025-06-23
    "how-to-choose-a-web-application-firewall-for-web-security", // 2025-06-22
    "powerful-motion-graphics-frameworks-for-developers", // 2025-06-21
    "start-a-career-in-technical-writing-through-open-source", // 2025-06-21
    "build-secure-ssr-authentication-with-supabase-astro-and-cloudflare-turnstile", // 2025-06-21
    "how-to-write-documentation-that-increases-sign-ups", // 2025-06-20
    "use-php-to-calculate-the-area-of-a-triangle", // 2025-06-20
    "how-loops-work-in-php-beginners-guide", // 2025-06-19
    THE_DATA_COMMUNICATION_AND_NETWORKING_HANDBOOK, // 2025-06-19
    "build-a-conversational-ai-chatbot-with-stream-chat-and-react", // 2025-06-18
    THE_LOGIC_PHILOSOPHY_AND_SCIENCE_OF_SOFTWARE_TESTING_HANDBOOK_FOR_DEVELOPERS, // 2025-06-18
    "beginners-guide-to-cloud-data-analytics", // 2025-06-17
    HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
    "configure-network-interfaces-in-linux", // 2025-06-17
    "how-to-work-with-queues-in-typescript", // 2025-06-17
    HOW_TO_BUILD_A_REALTIME_CHAT_APP_WITH_ANGULAR_20_AND_SUPABASE, // 2025-06-17
    "an-animated-introduction-to-programming-with-python", // 2025-06-17
    "learn-mlops-by-creating-a-youtube-sentiment-analyzer", // 2205-06-15
    THE_NESTJS_HANDBOOK_LEARN_TO_USE_NEST_WITH_CODE_EXAMPLES, // 2025-06-14
    "how-to-build-a-medical-chatbot-with-flutter-and-gemini", // 2025-06-14
    "how-vue-composables-work", // 2025-06-14
    "how-to-improve-your-phones-privacy", // 2025-06-14
    "how-attackers-steal-data-from-websites-and-how-to-stop-them", // 2025-06-12
    GET_LINUX_SYSTEM_INFO_THROUGH_CLI, // 2025-06-11
    "apple-code-signing-handbook", // 2025-06-11
    "deploy-to-vercel-with-github-actions", // 2025-06-11
    "learn-the-mern-stack-in-2025", // 2025-06-10
    "protect-remote-workforce-from-cyber-attacks", // 2025-06-06
    COMPLETE_MICRO_FRONTENDS_GUIDE, // 2025-06-06
    "best-choice-openfeign-or-webclient", // 2025-06-06
    FROM_COMMIT_TO_PRODUCTION_HANDS_ON_GITOPS_PROMOTION_WITH_GITHUB_ACTIONS_ARGO_CD_HELM_AND_KARGO, // 2025-06-06
    "c-game-development-with-raylib", // 2025-06-05
    "learn-godot-course-for-beginners-in-spanish", // 2025-06-04
    "general-chemistry-college-course", // 2025-06-04
    THE_OPEN_SOURCE_LLM_AGENT_HANDBOOK, // 2025-06-03
    THE_FRONT_END_MONITORING_HANDBOOK, // 2025-06-03
    "why-public-wi-fi-is-dangerous-and-how-to-protect-yourself", // 2025-06-03
    HOW_TO_CODE_LINKED_LISTS_WITH_TYPESCRIPT_HANDBOOK, // 2025-06-03
    "a-beginners-guide-to-graphs", // 2025-06-03
    BUILD_A_MULTILAYER_PERCEPTRON_WITH_EXAMPLES_AND_PYTHON_CODE, // 2025-05-31
    "how-microfrontends-work-iframes-to-module-federation", // 2025-05-30
    HOW_TO_BUILD_A_SIMPLE_PORTFOLIO_BLOG_WITH_NEXTJS, // 2025-05-30
    "how-to-sort-dates-efficiently-in-javascript", // 2025-05-30
    LEETCODE_DSA_CONCEPTS_HANDBOOK, // 2025-05-30
    "learn-python-for-data-science-full-course", // 2025-05-30
    BUILD_AN_AI_POWERED_COOKING_ASSISTANT_WITH_FLUTTER_AND_GEMINI, // 2025-05-28
    "how-attackers-target-travelers-and-how-to-defend-yourself", // 2025-05-29
    "the-agentic-ai-handbook", // 2025-05-28
    "master-rest-api-development-with-net-9", // 2025-05-28
    "build-your-own-vit-model-from-scratch", // 2025-05-28
    "best-aws-services-for-frontend-deployment", // 2025-05-28
    "how-to-use-your-raspberry-pi-headlessly-with-vs-code-and-ssh", // 2025-05-27
    "the-architecture-of-mathematics-and-how-developers-can-use-it-in-code", // 2025-05-24
    "how-to-use-react-19-in-pcf-components", // 2025-05-23
    "learn-vuejs-in-this-beginners-course", // 2025-05-23
    "deploy-fastapi-postgresql-app-on-render", // 2025-05-23
    "an-animated-introduction-to-elixir", // 2025-05-23
    "master-database-management-systems", // 2025-05-22
    "how-to-refactor-complex-codebases", // 2025-05-22
    "how-javascript-lint-rules-work-and-why-abstract-syntax-trees-matter", // 2025-05-22
    "learn-langgraph-and-build-conversational-ai-with-python", // 2025-05-21
    "how-cybercriminals-crack-your-passwords-and-how-to-stay-one-step-ahead", // 2025-05-19
    "how-dns-works-the-internets-address-book", // 2025-05-15
    LOAD_BALANCING_WITH_AZURE_APPLICATION_GATEWAY_AND_AZURE_LOAD_BALANCER, // 2025-05-15
    "build-slim-fast-docker-images-with-multi-stage-builds", // 2025-05-15
    "learn-vite-for-a-better-web-development-workflow", // 2025-05-14
    "how-web-services-work-with-examples", // 2025-05-14
    "master-kotlin-and-android-60-hour-course", // 2025-05-14
    "how-hackers-exploit-web-applications-and-how-to-prevent-them", // 2025-05-13
    "automate-compliance-and-fraud-detection-in-finance-with-mlops", // 2025-05-13
    "learn-object-oriented-programming-in-typescript", // 2025-05-12
    HOW_TO_BECOME_AN_ANALYTICAL_PROGRAMMER_COMPARE_FIVE_PROJECTS, // 2025-05-12
    "make-it-operations-more-efficient-with-aiops", // 2025-05-10
    "what-is-technical-debt-and-how-do-you-manage-it", // 2025-05-10
    "prepare-for-your-ios-interview", // 2025-05-09
    "how-to-use-arrow-functions-in-php", // 2025-05-09
    "free-genai-65-hour-bootcamp", // 2025-05-09
    "a-brief-introduction-to-web-components", // 2025-05-09
    "recursive-types-in-typescript-a-brief-exploration", // 2025-05-08
    THE_FRONT_END_PERFORMANCE_OPTIMIZATION_HANDBOOK,// 2025-05-07
    "how-to-secure-mobile-apis-in-flutter", // 2025-05-07
    "how-to-create-documentation-with-docspage", // 2025-05-07
    "build-a-local-ai", // 2025-05-07
    "how-to-create-serverless-ai-agents-with-langbase-docs-mcp-server-in-minutes", // 2025-05-07
    "improve-you-c-skills-by-coding-an-audio-plugin", // 2025-05-06
    "how-to-build-a-dynamic-wardrobe-app-with-react-drag-and-drop", // 2025-05-05
    "how-to-write-good-api-docs", // 2025-05-03
    "how-to-improve-your-code-quality-with-sonarqube", // 2025-05-03
    LEARN_KUBERNETES_HANDBOOK_DEVS_STARTUPS_BUSINESSES, // 2025-05-03
    "django-crash-course-for-beginners", // 2025-05-02
    "how-incremental-static-regeneration-isr-works-in-nextjs", // 2025-05-02
    "a-brief-introduction-to-react", // 2025-05-02
    HOW_IPV4_WORKS_A_HANDBOOK_FOR_DEVELOPERS, // 2025-05-01
    "how-to-get-your-first-saas-customers", // 2025-05-01
    "how-to-get-user-model-in-django", // 2025-05-01
    ORACLE_ERP_TEST_AUTOMATION_GUIDE, // 2025-05-01
    "how-to-create-accessible-and-user-friendly-forms-in-react", // 2025-04-30
    "learn-college-calculus-and-implement-with-python", // 2025-04-30
    "how-to-register-models-in-django-admin", // 2025-04-29
    HOW_TO_BUILD_A_PRODUCTION_READY_DEVOPS_PIPELINE_WITH_FREE_TOOLS, // 2025-04-29
    "how-to-build-a-website-from-scratch-start-to-finish-walkthrough", // 2025-04-29
    "how-to-enable-cors-in-django", // 2025-04-29
    "turn-ubuntu-2404-into-a-kvm-hypervisor", // 2025-04-29
    "how-to-automate-mobile-testing-strategies", // 2025-04-29
    "how-to-create-models-in-your-django-project", // 2025-04-26
    "how-to-harden-your-nodejs-apis-security-best-practices", // 2025-04-26
    "how-to-change-your-django-secret-key-without-breaking-your-app", // 2025-04-25
    "how-ux-and-marketing-are-saying-the-same-things-differently", // 2025-04-25
    "code-your-own-llama-4-llm-from-scratch", // 2025-04-25
    "how-to-automate-information-gathering-for-ethical-hackers-autorecon-tutorial", // 2025-04-25
    "what-is-q-in-django-and-why-its-super-useful", // 2025-04-24
    "how-to-create-an-ai-powered-bot", // 2025-04-24
    "all-about-javascript-arrays", // 2025-04-24
    "how-to-change-the-password-of-a-superuser-in-django", // 2025-04-23
    "essential-machine-learning-concepts-animated", // 2025-04-23
    "what-is-typecasting-in-go", // 2025-04-22
    "how-to-use-a-foreign-key-in-django", // 2025-04-22
    "how-to-use-postgresql-in-django", // 2025-04-22
    "how-to-write-a-good-conference-talk-proposal", // 2025-04-22
    "what-makes-code-vulnerable-and-how-to-fix-it", // 2025-04-22
    "how-to-export-your-database-in-django", // 2025-04-22
    "build-autonomous-agents-using-prompt-chaining-with-ai-primitives", // 2025-04-22
    "how-to-dockerize-your-django-project", // 2025-04-19
    "how-to-use-celery-in-django", // 2025-04-19
    "learn-laravel-by-building-a-medium-clone", // 2025-04-18
    "data-loading-with-python-and-ai", // 2025-04-18
    "how-to-copy-objects-in-python", // 2025-04-18
    SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
    "how-to-build-a-public-grafana-based-solar-monitoring-dashboard-in-home-assistant", // 2025-04-17
    "how-to-send-emails-with-django", // 2025-04-17
    "cto-vs-cpo-roles-and-responsibilities-of-chief-technical-officer-and-chief-product-officer", // 2025-04-17
    "serverless-architecture-with-aws-lambda", // 2025-04-17
    "how-to-create-a-json-web-token-in-the-django-rest-framework", // 2205-04-17
    "an-animated-introduction-to-sql-learn-to-query-relational-databases", // 2025-04-17
    "how-to-build-a-rest-api-in-django", // 2025-04-16
    "how-to-build-rag-ai-agents-with-typescript", // 2025-04-16
    "nestjs-unit-testing-e2e-testing-guide", // 2025-04-16
    "how-to-build-a-graphql-api-in-django", // 2025-04-16
    "how-php-type-juggling-works-explained-with-code-examples", // 2025-04-16
    BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R, // 2025-04-15
    "automate-cicd-with-github-actions-streamline-workflow", // 2025-04-15
    "how-to-use-css-text-wrap-property", // 2025-04-14
    "set-up-a-proxmox-cluster-virtualization-basics", // 2025-04-14
    "how-to-use-django-signals-in-your-projects", // 2025-04-14
    "use-typespec-for-documenting-and-modeling-apis", // 2025-04-12
    "train-your-own-llm", // 2025-04-11
    "how-to-extend-the-django-user-model", // 2025-04-10
    "how-to-use-lazygit-to-improve-your-git-workflow", // 2025-04-10
    "learn-clojure-programming-basics", // 2025-04-10
    "learn-lynx-to-create-javascript-mobile-apps", // 2025-04-10
    BUILD_A_MULTILINGUAL_SOCIAL_RECIPE_APP_WITH_FLUTTER_AND_STRAPI,// 2025-04-09
    "c-setup-and-installation-tools-cmake-vcpkg-docker-and-copilot", // 2025-04-09
    "add-live-chat-to-your-applications-with-rocketchat", // 2025-04-07
    "vulnerabilities-vs-exploits-for-ethical-hackers", // 2025-04-05
    "use-wireshark-filters-to-analyze-network-traffic", // 2025-04-03
    THE_CRYPTOGRAPHY_HANDBOOK_RSA_ALGORITHM, // 2025-04-03
    "how-to-deploy-a-nodejs-application-on-aws", // 2025-04-03
    "code-a-full-stack-instagram-clone-with-laravel-and-mongodb", // 2025-04-02
    "fetch-api-vs-axios-vs-alova", // 2025-04-02
    "understand-and-code-deepseek-v3", // 2025-04-02
    BUILD_A_TEAM_OF_AI_AGENTS_FOR_YOUR_WEBSITE_FOR_FREE, // 2025-04-01
    WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
    "deploy-a-restful-web-service-on-microsoft-azure-app-service", // 2025-03-29
    "set-up-a-home-vpn-using-tailscale-on-a-raspberry-pi", // 2025-03-29
    "send-emails-in-python-using-mailtrap-smtp-and-the-email-api", // 2025-03-28
    "learn-the-top-excel-formulas-and-functions", // 2025-03-27
    "learn-programming-in-cpp", // 2025-03-27
    "how-to-recreate-figma-components-in-penpot", // 2025-03-27
    "create-microservices-with-nestjs", // 2025-03-27
    "host-llms-locally-in-docker-on-azure", // 2025-03-27
    "what-is-site-reliability-engineering", // 2025-03-27
    "extract-youtube-analytics-data-and-analyze-in-python", // 2025-03-27
    "how-to-connect-your-aws-ec2-instance-to-vs-code", // 2025-03-26
    "observability-in-cloud-native-applications", // 2025-03-26
    "how-to-orchestrate-aws-lambda-with-graphql-and-apollo-connectors", // 2025-03-26
    "how-to-use-pythons-built-in-profiling-tools-examples-and-best-practices", // 2025-03-26
    "host-a-static-website-on-aws-s3-and-cloudfront", // 2025-03-25
    "how-to-use-testcontainers-in-net", // 2025-03-26
    "create-a-send-email-function-using-nodemailer-and-oauth2", // 2025-03-25
    "learn-api-fundamentals-and-architecture", // 2025-03-22
    "learn-any-language-with-ai", // 2025-03-21
    "build-a-full-stack-ai-note-taking-app-with-nextjs-and-supabase", // 2025-03-21
    PYTHON_MAGIC_METHODS_PRACTICAL_GUIDE, // 2025-03-21
    "why-security-audits-are-important", // 2025-03-20
    "how-to-write-effective-prompts-for-ai-agents-using-langbase", // 2025-03-20
    THE_WEB_ACCESSIBILITY_HANDBOOK, // 2025-03-19
    "automate-alert-provisioning-with-the-signoz-terraform-provider", // 2025-03-18
    "how-to-debug-and-prevent-buffer-overflows-in-embedded-systems", // 2025-03-18
    "web-scraping-with-rselenium-chrome-driver-and-rvest", // 2025-03-17
    "connect-read-process-sensor-data-on-microcontrollers-for-beginners", // 2025-03-15
    "learn-aws-incognito-for-authentication", // 2025-03-14
    "how-to-exploit-the-eternalblue-vulnerability-on-windows", // 2025-03-14
    "data-synchronization-for-edge-computing", // 2025-03-13
    "javascript-essentials", // 2025-03-13
    BECOME_A_FULL_STACK_DEVELOPER_AND_GET_A_JOB, // 2025-03-13
    "how-to-run-a-sprint-retrospective-start-stop-continue-method", // 2025-03-13
    "how-to-enforce-type-safety-in-formdata-with-typescript", // 2025-03-10
    "learn-software-design-basics", // 2025-03-08
    "how-to-create-a-python-siem-system-using-ai-and-llms", // 2025-03-08
    "learn-pytorch-in-five-projects", // 2025-03-07
    "learn-machine-learning-concepts-plus-generative-ai", // 2025-03-06
    "create-a-simple-mmo-game-in-unity", // 2025-03-06
    "how-to-build-a-mern-stack-to-do-app", // 2025-03-05
    HOW_TO_BUILD_A_SOCIAL_LEARNING_PLATFORM_USING_NEXTJS_STREAM_AND_SUPABASE, // 2025-03-04
    "learn-git-through-gamification", // 2025-03-02
    "how-to-use-zod-for-react-api-validation", // 2025-03-01
    "learn-linear-algebra-for-machine-learning", // 2025-02-27
    "build-an-ai-chat-application-with-the-mern-stack", // 2025-02-27
    "build-a-vision-transformer-from-scratch", // 2025-02-27
    "how-to-code-a-crossy-road-game-clone-with-react-three-fiber", // 2025-02-27
    "if-else-vs-switch-case-in-javascript", // 2025-02-27
    "how-to-build-a-reusable-usesearch-hook-in-react", // 2025-02-26
    "cold-start-problem-in-recommender-systems", // 2025-02-26
    "how-to-run-latex-projects-locally-for-free-on-windows", // 2025-02-26
    "speed-up-website-loading", // 2025-02-25
    "how-to-code-a-crossy-road-game-clone-with-threejs", // 2025-02-21
    "how-to-create-a-deepseek-r1-api-in-r-with-plumber", // 2025-02-21
    HOW_TO_BUILD_A_REPLIT_CLONE_WITH_SOCKETIO_MONACO_EDITOR_AND_COPILOTKIT, // 2025-02-21
    "secure-ways-to-access-deepseek-using-third-party-apps", // 2025-02-21
    "learn-kubernetes-and-eks-for-deployment", // 2025-02-21
    "how-to-build-an-aspnet-core-mvc-web-app", // 2025-02-20
    "build-a-serverless-ai-agent-for-generating-cold-emails", // 2025-02-19
    "how-to-work-with-openapi-in-go", // 2025-02-19
    "learn-user-management-in-rhel-a-comprehensive-guide", // 2025-02-19
    "set-up-kubernetes-network-policy-and-secure-your-cluster", // 2025-02-18
    HOW_TO_USE_CLASSES_IN_JAVASCRIPT_HANDBOOK, // 2025-02-18
    "shadow-ai-hidden-risks-and-challenges", // 2025-02-18
    "how-to-use-fakelogger-to-make-testing-easier-in-net", // 2025-02-18
    "backend-as-a-service-beginners-guide", // 2025-02-17
    "build-a-memory-game-in-react", // 2025-02-14
    "learn-a-level-computer-science-concepts", // 2025-02-14
    "how-to-write-tests-using-the-nodejs-test-runner-and-mongodb-memory-server", // 2025-02-14
    "how-to-set-up-a-front-end-development-project", // 2025-02-13
    "ssh-authentication-with-github-under-the-hood", // 2025-02-13
    "what-are-logs-in-programming", // 2025-02-12
    "beginners-guide-to-penetration-testing-cybersecurity", // 2025-02-08
    HOW_TO_CREATE_AN_NPM_LIBRARY, // 2025-02-08
    LEARN_TYPESCRIPT_WITH_REACT_HANDBOOK, // 2025-02-08
    "how-to-integrate-rtk-query-with-redux-toolkit", // 2025-02-07
    "ai-engineering-roadmap", // 2025-02-07
    "what-is-polymorphism-in-python-example", // 2025-02-07
    CLUSTERING_IN_PYTHON_A_MACHINE_LEARNING_HANDBOOK, // 2025-02-06
    "build-an-analytical-dashboard-with-nextjs", // 2025-02-06
    "build-a-full-stack-app-with-nextjs-and-strapi", // 2025-02-05
    HOW_TO_BUILD_SCALABLE_ACCESS_CONTROL_FOR_YOUR_WEB_APP, // 2025-02-05
    NEXT_GEN_HEALTHCARE_WITH_AI_EPIGENETICS_AND_BIOENGINEERING, // 2025-02-05
    "how-to-use-the-vim-text-editor-intro-for-devs", // 2025-02-05
    "tips-for-writing-clean-code", // 2025-02-05
    "how-to-choose-a-cloud-development-environment", // 2025-02-05
    "vyper-and-python-smart-contracts-on-blockchain-course", // 2025-02-04
    "learn-async-programming-in-typescript-promises-asyncawait-and-callbacks", // 2025-02-01
    "langchain-alternatives-for-building-ai-and-agentic-workflows", // 2025-01-31
    "what-is-a-process-id-process-management-tutorial", // 2025-01-31
    "learn-the-basics-of-api-security", // 2025-01-31
    "how-to-build-dependent-dropdowns-in-react", // 2025-01-30
    THE_CLEAN_CODE_HANDBOOK, // 2025-01-30
    "how-to-run-a-great-sprint-review-actionable-insights", // 2025-01-30
    "master-object-oriented-programming-in-python", // 2025-01-30
    "create-a-basic-cicd-pipeline-with-webhooks-on-linux", // 2025-01-29
    "essential-cli-tui-tools-for-developers", // 2025-01-29
    "java-collections-framework-reference-guide", // 2025-01-29
    "how-to-build-an-application-with-aws-lambda", // 2025-01-29
    "free-courses-top-cs-universities", // 2025-01-28
    "how-to-use-deepseek-r1", // 2025-01-28
    "build-a-semantic-book-recommender-using-an-llm-and-python", // 2025-01-28
    "what-are-scripts-and-how-do-they-work", // 2025-01-27
    "how-to-use-collections-in-csharp", // 2025-01-24
    "how-to-develop-with-codeigniter-on-ubuntu-environment-setup", // 2025-01-24
    "how-to-use-granular-segmentation-with-feature-flags", // 2025-01-24
    "start-learning-typescript-beginners-guide", // 2025-01-24
    "keycloak-identity-and-access-management", // 2025-01-23
    "create-a-wordpress-website", // 2025-01-23
    "kubernetes-cluster-observability-with-prometheus-and-grafana-on-aws", // 2025-01-22
    "learn-metasploit-for-beginners", // 2025-01-22
    "build-a-real-time-intrusion-detection-system-with-python", // 2025-01-21
    "integrate-discord-webhooks-with-nextjs-15-example-project", // 2025-01-21
    "how-to-use-langbase-memory-agents", // 2025-01-18
    "how-to-run-an-effective-daily-scrum", // 2025-01-18
    "understanding-deep-learning-research-tutorial-theory-code-and-math", // 2025-01-16
    "learn-to-use-github-actions-step-by-step-guide", // 2025-01-16
    "simplify-python-library-rpm-packaging-with-mock-and-podman", // 2024-01-16
    "how-to-programmatically-highlight-text-with-the-css-custom-highlight-api", // 2025-01-16
    "build-a-dynamic-web-scraper-app-with-playwright-and-react", // 2025-01-15
    "learn-the-lisp-programming-language", // 2025-01-15
    "how-to-set-up-social-authentication-with-strapi-and-nuxtjs", // 2025-01-15
    AI_IN_AGRICULTURE_BOOK, // 2025-01-15 
    "build-a-simple-portfolio-website-with-html-and-css", // 2025-01-14
    "learn-relational-database-basics-key-concepts-for-beginners", // 2025-01-14
    "use-mermaid-javascript-library-to-create-flowcharts", // 2025-01-13
    "how-to-make-flowcharts-with-mermaid", // 2025-01-13
    "guide-to-rhel-linux-basics", // 2025-01-11
    "what-is-semantic-matching-find-words-in-a-document-using-nlp", // 2025-01-10
    "what-is-the-language-server-protocol-easier-code-editing-across-languages", // 2025-01-09
    "talk-to-databases-using-ai-build-a-sql-query-data-extractor", // 2025-01-09
    "learn-generative-ai-in-23-hours", // 2025-01-09
    "create-christmas-icons-with-javascript-and-html", // 2025-01-09
    "how-to-discover-hidden-subdomains-as-an-ethical-hacker", // 2025-01-08
    "how-to-run-integration-tests-with-github-service-containers", // 2025-01-08
    "svm-kernels-how-to-tackle-nonlinear-data-in-machine-learning", // 2025-01-04
    "build-a-real-time-network-traffic-dashboard-with-python-and-streamlit", // 2025-01-04
    "server-sent-events-vs-websockets", // 2025-01-04
    "a-beginners-guide-to-terraform-infrastructure-as-code-in-practice", // 2025-01-04
    "how-to-make-learning-to-code-easier-by-focusing-on-the-fundamentals", // 2025-01-03
    "optimize-nextjs-web-apps-for-better-performance", // 2025-01-02
  ]
}

const Y2024: SidebarYeargroupTemplate = {
  text: '2024',
  collapsible: true,
  children: [
    // END: 2024
    "mobile-app-development-with-react-native", // 2024-12-30
    "how-to-become-a-web-developer-beginners-guide", // 2024-12-23
    "how-to-run-open-source-llms-on-your-own-computer-using-ollama", // 2024-12-21
    "classes-in-c-sharp-handbook-with-examples", // 2024-12-20
    "build-a-honeypot-with-python", // 2024-12-20
    "aws-solutions-architect-professional-sap-c02-certification-course", // 2024-12-20
    "learn-game-development-with-javascript-and-kaplay", // 2024-12-20
    "build-smarter-spring-boot-applications-with-spring-ai", // 2024-12-20
    "make-llms-better-at-math-with-ai-agents", // 2024-12-19
    "what-to-do-if-you-dont-get-into-outreachy", // 2024-12-19
    "how-to-write-user-stories-for-beginners", // 2024-12-17
    "how-to-build-a-reusable-keyboard-shortcut-listener-component-in-react", // 2024-12-17
    "how-to-automate-branch-specific-netlify-configurations-with-a-bash-script", // 2024-12-17
    "create-and-send-email-templates-using-react-email-and-resend-in-nextjs", // 2024-12-14
    "build-a-web-application-security-scanner-with-python", // 2024-12-13
    "learn-elasticsearch-with-a-comprehensive-beginner-friendly-course", // 2024-12-13
    "learn-how-math-can-make-your-code-better-by-coding-polyrhythms", // 2024-12-13
    "build-a-video-subtitle-generator-using-the-gemini-api", // 2024-12-11
    "how-django-mvt-architecture-works", // 2024-12-11
    "how-to-build-a-weather-app-with-r-shiny", // 2024-12-10
    "svelte-i18n-and-localization-made-easy", // 2024-12-06
    "how-to-use-wpscan-to-keep-your-wordpress-site-secure", // 2024-12-06
    "learn-continuous-integration-delivery-and-deployment", // 2024-12-06
    "learn-arduino-in-spanish-course-for-beginners", // 2024-12-05
    "nextjs-vs-react-differences", // 2024-12-05
    "build-multilingual-apps-with-i18n-in-react", // 2024-12-05
    "how-to-write-code-thats-easy-to-read", // 2024-12-05
    "how-to-write-better-variable-names", // 2024-12-05
    "how-to-contribute-to-open-source-projects-as-a-beginner", // 2024-12-05
    "build-a-stable-diffusion-vae-from-scratch-using-pytorch", // 2024-12-04
    "how-to-perform-code-reviews-in-tech-the-painless-way", // 2024-12-04
    "learn-google-sheets-course-for-beginners", // 2024-12-04
    "how-to-set-up-google-auth-in-laravel-apps", // 2024-12-04
    CREATE_A_MINIMAL_API_IN_NET_CORE_HANDBOOK, // 2024-12-03
    THE_MICROSERVICES_BOOK_BUILD_AND_MANAGE_SERVICES_IN_THE_CLOUD, // 2024-11-29
    "how-to-build-a-memory-card-game-using-react", // 2024-11-28
    "learn-event-driven-architecture-by-building-a-saas-application", // 2024-11-28
    "learn-react-2024", // 2024-11-28
    "how-hackers-use-command-execution-to-break-into-systems", // 2024-11-27
    "handle-mongodb-migrations-with-ts-migrate-mongoose", // 2024-11-27
    "aws-ec2-how-to-host-a-website-with-user-data-scripts", // 2024-11-27
    "local-ai-development-with-ollama-course", // 2024-11-27
    "simplify-aws-multi-account-management-with-terraform-and-gitops", // 2024-11-26
    "an-introduction-to-docker-and-containers-for-beginners", // 2024-11-26
    "rbac-community-dashboard-with-nuxt", // 2024-11-23
    "handling-forms-nextjs-server-actions-zod", // 2024-11-23
    LEARN_PYTHON_FOR_JAVASCRIPT_DEVELOPERS_HANDBOOK, // 2024-11-22
    "zig-zag-css-loaders", // 2024-11-21
    "learn-redux-and-redux-toolkit-for-state-management", // 2024-11-20
    "how-to-address-ios-accessibility-challenges-using-swiftui", // 2024-11-20
    "build-a-flexible-api-with-feature-flags-using-open-source-tools", // 2024-11-20
    "understanding-modern-development-frameworks-guide-for-devs", // 2024-11-20
    "build-a-scalable-url-shortener-with-distributed-caching-using-redis", // 2024-11-20
    "build-rate-limiting-system-using-redis-and-lua", // 2024-11-20
    "create-meme-generator-using-html-canvas", // 2024-11-20
    "how-to-set-up-zigbee2mqtt-with-docker", // 2024-11-20
    "how-to-implement-event-driven-data-processing", // 2024-11-19
    "how-to-benchmark-your-code-in-csharp", // 2024-11-19
    "build-a-real-time-multiplayer-tic-tac-toe-game-using-websockets-and-microservices", // 2024-11-16
    "what-happens-when-you-visit-a-website", // 2024-11-16
    "how-to-support-multiple-languages-in-flutter", // 2024-11-15
    "create-a-full-stack-spotify-clone-with-flutter", // 2024-11-15
    "how-to-use-design-patterns-in-java-with-spring-boot", // 2024-11-15
    "how-to-install-and-configure-xampp-properly-to-avoid-errors-when-you-close-the-app", // 2024-11-14
    "how-javascripts-temporal-proposal-will-change-datetime-functions", // 2024-11-14
    "how-to-reverse-engineer-a-website", // 2024-11-14
    "build-deploy-a-full-stack-dating-app", // 2024-11-13
    "key-golang-concepts-for-beginner-go-devs", // 2024-11-13
    "how-to-build-a-dropbox-like-distributed-file-storage-system-using-minio-and-grpc", // 2024-11-13
    "how-to-build-multi-module-projects-in-spring-boot-for-scalable-microservices", // 2024-11-13
    "how-to-simplify-your-git-commands-with-git-aliases", // 2024-11-12
    "host-a-website-on-aws-ec2-using-a-css-template", // 2024-11-08
    "useful-nmap-scripts-for-ethical-hackers", // 2024-11-08
    "set-semantic-versioning-for-net", // 2024-11-08
    "build-your-own-rag-chatbot-with-javascript", // 2024-11-08
    "learn-the-foundations-of-machine-learning-and-artificial-intelligence", // 2024-11-08
    "how-to-set-up-automated-github-workflows-for-python-react-apps", // 2024-11-08
    "how-to-use-langchain-and-gpt-to-analyze-multiple-documents", // 2024-11-07
    "how-to-write-clean-code-tips-for-developers", // 2024-11-06
    "how-to-integrate-tailwind-with-django", // 2024-11-05
    "how-to-launch-an-ec2-instance-and-a-web-server-using-httpd", // 2024-11-05
    "api-crud-course-in-spanish-learn-nodejs-express-mongodb-and-authentication", // 2024-11-05
    "how-to-fuzz-test-golang-http-services", // 2024-11-05
    "become-an-open-source-master", // 2024-11-05
    "less-common-html-elements-and-how-to-use-them", // 2024-11-05
    "how-to-handle-complex-use-cases-in-api-specs", // 2024-11-04
    "top-cybersecurity-certifications-for-devs", // 2024-11-01
    "learn-generative-ai-for-developers", // 2024-11-01
    "how-to-write-extension-methods-in-csharp", // 2024-10-30
    "remove-all-saved-posts-from-facebook-using-javascript", // 2024-10-30
    "how-to-use-developer-tools-to-debug-javascript-in-the-browser", // 2024-10-30
    "smart-pointers-in-rust-with-code-examples", // 2024-10-30
    "merge-multiple-google-docs-with-apps-script-or-google-docs-api", // 2024-10-30
    "improve-and-restructure-codebase-with-ai-tools", // 2024-10-29
    "tools-for-open-source-intelligence-gathering", // 2024-10-29
    "how-message-queues-make-distributed-systems-more-reliable", // 2024-10-28
    "google-dorking-how-to-find-hidden-information-on-the-web", // 2024-10-26
    "how-to-deploy-your-project-on-vercel", // 2024-10-26
    "write-cleaner-javascript-code-with-the-ternary-operator", // 2024-10-26
    "object-oriented-programming-in-python-interview-questions", // 2024-10-25
    "fine-grained-authorization-in-java-and-springboot", // 2024-10-25
    "code-a-full-stack-ai-powered-email-saas", // 2024-10-25
    "prepare-for-and-pass-the-google-cloud-digital-leader-certification-exam", // 2024-10-25
    "build-a-private-hacking-lab-with-virtualbox", // 2024-10-25
    "what-are-the-solid-principles-in-csharp", // 2024-10-25
    "build-crud-app-react-and-convex", // 2024-10-24
    "how-to-secure-javascript-applications", // 2024-10-24
    "what-is-a-floating-point-arithmetic-problem", // 2024-10-24
    "build-a-simple-secure-chat-system-with-netcat", // 2024-10-24
    "how-to-use-skeleton-screens-to-improve-perceived-website-performance", // 2024-10-24
    "how-to-automate-documentation-conversion-with-pandoc-in-cicd-pipelines", // 2024-10-24
    "filling-css-loaders", // 2024-10-24
    "build-your-own-wheel-of-names", // 2024-10-24
    "build-chat-app-with-stomp-and-react", // 2024-10-23
    "how-to-pass-additional-arguments-to-nextjs-server-actions", // 2024-10-23
    "learn-to-use-claude-ai", // 2024-10-23
    "how-to-build-a-callout-component-for-your-astro-blog", // 2024-10-22
    "connect-to-your-ec2-instance-using-mobaxterm", // 2024-10-22
    "conditional-statements-in-csharp-if-switch-and-more", // 2024-10-22
    "llm-powered-apps-langchain-vs-llamaindex-vs-nim", // 2024-10-22
    "how-to-perform-a-web-accessibility-audit", // 2024-10-19
    "beginners-guide-to-cloud-computing-with-aws", // 2024-10-18
    "code-a-sonic-infinite-runner-game-in-javascript", // 2024-10-18
    "mobile-app-development-course-with-react-native-supabase-nextjs", // 2024-10-16
    "how-to-maintain-soc-2-compliance", // 2024-10-16
    "object-relational-mapping-in-nodejs-with-sequelize-orm", // 2024-10-17
    "build-a-full-stack-book-store-app-using-react-node-mongodb", // 2024-10-16
    "microsoft-excel-keyboard-shortcuts", // 2024-10-16
    "how-to-self-host-a-container-registry", // 2024-10-16
    "how-to-merge-word-files-using-nodejs", // 2024-10-16
    "aws-security-specialty-certification-study-tips", // 2024-10-16
    "rounded-and-curved-edge-css-shapes", // 2024-10-15
    "how-to-design-and-build-ui-components-with-ai", // 2024-10-15
    "binary-exponentiation-algorithm-explained-with-examples", // 2024-10-15
    "how-cdns-improve-performance-in-front-end-projects", // 2024-10-15
    "create-database-documentation-using-dbdocs-with-dbml", // 2024-10-15
    "build-a-countdown-timer-with-react-step-by-step", // 2024-10-14
    "large-language-models-for-developers-and-businesses", // 2024-10-12
    "how-to-use-git-stash-to-manage-code", // 2024-10-11
    REACT_INTERVIEW_PREP_HANDBOOK, // 2024-10-11
    "learn-tailwind-css-by-building-a-responsive-product-card", // 2024-10-11
    "python-zip-function-explained-with-examples", // 2024-10-10
    "learn-databases-in-depth", // 2024-10-10
    "prepare-to-pass-the-aws-certified-ai-practitioner-certification", // 2024-10-10
    "essential-secure-design-principles-for-developers", // 2024-10-10
    "build-a-documentation-site-using-react-and-docusaraus", // 2024-10-10
    "key-cybersecurity-concepts-for-career", // 2024-10-09
    "javascript-refresher-for-react-beginners", // 2024-10-09
    "how-to-use-switch-case-in-arduino-control-leds", // 2024-10-08
    "improve-hacking-skills-by-playing-wargames", // 2024-10-08
    "getting-started-with-matplotlib", // 2024-10-08
    "create-desktop-apps-with-electron-react-and-typescript", // 2024-10-08
    "what-are-pre-rendering-and-hydration-in-web-dev", // 2024-10-07
    "how-to-design-and-develop-web-apis-essential-guidelines", // 2024-10-07
    "hack-your-first-machine-a-guide-for-aspiring-security-enthusiasts", // 2024-10-03
    "how-to-run-r-programs-directly-in-jupyter-notebook-locally", // 2024-10-03
    "create-a-front-end-portfolio-project-with-nextjs-and-threejs", // 2024-10-03
    "react-best-practices-ever-developer-should-know", // 2024-10-03
    "understand-how-expressjs-works-by-building-your-own-server-multiplexer-from-scratch", // 2024-10-03
    "how-to-start-your-open-source-journey-beginners-guide", // 2024-10-03
    "how-to-create-linux-device-drivers", // 2024-10-03
    "improve-front-end-development-workflow-with-zenui-library", // 2024-10-03
    "the-power-of-wordlists-why-every-ethical-hacker-needs-one", // 2024-10-03
    "how-i-built-a-custom-video-conferencing-app-with-stream-and-nextjs", // 2024-10-03
    "how-to-run-database-migrations-in-kubernetes", // 2024-10-02
    "how-to-use-medusa-for-fast-multi-protocol-brute-force-attacks-security-tutorial", // 2024-10-02
    LEARN_HTTP_METHODS_LIKE_GET_POST_AND_DELETE_A_HANDBOOK_WITH_CODE_EXAMPLES, // 2024-10-02
    "how-to-use-tooltips-in-jetpack-compose", // 2024-10-02
    WORK_WITH_SQLITE_IN_PYTHON_HANDBOOK, // 2024-10-02
    "integrate-wordpress-with-nextjs", // 2024-10-02
    "authenticate-react-app-using-firebase", // 2024-10-02
    "new-javascript-array-methods-to-help-you-write-better-cleaner-code", // 2024-10-02
    "learn-aspnet-core-mvc-with-net-9", // 2024-10-02
    "improve-your-data-science-skills-by-solving-kaggle-challenges", // 2024-09-30
    "new-react-19-features-you-should-know-with-code-examples", // 2024-09-30
    "how-to-start-building-projects-with-llms", // 2024-09-30
    "how-to-use-ssh-to-connect-to-github-guide-for-windows", // 2024-09-27
    "pass-the-microsoft-365-certified-fundamentals-ms-900-exam", // 2024-09-26
    "end-to-end-machine-learning-course-project", // 2024-09-26
    "tools-for-code-reuse", // 2024-09-25
    "learn-react-hooks-with-example-code", // 2024-09-25
    "flutter-streams-and-services", // 2024-09-25
    "how-to-work-with-sql-databases-in-go", // 2024-09-24
    "learn-cuda-programming", // 2024-09-24
    "create-react-reusable-modal-component", // 2024-09-24
    "boost-web-performance-with-prefetching", // 2024-09-23
    "how-to-write-benchmark-tests-for-your-golang-functions", // 2024-09-23
    "ai-chatbot-with-spring-react-docker", // 2024-09-23
    "how-to-get-a-memory-map-of-your-system-using-bios-interrupts", // 2024-09-23
    "ecs-monitoring-explained-with-examples", // 2024-09-23
    "how-to-create-a-nextjs-pwa", // 2024-09-21
    "master-object-oriented-programming-and-design-patterns-in-c", // 2024-09-19
    "learn-how-to-secure-api-servers", // 2024-09-19
    "how-to-use-css-to-improve-web-accessibility", // 2024-09-19
    "use-the-farm-stack-to-develop-full-stack-apps", // 2024-09-18
    "how-to-handle-side-effects-in-jest", // 2024-09-16
    "how-to-set-up-eslint-prettier-stylelint-and-lint-staged-in-nextjs", // 2024-09-17
    "javascript-timer-how-to-set-a-timer-function-in-js", // 2024-09-16
    "use-the-javascript-selection-api-to-build-a-rich-text-editor", // 2024-09-16
    "how-to-be-a-productive-developer", // 2024-09-13
    "how-to-use-chart-js-for-interactive-data-visualization", // 2024-09-12
    "how-to-build-an-expense-tracker-with-html-css-and-javascript", // 2024-09-11
    "how-event-handling-works-in-vue-3-guide-for-devs", // 2024-09-12
    "pass-the-azure-ai-engineer-associate-certification-ai-102", // 2024-09-10
    "shodan-what-to-know-about-the-internets-most-dangerous-search-engine", // 2024-09-10
    HOW_AI_AGENTS_CAN_SUPERCHARGE_LANGUAGE_MODELS_HANDBOOK, // 2024-09-10
    "what-are-type-predicates-in-typescript", // 2024-09-10
    "implement-api-rate-limiting-in-strapi", // 2024-09-10
    "golang-statically-and-dynamically-linked-go-binaries", // 2024-09-10
    "how-to-transform-an-angular-appl-with-signals", // 2024-09-10
    "essential-javascript-concepts-before-react", // 2024-09-10
    "how-the-comma-ok-idiom-and-package-system-work-in-go", // 2024-09-09
    "how-to-use-html-attributes-to-make-your-websites-and-apps-more-accessible", // 2024-09-06
    "what-are-lifetimes-in-rust-explained-with-code-examples", // 2024-09-06
    "what-is-cache-poisoning-and-how-to-avoid-it", // 2024-09-05
    "how-to-manage-your-open-source-project-with-github", // 2024-09-05
    "what-is-speedy-web-compiler", // 2024-09-05
    "learn-the-mern-stack-by-building-a-store", // 2024-09-04
    "master-multimodal-data-analysis-with-llms-and-python", // 2024-09-04
    "what-is-rate-limiting-web-apis", // 2024-09-04
    "skills-you-need-to-become-a-backend-developer-roadmap", // 2024-09-03
    "how-to-build-a-rag-pipeline-with-llamaindex", // 2024-08-30
    "design-first-vs-logic-first-approach", // 2024-08-29
    "build-a-shopping-cart-backend-with-spring-boot-and-spring-security", // 2024-08-28
    "how-to-use-gpt-to-analyze-large-datasets", // 2024-08-28
    "how-to-implement-server-sent-events-in-go", // 2024-08-28
    "how-to-handle-file-uploads-in-nestjs-with-multer", // 2024-08-28
    "react-compiler-complete-guide-react-19", // 2024-08-27
    "excel-for-data-visualization", // 2024-08-27
    "learn-java-testing-with-selenium", // 2024-08-27
    "how-to-build-an-accessible-modal-with-example-code", // 2024-08-27
    "how-to-create-interactive-html-prototypes", // 2024-08-27
    "how-to-blend-images-in-rust-using-pixel-math", // 2024-08-27
    "how-to-future-proof-your-software-engineering-career-for-the-age-of-agi", // 2024-08-23
    "create-a-macos-app-with-react-native", // 2024-08-22
    "learn-to-use-the-gemini-ai-multimodal-model", // 2024-08-22
    "how-to-build-a-serverless-crud-rest-api", // 2024-08-22
    "how-to-create-software-architecture-diagrams-using-the-c4-model", // 2024-08-21
    "what-is-css-subgrid", // 2024-08-21
    "how-to-build-good-coding-habits", // 2024-08-21
    "how-to-effectively-manage-unique-identifiers-at-scale", // 2024-08-20
    "git-cheat-sheet-helpful-git-commands-with-examples", // 2024-08-20
    "master-video-editing-with-davinci-resolve", // 2024-08-20
    "how-to-generate-financial-press-reviews-using-ai", // 2024-08-20
    HOW_TO_SECURE_A_NEXTJS_AI_APPLICATION_DEPLOYED_ON_VERCEL, // 2024-08-19
    "how-to-read-and-write-files-with-nodejs", // 2024-08-19
    "how-to-use-variables-and-data-types-in-javascript", // 2024-08-19
    "variables-and-constants-in-go", // 2024-08-19
    "vm-data-protection-best-practices", // 2024-08-16
    "a-beginners-guide-to-large-language-models", // 2024-08-15
    "how-asynchronous-programming-works-in-rust", // 2024-08-16
    "create-color-picker-using-html-css-and-javascript", // 2024-08-15
    "integration-tests-using-testcontainers", // 2024-08-14
    "learn-ml5js-for-machine-learning-in-javascript", // 2024-08-14
    "how-to-implement-message-queues-in-your-backend-applications", // 2024-08-14
    "graceful-shutdowns-k8s-go", // 2024-08-14
    "merge-word-documents-in-python", // 2024-08-13
    "what-is-a-component-library-when-to-build-your-own", // 2024-08-13
    "simplify-aws-multi-account-management", // 2024-08-13
    "get-mongodb-url-to-connect-to-a-nodejs-application", // 2024-08-13
    "how-to-match-parentheses-in-javascript-without-using-regex", // 2024-08-13
    "ultimate-aws-certified-developer-associate-dva-c02-course-from-andrew-brown", // 2024-08-12
    "relative-vs-dynamic-routing-in-react", // 2024-08-12
    "how-java-hashmaps-work-internal-mechanics-explained", // 2024-08-10
    "typescript-for-beginners-guide", // 2024-08-08
    "how-to-build-an-ai-model-for-predicting-data-with-python", // 2024-08-08
    "host-your-first-project-on-github", // 2024-08-08
    "create-a-pc-game-using-javascript", // 2024-08-07
    "what-is-a-kalman-filter-with-python-code-examples", // 2024-08-07
    "react-common-mistakes", // 2024-08-06
    "learn-about-operating-systems-in-depth", // 2024-08-06
    "basic-control-theory-with-python", // 2024-08-06
    "how-to-index-nextjs-pages-with-indexnow", // 2024-08-06
    "how-to-build-an-event-app-with-node-js", // 2024-08-05
    "encoding-and-decoding-data-in-golang", // 2024-08-05
    "how-to-set-up-grafana-on-ec2", // 2024-08-02
    "build-an-invoice-saas-app-with-next-js-and-neon-postgres", // 2024-08-01
    "learn-rag-fundamentals-and-advanced-techniques", // 2024-08-01
    "how-to-add-jwt-based-authentication-in-nest-js", // 2024-07-31
    "learn-c-sharp-for-unity-in-spanish", // 2024-07-31
    "prompt-engineering-basics", // 2024-07-29
    USING_ENTITY_FRAMEWORK_CORE_WITH_MONGODB, // 2024-07-29
    "use-local-storage-in-blazor-apps", // 2024-07-29
    "build-a-crud-app-spring-boot-neon-postgres", // 2024-07-26
    "creational-design-patterns-in-java", // 2024-07-26
    "generative-models-for-data-augmentation", // 2024-07-26
    "what-is-recursion", // 2024-07-25
    "learn-system-design-principles", // 2024-07-25
    "build-a-sticky-notes-app-with-react-and-appwrite", // 2024-07-25
    "how-to-build-an-interpretable-ai-deep-learning-model", // 2024-07-24
    "how-to-build-a-quantum-ai-model", // 2024-07-24
    "comparable-vs-comparator-explained-in-java", // 2024-07-23
    "build-a-bitcoin-to-usd-calculator", // 2024-07-22
    "react-context-api-tutorial-examples", // 2024-07-22
    "how-to-use-enhanced-enums-in-dart", // 2024-07-22
    "how-to-implement-instant-search-with-flask-and-htmx", // 2024-07-22
    "migrate-a-flutter-application-from-getit-to-bloc", // 2024-07-19
    "next-js-performance-optimization", // 2024-07-19
    "learn-javascript-reactivity-build-signals-from-scratch", // 2024-07-18
    "use-react-router-to-build-single-page-applications", // 2024-07-18
    "pass-the-github-advanced-security-certification-exam", // 2024-07-17
    "create-24-css-projects", // 2024-07-17
    "server-side-rendering-in-next-js-for-improved-seo", // 2024-07-17
    "how-to-deploy-node-js-app-on-azure", // 2024-07-17
    "what-are-monte-carlo-methods", // 2024-07-17
    "multithreading-for-beginners", // 2024-07-16
    "getting-started-in-cybersecurity", // 2024-07-16
    "how-to-use-linq", // 2024-07-16
    "difference-between-usememo-and-usecallback-hooks", // 2024-07-16
    "how-to-set-up-a-ci-cd-pipeline-with-husky-and-github-actions", // 2024-07-15
    "generics-in-java", // 2024-07-13
    "learn-linux-for-beginners-book-basic-to-advanced", // 2024-07-12
    "what-is-trpc", // 2024-07-11
    "learn-asynchronous-javascript", // 2024-07-11
    "how-to-deploy-a-web-app", // 2024-07-11
    "more-secure-authentication-from-passwords-to-passkeys", // 2024-07-11
    "how-to-upgrade-node-and-jest-while-on-react-scripts-v4", // 2024-07-11
    "how-to-use-python-generators", // 2024-07-10
    "how-to-send-http-requests-using-javascript", // 2024-07-11
    "nextjs-clerk-neon-fullstack-development", // 2024-07-10
    "build-a-counter-button-with-react", // 2024-07-10
    "use-python-sdk-to-build-a-web-scraper", // 2024-07-10
    "improve-user-experience-with-optimistic-ui-swr", // 2024-07-09
    "prepare-to-pass-the-aws-sysops-administrator-associate-soa-c02-certification", // 2024-07-09
    "learn-typescript-with-interactive-lessons", // 2024-07-09
    "how-to-use-pandoc", // 2024-07-09
    "knowledge-distillation-in-deep-learning-models", // 2024-07-09
    "how-to-integrate-spring-boot-with-gatling", // 2024-07-08
    "build-a-vue-ecommerce-app-using-msw", // 2024-07-08
    "what-is-a-markov-chain", // 2024-07-08
    "upload-large-files-with-aws", // 2024-07-08
    "how-to-use-callback-functions-in-javascript", // 2024-07-04
    "build-a-meditation-app-with-react-native-expo-router", // 2024-07-03
    HOW_DATA_FLOWS_IN_REDUX, // 2024-07-03
    "react-19-actions-simpliy-form-submission-and-loading-states", // 2024-07-02
    "excel-vs-google-sheets-tables", // 2024-07-03
    "improve-your-javascript-projects-with-build-tools", // 2024-07-02
    "go-for-absolute-beginners", // 2024-07-01
    "infinite-scrolling-in-react", // 2024-07-01
    "media-queries-vs-container-queries", // 2024-06-28
    "mastering-shadcn-ui-components", // 2024-06-28
    "how-to-change-background-color-with-javascript", // 2024-06-29
    "migrate-from-play-core-library", // 2024-06-26
    "build-a-rag-chatbot-agent-cloud-google-sheets", // 2024-06-26
    "how-to-create-database-migrations-in-go", // 2024-06-26
    "pyspark-for-beginners", // 2024-06-26
    "scope-closures-and-hoisting-in-javascript", // 2024-06-26
    "whats-new-in-react-19", // 2024-06-25
    "create-an-ml-model-with-azure-machine-learning-designer", // 2024-06-25
    "react-how-to-validate-user-input", // 2024-06-24
    "breakpoints-for-responsive-web-design", // 2024-06-24
    "when-to-use-npm-packages", // 2024-06-24
    "mastering-vim-your-guide-to-efficient-text-editing", // 2024-06-24
    "introduction-to-solid-principles", // 2024-06-24
    "what-are-controlled-and-uncontrolled-components-in-react", // 2024-06-22
    "generative-ai-handbook", // 2024-06-21
    "learn-to-create-a-3d-rpg-game-with-godot", // 2024-06-20
    "best-practices-for-accessibility-in-web-development", // 2024-06-20
    "how-to-use-time-to-live-in-event-driven-architecture", // 2024-06-19
    "for-else-loop-in-python", // 2024-06-19
    "php-arrays-how-to-rebuild-the-football-team-cards-with-php-and-mongodb", // 2024-06-18
    "decorators-in-python-tutorial", // 2024-06-18
    "a-non-technical-introduction-to-generative-ai", // 2024-06-18
    "building-intelligent-apps-with-mistral-ai", // 2024-06-18
    "what-is-trunk-based-development", // 2024-06-18
    "how-to-create-a-mansory-layout-using-html-and-css", // 2024-06-18
    "how-to-improve-your-digital-security-and-privacy", // 2024-06-18
    "how-to-host-static-sites-on-azure-static-web-apps", // 2024-06-18
    "a-guide-to-object-oriented-programming-principles", // 2024-06-18
    "how-to-enhance-embedded-links-in-react-with-microlinks", // 2024-06-18
    "first-class-functions-and-closures-in-python", // 2024-06-18
    "auto-scaling-and-load-balancing", // 2024-06-17
    "how-to-handle-keyerror-exceptions-in-python", // 2024-06-18
    "how-the-black-scholes-equation-works-python-examples", // 2024-06-17
    "how-to-create-multi-page-animations-using-framer-motion-and-react-router-dom", // 2024-06-17
    "lambda-functions-in-python", // 2024-06-14
    "free-linux-crash-course-with-labs", // 2024-06-13
    "how-to-use-viewing-patterns-in-your-website-design", // 2024-06-12
    "learn-threejs-by-building-five-projects", // 2024-06-12
    "retrieval-augmented-generation-rag-handbook", // 2024-06-11
    "learn-high-level-system-design-by-building-a-youtube-clone", // 2024-06-11
    "learn-python-for-data-science-hands-on-projects-with-eda-ab-testing-business-intelligence", // 2024-06-11
    "how-to-fix-python-installation-errors-on-mac", // 2024-06-10
    "unit-testing-in-python", // 2024-06-10
    "how-to-create-notice-blocks-in-markdown", // 2024-06-10
    "weakmap-and-weakset-in-javascript", // 2024-06-07
    "real-time-chat-with-go-fiber-htmx", // 2024-06-06
    "master-the-azure-devops-engineer-expert-certification-az-400", // 2024-06-06
    "learn-how-to-build-a-decentralized-file-storage-system-with-go", // 2024-06-05
    "the-javascript-this-keyword-explained-with-examples", // 2024-06-05
    "linear-algebra-roadmap", // 2024-06-04
    "python-coding-challenges-for-beginners", // 2024-06-04
    "build-a-youtube-clone-with-flutter-firebase-and-riverpod", // 2024-06-04
    "learn-to-code-rest-apis-using-nextjs-14", // 2024-06-04
    APPLIED_DATA_SCIENCE_WITH_PYTHON_BOOK, // 2024-06-04
    BUILD_AND_DEPLOY_SMART_CONTRACT_RUST_GEAR_PROTOCOL, // 2024-06-04
    "how-to-build-a-rating-component-with-the-react-compound-component-pattern", // 2024-06-04
    "comparing-iac-tools-aws-cdk-cloudformation-terraform", // 2024-06-03
    "add-auth-to-flutter-apps-with-supabase-auth-ui", // 2024-06-03
    "automated-unit-testing-with-testgen-llm-and-cover-agent", // 2024-06-02
    "how-suz-hinton-went-from-dev-to-white-hat-hacker-podcast-126", // 2024-05-31
    "javascript-prototypal-inheritance", // 2024-05-31
    "learn-the-basics-of-go-by-building-a-full-stack-web-app-with-react-and-go", // 2024-05-30
    "complete-c-programming-course-from-dr-chuck", // 2024-05-30
    "react-context-api-explained-with-examples", // 2024-05-30
    "how-do-numerical-conversions-work", // 2024-05-30
    "rust-tutorial-build-a-json-parse", // 2024-05-29
    "linear-algebra-crash-course-mathematics-for-machine-learning-and-generative-ai", // 2024-05-28
    "build-an-eks-cluster-using-aws-local-zones-with-aws-cdk", // 2024-05-28
    "react-19-new-hooks-explained-with-examples", // 2024-05-28
    "a-guide-to-the-node-js-event-loop", // 2024-05-28
    "how-to-manipulate-strings-in-javascript", // 2024-05-24
    "build-crud-operations-with-dotnet-core-handbook", // 2024-05-24
    "minimum-viable-product-between-an-idea-and-the-product", // 2024-05-24
    "pass-the-aws-certified-solutions-architect-associate-certification", // 2024-05-23
    "how-to-secure-your-django-app", // 2024-05-23
    JS_INTERVIEW_PREP_HANDBOOK, // 2024-05-22
    "how-to-style-react-components", // 2024-05-22
    "javascript-class-handbook", // 2024-05-20
    "how-to-become-an-open-source-maintainer", // 2024-05-21
    "how-to-create-a-rest-api-without-a-server", // 2024-05-20
    "how-to-make-your-flutter-package-privacy-manifest-compatible", // 2024-05-20
    "zustand-vs-usestate-how-to-manage-state-in-react", // 2024-05-15
    "how-to-store-data-locally-in-react-native-expo",  // 2024-05-13
    "how-to-handle-events-in-react-19", // 2024-05-13
    "how-to-create-a-react-chatbot", // 2024-05-11
    "build-a-qr-code-generator-using-nodejs-nextjs-azure-blob-storage", // 2024-05-10
    "how-to-handle-concurrency-in-go", // 2024-05-10
    "how-to-create-objects-in-javascript",  // 2024-05-10
    "javascript-remove-char-from-string", // 2024-05-10
    "how-to-install-python-on-a-mac", // 2024-05-09
    "php-array-handbook", // 2024-05-08
    "how-to-run-postgres-in-kubernetes",  // 2024-05-08
    "react-native-splash-screen", // 2024-05-08
    "oauth2-resourceserver-with-spring-security", // 2024-05-08
    EMPIRE_STATE_BUILDING_RUN_UP_ANALYSIS_WITH_PYTHON, // 2024-05-09
    "learn-git-in-detail-to-manage-your-code", // 2024-05-08
    "pass-the-github-actions-certification-exam", // 2024-05-08
    "deep-learning-course-math-and-applications", // 2024-05-08
    "how-to-use-git-submodules", // 2024-05-08
    "how-js-string-concatenation-works", // 2024-05-08
    "how-is-flutter-platform-agnostic", // 2024-05-07
    "understand-javascript-closures", // 2024-05-07
    "how-to-use-react-devtools", // 2024-05-06
    "what-is-amazon-ec2-auto-scaling", // 2024-05-06
    "react-usereducer-hook", // 2024-05-03
    "run-sql-like-queries-on-cplusplus-files", // 2024-05-02
    "how-to-build-a-realtime-chart-with-react-and-pusher", // 2024-05-02
    "higher-order-functions-explained", // 2024-05-03
    "how-to-use-defaultdict-python", // 2024-05-02
    "create-personalized-github-profile-page", // 2024-05-02
    "throttling-in-javascript", // 2024-05-01
    "how-to-use-oop-in-c-sharp", // 2024-05-01
    "git-checkout-remote-branch-how-to-fetch-and-list-remote-branches", // 2024-05-01
    "how-to-build-a-login-page-with-material-tailwind-framework", // 2024-04-29
    "working-on-a-multiple-library-project-in-android", // 2024-04-27
    "linux-terminal-piping-and-redirection-guide", //2024-04-27
    "how-to-develop-a-flutter-app-from-scratch", // 2024-04-26
    "mac-control-keyboard-shortcuts-hotkeys-that-work-everywhere-in-macos", //2024-04-25
    "how-to-setup-typeorm-datasource-nestjs-app", // 2024-04-25
    "php-jwt-authentication-implementation", // 2024-04-24
    "procedural-macros-in-rust", // 2024-04-24
    "how-to-use-oop-in-python", // 2024-04-24
    "how-to-add-media-to-your-html-email-template", // 2024-04-24
    "explore-mocking-in-net", // 2024-04-13
    "guide-to-git-github-for-beginners-and-experienced-devs", // 2024-04-06
    "create-a-developer-portfolio-as-a-2d-game", // 2024-04-04
    "what-is-dead-zone-in-javascript", // 2024-03-28
    HOW_TO_CREATE_A_GREAT_PERSONAL_PORTFOLIO_PAGE_A_STEP_BY_STEP_GUIDE, // 2024-03-23
    "how-to-run-github-actions-locally", // 2024-03-12
    "concurrency-in-python", // 2024-02-21
    "master-react-by-building-25-projects", // 2024-02-07
    "react-state-management", // 2024-02-06
    "asynchronous-programming-in-javascript-examples", // 2024-02-03
    "set-up-authentication-in-apps-with-supabase", // 2024-01-29
    "how-to-use-react-server-components", // 2024-01-08
  ],
}

const Y2023: SidebarYeargroupTemplate = {
  text: '2023',
  collapsible: true,
  children: [
    "effective-error-handling-in-react-applications", // 2023-12-13
    "use-typescript-with-react", // 2023-11-15
    "how-to-write-commit-messages-maintainers-will-like", // 2023-11-11
    "avoid-prop-drilling-in-react", // 2023-11-07
    GET_STARTED_WITH_QUARKUS_AND_JPASTREAMER_2, // 2023-11-03
    "loop-through-arrays-javascript", // 2023-11-01
    "full-stack-project-create-a-recipe-app-using-react-node-js", // 2023-10-20
    "linkedin-profile-optimization", // 2023-10-03
    "ultimate-beginners-python-course", // 2023-09-20
    "diagrams-as-code-with-mermaid-github-and-vs-code", // 2023-09-07
    A_BEGINNERS_GUIDE_TO_SQL, // 2023-09-05
    "how-to-deploy-websites-and-applications", // 2023-08-09
    "node-js-basics", // 2023-07-26
    "check-python-version-how-to-check-py-in-mac-windows-and-linux", // 2023-07-07
    GIT_REBASE_HANDBOOK, // 2023-07-03
    "learn-neo4j-database-course", // 2023-06-02
    "responsive-design-best-practices", // 2023-05-31
    "postgresql-indexing-strategies", // 2023-05-12
    "learn-sql-full-course", // 2023-05-11
    "socket-programming-in-python", // 2023-05-05
    "how-to-parse-a-string-in-python", // 2023-05-04
    THE_DEFINITIVE_GUIDE_TO_GIT_MERGE, // 2023-04-28
    "how-devops-works", // 2023-04-18
    "what-is-ci-cd", // 2023-04-08
    "what-is-docker-compose-how-to-use-it", // 2023-04-08
    "how-to-validate-user-input-with-automated-trie-visualization", // 2023-04-06
    "how-to-build-a-react-app-different-ways", // 2023-03-14
    "rendering-patterns", // 2023-03-07
    "deboucing-in-react-autocomplete-example", // 2024-02-13
    "learn-data-structures-and-algorithms", // 2023-02-03
    "how-to-write-unit-tests-in-react", // 2023-01-24
    "usereducer-hook-react", // 2023-01-31
    GITTING_THINGS_DONE_BOOK,  // 2023-01-09
    "perfect-html-input", // 2023-01-05
  ]
}


const Y2022: SidebarYeargroupTemplate = {
  text: '2022',
  collapsible: true,
  children: [
    // END: 2022
    "how-apis-work", // 2022-12-05
    "principle-of-lease-privilege-meaning-cybersecurity", // 2022-12-01
    "crack-passwords-using-john-the-ripper-pentesting-tutorial", // 2022-11-18
    "web-layouts-use-css-grid-and-flex-to-create-responsive-webpages", // 2022-10-22
    "stack-data-structure-solve-coding-challenges", // 2022-10-07
    "bubble-sort-algorithm-in-java-cpp-python-with-example-code", // 2022-09-30
    "learn-html-and-css-from-the-ceo-of-scrimba", // 2022-09-25
    "introduction-to-linked-lists-in-python", // 2022-09-23
    "bubble-sort-algorithm-in-java-cpp-python-with-example-code", // 2022-09-30
    "best-practices-for-refactoring-code", // 2022-08-18
    "how-to-start-using-mongodb", // 2022-07-26
    "binary-search-in-python-with-examples", // 2022-07-19
    "the-most-popular-coding-challenge-websites", // 2022-06-16
    "crud-operations-explained", // 2022-06-16
    "debouncing-explained", // 2022-06-14
    "data-structures-in-javascript-with-examples", // 2022-05-17
    "rest-api-design-best-practices-build-a-rest-api", // 2022-05-05
    "prototypes-and-inheritance-in-javascript", // 2022-05-04
    "an-introduction-to-programming-paradigms", // 2022-05-03
    "object-oriented-programming-concepts-java", // 2022-04-19
    "kotlin-aws-app-runner", // 2022-04-15
    "modules-in-javascript", // 2022-04-14
    "learn-crud-operations-in-javascript-by-building-todo-app", // 2022-04-14
    "test-a-react-app-with-jest-testing-library-and-cypress", // 2022-04-06
    "queue-data-structure-definition-and-java-example-code", // 2022-03-04
    "how-to-create-an-ecommere-website-using-woocomerce", // 2022-03-03
    DEVOPS_WITH_GITLAB_CI_COURSE, // 2022-03-02
    "section-divider-using-css", // 2022-02-26
    "markdown-cheat-sheet", // 2022-02-10
    "computer-networking-how-applications-talk-over-the-internet", // 2022-01-19
    "how-to-create-a-css-only-loader", // 2022-01-15
    "free-react-course-2022", // 2022-01-11
  ]
}

const Y2021: SidebarYeargroupTemplate = {
  text: '2021',
  collapsible: true,
  children: [
    // END: 2021
    "learn-sql-in-10-minutes", // 2021-11-24
    "python-tuple-vs-list-what-is-the-difference", // 2021-09-21
    "learn-algorithms-and-data-structures-in-python", // 2021-09-18
    "synchronous-vs-asynchronous-in-javascript", // 2021-09-14
    "css-flexbox-and-grid-tutorial", // 2021-09-09
    "react-context-for-beginners", // 2021-07-22
    "understanding-sorting-algorithms", // 2021-06-18
    "closures-in-javascript", // 2021-06-08
    "how-to-make-api-calls-with-fetch", // 2021-06-03
    "javascript-async-await-tutorial-learn-callbacks-promises-async-await-by-making-icecream", // 2021-06-02
    "learn-css-media-queries-by-building-projects", // 2021-04-27
    "react-router-cheatsheet", // 2021-04-19
    "learn-css-background-properties", // 2021-04-03
    "free-8-hour-node-express-course", // 2021-04-01
    "learn-flexbox-build-5-layouts", // 2021-03-30
    "algorithms-and-data-structures-free-treehouse-course", // 2021-03-19
    "css-positioning-and-flexbox-explained", // 2021-03-09
    "learn-data-visualization-in-this-free-17-hour-course", // 2021-02-23
    "ui-ux-design-tutorial-from-zero-to-hero-with-wireframe-prototype-figma", // 2021-02-10
    "how-do-deploy-docker-containers-to-the-cloud-with-aws-lightsail", // 2021-02-10
    "what-is-an-api-and-how-to-test-it", // 2021-02-06
    "render-3d-objects-in-browser-drawing-a-box-with-threejs", // 2021-02-04
    "jsx-in-react-introduction", // 2021-02-02
    "how-to-deploy-your-front-end-app", // 2021-01-09
  ]
}

const Y2020: SidebarYeargroupTemplate = {
  text: '2020',
  collapsible: true,
  children: [
    // END: 2020
    "develop-a-reusable-ecommerce-platform", // 2020-12-31
    "osi-model-networking-layers-explained-in-plain-english", // 2020-12-22
    "javascript-promise-tutorial-how-to-resolve-or-reject-promises-in-js", // 2020-12-15
    GIT_INTERNALS_OBJECTS_BRANCHES_CREATE_REPO, // 2020-12-15
    "what-is-docker-used-for-a-docker-container-tutorial-for-beginners", // 2020-12-10
    "learn-dynamic-programing-to-solve-coding-challenges", // 2020-12-04
    "what-is-tcp-ip-layers-and-protocols-explained", // 2020-12-01
    "fetch-api-cheatsheet", // 2020-11-17
    "javascript-typeof-how-to-check-the-type-of-a-variable-or-object-in-js", // 2020-11-10
    "ultimate-guide-to-aws-amplify-and-reacxt", // 2020-11-10
    "python-dictionary-guide", // 2020-10-27
    "javascript-this-keyword-binding-rules", // 2020-10-23
    "save-the-day-with-git-reset", // 2020-09-29
    "how-to-build-a-jamstack-site-with-next-js-and-vercel-jamstack-handbook", // 2020-09-18
    "learn-calculus-2-in-this-free-7-hour-course", // 2020-09-14
    "learn-all-about-data-structures-used-in-computer-science", // 2020-09-09
    "learn-college-calculus-in-free-course", // 2020-08-27
    "javascript-optional-chaining-explained", // 2020-08-26
    "how-to-write-a-resume-that-works", // 2020-08-04
    "an-introduction-to-software-architecture-patterns", // 2022-07-27
    "rest-api-tutorial-rest-client-rest-service-and-api-calls-explained-with-code-examples", // 2020-04-23
    "introduction-to-computer-programming-and-computer-science-course", // 2020-04-22
    "how-to-create-an-analytics-dashboard-in-django-app", // 2020-02-12
    "javascript-promises-explained", // 2020-01-16
    "compiled-versus-interpreted-languages", // 2020-01-11
  ]
}

const Y2019: SidebarYeargroupTemplate = {
  text: '2019',
  collapsible: true,
  children: [
    // END: 2019
    "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
    "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
    "learn-data-structures-from-a-google-engineer", // 2019-09-23
    "python-for-everybody", // 2019-05-02
    "how-javascript-promises-actually-work-from-the-inside-out", // 2019-02-19
    "how-to-write-a-javascript-promise", // 2019-02-06
    "learn-the-basics-of-git-in-under-10-minutes", // 2019-01-06
  ]
}

const Y2018: SidebarYeargroupTemplate = {
  text: '2018',
  collapsible: true,
  children: [
    // END: 2018
    "learn-react-course", // 2018-12-19
    "how-to-implement-promises-in-javascript", // 2018-08-05
    "thrown-for-a-loop-understanding-for-loops-and-timeouts-in-javascript", // 2018-04-02
    "jazz-up-your-zsh-terminal-in-seven-steps-a-visual-guide", // 2018-03-13
    "how-to-make-responsiveness-super-simple-with-css-variables", // 2018-02-27
  ]
}

const Y2017: SidebarYeargroupTemplate = {
  text: '2017',
  collapsible: true,
  children: [
    // END: 2017
    "why-end-to-end-testing-is-important-for-your-team", // 2017-12-04
    "reduce-f47a7da511a9", // 2017-02-11
  ]
}

const Y2016: SidebarYeargroupTemplate = {
  text: '2016',
  collapsible: true,
  children: [
    // END: 2016
    "building-a-simple-crud-application-with-express-and-mongodb-63f80f3eb1cd", // 2016-01-26
  ]
}

export const template: SidebarInfoTemplate = {
  name: 'freecodecamp.org',
  faviconPath: 'https://cdn.freecodecamp.org/universal/favicons/favicon.ico',
  linksMap: new Map([
    [
      "swift", [
        "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
        "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
        // END: swift2019
        // END: swift2024
        "prepare-for-your-ios-interview", // 2025-05-09
        "how-to-build-robust-networking-layers-in-swift-with-openapi", // 2025-07-23
        "embedded-swift-a-modern-approach-to-low-level-programming", // 2025-08-02
        "learn-swiftui-and-create-an-ios-app-from-scratch", // 2025-10-22
        // END: swift2025
        REACT_NATIVE_LIVE_ACTIVITIES_HANDBOOK, // 2026-07-15
        "how-to-use-apple-s-foundation-models-in-a-web-app-with-a-macos-companion", // 2026-07-21
        "the-ios-nfc-handbook-how-to-read-write-and-lock-nfc-tags-with-react-native", // 2026-09-20
        // END: swift2026
        // END: swift
      ]], [
      "java", [
        "learn-data-structures-from-a-google-engineer", // 2019-09-23
        "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
        "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
        // END: 2019java
        // END: 2020java
        // END: 2021java
        "queue-data-structure-definition-and-java-example-code", // 2022-03-04
        "kotlin-aws-app-runner", // 2022-04-15
        "object-oriented-programming-concepts-java", // 2022-04-19
        "bubble-sort-algorithm-in-java-cpp-python-with-example-code", // 2022-09-30
        // END: 2022java
        "learn-neo4j-database-course", // 2023-06-02
        // END: 2023java
        "a-guide-to-object-oriented-programming-principles", // 2024-06-19    
        "introduction-to-solid-principles", // 2024-06-24
        "generics-in-java", // 2024-07-13
        "multithreading-for-beginners", // 2024-07-16
        "comparable-vs-comparator-explained-in-java", // 2024-07-23
        "creational-design-patterns-in-java", // 2024-07-26
        "how-java-hashmaps-work-internal-mechanics-explained", // 2024-08-10
        "learn-java-testing-with-selenium", // 2024-08-27
        // END: 2024java
        "java-collections-framework-reference-guide", // 2025-01-29
        WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
        BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R, // 2025-04-15
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        ORACLE_ERP_TEST_AUTOMATION_GUIDE, // 2025-05-01
        "how-to-use-constructors-in-java-a-beginners-guide", // 2025-07-09
        "object-oriented-design-patterns-with-java", // 2025-07-29
        "master-technical-interviews-by-learning-data-structures-and-algorithms", // 2025-10-22
        // END: 2025java
        "learn-modern-kotlin", // 2026-10-03
        "how-to-generate-synthetic-healthcare-data-using-synthea-a-hands-on-tutorial", // 2026-11-20
        // END: 2026java
        // END: java
      ]], [
      "java-spring", [
        "oauth2-resourceserver-with-spring-security", // 2024-05-08
        "how-to-integrate-spring-boot-with-gatling", // 2024-07-08
        "build-a-crud-app-spring-boot-neon-postgres", // 2024-07-26
        "build-a-shopping-cart-backend-with-spring-boot-and-spring-security", // 2024-08-28
        "ai-chatbot-with-spring-react-docker", // 2024-09-23
        "fine-grained-authorization-in-java-and-springboot", // 2024-10-25
        "how-to-build-multi-module-projects-in-spring-boot-for-scalable-microservices", // 2024-11-13
        "how-to-use-design-patterns-in-java-with-spring-boot", // 2024-11-15
        "build-smarter-spring-boot-applications-with-spring-ai", // 2024-12-19
        // END: 2024java-spring
        "best-choice-openfeign-or-webclient", // 2025-06-06
        "spring-vs-spring-boot-choosing-a-java-framework", // 2025-07-22
        "what-are-dtos-java", // 2025-08-20
        // END: 2025java-spring
        "how-to-build-your-own-circuit-breaker-in-spring-boot-and-really-understand-resilience4j", // 2026-02-17
        "how-to-deploy-a-spring-boot-app-with-mysql-on-amazon-eks", // 2026-06-04
        "database-version-control-with-liquibase-and-spring-boot", // 2026-06-09
        "how-to-build-an-automated-workload-model-for-peak-readiness", // 2026-07-28
        CSRF_FROM_SCRATCH_BROWSER_MECHANICS_ATTACKS_AND_SPRING_SECURITY_IMPLEMENTATION_HANDBOOK, // 2026-08-07
        // END: 2026java-spring
        // END: java-spring
      ]], [
      "java-android", [
        "working-on-a-multiple-library-project-in-android", // 2024-04-27
        "migrate-from-play-core-library", // 2024-06-26
        "how-to-use-tooltips-in-jetpack-compose", // 2024-10-02
        // END: 2024java-android
        "master-kotlin-and-android-60-hour-course", // 2025-05-14
        "how-to-audit-android-accessibility-with-the-accessibility-scanner-app", // 2025-07-01
        "how-to-convert-your-website-into-an-android-app-using-bubblewrap", // 2025-08-20
        "google-16-kb-page-size-requirement-what-to-do", // 2025-09-27
        SYSTEM_DESIGN_PATTERNS_IN_ANDROID_BLUETOOTH_FULL_HANDBOOK, // 2025-11-14
        "the-secret-life-of-your-cpu-exploring-the-low-power-island-in-android-bluetooth", // 2025-11-14
        "how-bluetooth-low-energy-devices-work-gatt-services-and-characteristics-explained", // 2025-12-04
        // END: 2025java-android
        "how-does-extended-bluetooth-advertising-work-in-aosp", // 2026-01-28
        "how-aosp-16-bluetooth-scanner-works-the-ultimate-guide", // 2026-02-05
        THE_BLUETOOTH_LE_AUDIO_HANDBOOK, // 2026-04-09
        REACT_NATIVE_LIVE_ACTIVITIES_HANDBOOK, // 2026-07-15
        "a-deep-dive-into-gabeldorsche-the-bluetooth-stack-android-rebuilt-on-purpose", // 2026-07-15
        "accessibility-in-jetpack-compose-comprehensive-tutorial", // 2026-09-02
        "the-ios-nfc-handbook-how-to-read-write-and-lock-nfc-tags-with-react-native", // 2026-09-20
        "how-to-stop-your-android-app-from-draining-the-battery-with-wake-locks", // 2026-10-01
        "how-to-avoid-jni-crashes-by-managing-local-and-global-references-correctly", // 2026-10-04
        BUILD_PUBLISH_NATIVE_ANDROID_APP_FROM_JETPACK_COMPOSE_TO_GOOGLE_PLAY_STORE_HANDBOOK, // 2026-10-19
        // END: 2026java-android
        // END: java-android
      ]], [
      "java-kafka", [
        "how-to-implement-event-driven-data-processing", // 2024-11-19
        // END: 2024java-kafka
        // END: 2025java-kafka
        STOP_MANAGING_KAFKA_MANUALLY_A_GUIDE_TO_KAFKA_UI_AND_CRUISE_CONTROL, // 2026-01-15
        // END: 2026java-kafka
        // END: java-kafka
      ]], [
      "java-quarkus", [
        GET_STARTED_WITH_QUARKUS_AND_JPASTREAMER_2, // 2023-11-03
        // END: 2023java-elasticsearch
        // END: java-quarkus
      ]], [
      "java-elasticsearch", [
        "learn-elasticsearch-with-a-comprehensive-beginner-friendly-course", // 2024-12-13
        // END: 2024java-elasticsearch
        // END: 2025java-elasticsearch
        "streamline-search-functionality-in-web-apps-with-elasticsearch", // 2026-04-17
        // END: 2026java-elasticsearch
        // END: java-elasticsearch
      ]], [
      "java-liquidbase", [
        // END: 2024java-liquidbase
        // END: 2025java-liquidbase
        "database-version-control-with-liquibase-and-spring-boot", // 2026-06-09
        // END: 2026java-liquidbase
        // END: java-liquidbase
      ]], [
      "scala", [
        "how-to-read-and-write-deeply-partitioned-files-using-apache-spark", // 2025-09-01
        // END: 2025scala
        // END: scala
      ]], [
      "gradle", [
        "working-on-a-multiple-library-project-in-android", // 2024-04-27
        "migrate-from-play-core-library", // 2024-06-26
        // END: 2024gradle
        // END: 2025gradle
        "how-to-generate-synthetic-healthcare-data-using-synthea-a-hands-on-tutorial", // 2026-11-20
        // END: 2026gradle
        // END: gradle
      ]], [
      "mvn", [
        ORACLE_ERP_TEST_AUTOMATION_GUIDE, // 2025-05-01
        // END: 2025mvn
        // END: mvn
      ]], [
      "js", [
        "thrown-for-a-loop-understanding-for-loops-and-timeouts-in-javascript", // 2018-04-02
        "how-to-implement-promises-in-javascript", // 2018-08-05
        // END: 2018
        "how-to-write-a-javascript-promise", // 2019-02-06
        "reduce-f47a7da511a9", // 2017-02-11
        "how-javascript-promises-actually-work-from-the-inside-out", // 2019-02-19
        "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
        "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
        // END: 2019
        "javascript-promises-explained", // 2020-01-16
        "javascript-optional-chaining-explained", // 2020-08-26
        "javascript-this-keyword-binding-rules", // 2020-10-23
        "javascript-typeof-how-to-check-the-type-of-a-variable-or-object-in-js", // 2020-11-10
        "fetch-api-cheatsheet", // 2020-11-17
        "learn-dynamic-programing-to-solve-coding-challenges", // 2020-12-04
        "javascript-promise-tutorial-how-to-resolve-or-reject-promises-in-js", // 2020-12-15
        // END: 2020js
        "javascript-async-await-tutorial-learn-callbacks-promises-async-await-by-making-icecream", // 2021-06-02
        "how-to-make-api-calls-with-fetch", // 2021-06-03
        // END: 2021js
        "modules-in-javascript", // 2022-04-14
        "an-introduction-to-programming-paradigms", // 2022-05-03
        "closures-in-javascript", // 2021-06-08
        "synchronous-vs-asynchronous-in-javascript", // 2021-09-14
        // END: 2021js
        "learn-crud-operations-in-javascript-by-building-todo-app", // 2022-04-14
        "prototypes-and-inheritance-in-javascript", // 2022-05-04
        "data-structures-in-javascript-with-examples", // 2022-05-17
        // END: 2022js
        "loop-through-arrays-javascript", // 2023-11-01
        // END: 2023js
        "asynchronous-programming-in-javascript-examples", // 2024-02-03
        "create-a-developer-portfolio-as-a-2d-game", // 2024-04-04
        HOW_TO_CREATE_AN_INTERACTIVE_TERMINAL_PORTFOLIO_WEBSITE, // 2024-04-29
        "higher-order-functions-explained", // 2024-05-03
        "understand-javascript-closures", // 2024-05-07
        "how-js-string-concatenation-works", // 2024-05-08
        "javascript-remove-char-from-string", // 2024-05-10
        "how-to-create-objects-in-javascript",  // 2024-05-10
        "javascript-class-handbook", // 2024-05-20
        JS_INTERVIEW_PREP_HANDBOOK, // 2024-05-22
        "how-to-manipulate-strings-in-javascript", // 2024-05-24
        "javascript-prototypal-inheritance", // 2024-05-31
        "the-javascript-this-keyword-explained-with-examples", // 2024-06-05
        "weakmap-and-weakset-in-javascript", // 2024-06-07
        "scope-closures-and-hoisting-in-javascript", // 2024-06-26
        "how-to-change-background-color-with-javascript", // 2024-06-29
        "javascript-gamedev-with-kaboomjs", // 2024-06-28
        "how-to-use-callback-functions-in-javascript", // 2024-07-04
        "how-to-send-http-requests-using-javascript", // 2024-07-11
        "learn-asynchronous-javascript", // 2024-07-11
        "build-a-bitcoin-to-usd-calculator", // 2024-07-22
        "how-to-match-parentheses-in-javascript-without-using-regex", // 2024-08-13
        "what-is-a-component-library-when-to-build-your-own", // 2024-08-13
        "create-color-picker-using-html-css-and-javascript", // 2024-08-15
        "how-to-use-variables-and-data-types-in-javascript", // 2024-08-19
        "how-to-build-an-expense-tracker-with-html-css-and-javascript", // 2024-09-11
        "how-to-use-chart-js-for-interactive-data-visualization", // 2024-09-12
        "use-the-javascript-selection-api-to-build-a-rich-text-editor", // 2024-09-16
        "javascript-timer-how-to-set-a-timer-function-in-js", // 2024-09-16
        "new-javascript-array-methods-to-help-you-write-better-cleaner-code", // 2024-10-02
        LEARN_HTTP_METHODS_LIKE_GET_POST_AND_DELETE_A_HANDBOOK_WITH_CODE_EXAMPLES, // 2024-10-02
        "what-is-a-floating-point-arithmetic-problem", // 2024-10-24
        "how-to-secure-javascript-applications", // 2024-10-24
        "write-cleaner-javascript-code-with-the-ternary-operator", // 2024-10-26
        "how-to-use-developer-tools-to-debug-javascript-in-the-browser", // 2024-10-30
        "how-to-write-clean-code-tips-for-developers", // 2024-11-06
        "how-javascripts-temporal-proposal-will-change-datetime-functions", // 2024-11-14
        LEARN_PYTHON_FOR_JAVASCRIPT_DEVELOPERS_HANDBOOK, // 2024-11-22
        "how-to-write-better-variable-names", // 2024-12-05
        "how-to-write-code-thats-easy-to-read", // 2024-12-05
        "learn-how-math-can-make-your-code-better-by-coding-polyrhythms", // 2024-12-13
        // END: 2024js
        "how-to-make-learning-to-code-easier-by-focusing-on-the-fundamentals", // 2025-01-03
        "create-christmas-icons-with-javascript-and-html", // 2025-01-09
        "how-to-programmatically-highlight-text-with-the-css-custom-highlight-api", // 2025-01-16
        THE_CLEAN_CODE_HANDBOOK, // 2025-01-30
        "tips-for-writing-clean-code", // 2025-02-05
        HOW_TO_USE_CLASSES_IN_JAVASCRIPT_HANDBOOK, // 2025-02-18
        "if-else-vs-switch-case-in-javascript", // 2025-02-27
        WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
        "all-about-javascript-arrays", // 2025-04-24
        "how-to-build-a-website-from-scratch-start-to-finish-walkthrough", // 2025-04-29
        "what-is-technical-debt-and-how-do-you-manage-it", // 2025-05-10
        "how-javascript-lint-rules-work-and-why-abstract-syntax-trees-matter", // 2025-05-22
        LEETCODE_DSA_CONCEPTS_HANDBOOK, // 2025-05-30
        "how-to-sort-dates-efficiently-in-javascript", // 2025-05-30
        "how-microfrontends-work-iframes-to-module-federation", // 2025-05-30
        THE_FRONT_END_MONITORING_HANDBOOK, // 2025-06-03
        "how-attackers-steal-data-from-websites-and-how-to-stop-them", // 2025-06-12
        IMPLEMENT_A_SERVICE_WORKER_WITH_WORKBOX_IN_A_PWA, // 2025-06-23
        "how-to-use-the-view-transition-api", // 2025-07-02
        WHEN_TO_USE_ASYNCAWAIT_VS_PROMISES_IN_JAVASCRIPT, // 2025-07-02
        "build-a-google-calendar-clone-with-php-mysql-and-javascript", // 2025-07-04
        HOW_TO_USE_THE_THIS_KEYWORD_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVS, // 2025-07-10
        "build-a-word-search-game-using-html-css-and-javascript", // 2025-07-15
        "how-to-implement-zero-trust-authentication-in-your-web-apps", // 2025-08-07
        "choose-the-right-language-js-vs-c-sharp", // 2025-08-07
        "how-to-build-a-tic-tac-toe-game-with-phaserjs", // 2025-08-21
        "how-to-build-an-advice-generator-chrome-extension-with-manifest-v3", // 2025-08-26
        "optimize-search-in-javascript-with-debouncing", // 2025-09-24
        "how-to-securely-deploy-apis-to-amazon-lambda-a-practical-guide", // 2025-10-10
        "how-to-build-a-chrome-extension-using-javascript-and-manifest-v3", // 2025-10-29
        "how-proto-prototype-and-inheritance-actually-work-in-javascript", // 2025-11-05
        "global-execution-context-and-temporal-dead-zone-explained", // 2025-11-05
        EVENT_BASED_ARCHITECTURES_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVS, // 2025-11-06
        HOW_I_BUILT_A_MAKATON_AI_COMPANION_USING_GEMINI_NANO_AND_THE_GEMINI_API, // 2025-11-08
        "level-up-your-javascript-detect-smells-and-write-clean-code", // 2025-11-18
        HOW_CLOSURES_WORK_IN_JAVASCRIPT_A_HANDBOOK_FOR_DEVELOPERS, // 2025-11-26
        // END: 2025js
        "why-is-debugging-hard-how-to-develop-an-effective-debugging-mindset", // 2026-01-14
        HOW_EXECUTION_CONTEXT_WORKS_IN_JAVASCRIPT_HANDBOOK, // 2026-01-21
        "learn-dynamic-programming-through-dynamic-visuals", // 2026-01-22
        "how-to-turn-your-favorite-blogs-into-personal-podcast", // 2026-01-22
        HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS, // 2026-01-31
        "how-to-guide-ai-with-rules-and-tests", // 2026-02-25
        "how-to-create-a-table-of-contents-for-your-article", // 2026-03-12
        "automate-form-ux-audits-handbook", // 2026-03-20
        "build-a-browser-based-image-converter-using-javascript", // 2026-03-24
        "how-to-build-a-qr-code-generator-using-javascript", // 2026-03-30
        "how-to-build-a-barcode-generator", // 2026-04-04
        "data-quality-handbook-data-errors-the-developer-s-role-validation-layers", // 2026-04-15
        "how-to-generate-pdf-files-in-the-browser-using-javascript", // 2026-04-16
        "merge-pdf-files-using-javascript", // 2026-04-23
        "split-pdf-files-using-javascript", // 2026-04-27
        "how-to-compress-pdf-files-in-the-browser-using-javascript", // 2026-05-04
        "mastering-the-javascript-event-loop", // 2026-05-06
        "how-to-convert-images-to-pdf-using-javascript", // 2026-05-09
        "pdf-to-image-converter", // 2026-05-12
        "build-a-pdf-watermark-tool-in-javascript", // 2026-05-20
        "think-like-the-javascript-engine", // 2026-05-21
        "how-to-rotate-pdf-pages", // 2026-05-28
        "build-pdf-page-numbering-tool-javascript", // 2026-05-30
        "how-to-build-a-browser-based-pdf-organizer-tool-using-javascript", // 2026-06-04
        "how-to-understand-the-safe-integer-limit-in-javascript", // 2026-06-04
        "how-to-build-a-browser-based-pdf-metadata-editor-using-javascript", // 2026-06-07
        "how-to-build-a-case-converter-tool", // 2026-06-12
        "build-pdf-crop-tool-javascript", // 2026-06-13
        "how-to-build-a-browser-based-pdf-reverse-tool-javascript", // 2026-06-25
        "build-pdf-resizer-javascript", // 2026-06-30
        "how-to-build-text-compare-tool-html-css-javascript", // 2026-07-02
        "what-is-a-json-schema", // 2026-07-02
        "build-pdf-margin-tool-javascript", // 2026-07-02
        "mastering-javascript-dates-and-times", // 2026-07-02
        "build-pdf-analyzer-javascript", // 2026-07-04
        "build-pdf-ocr-to-text-converter-javascript", // 2026-07-08
        "build-pdf-image-extractor-javascript", // 2026-07-13
        "build-pdf-redaction-tool-javascript", // 2026-07-18
        "how-to-create-accessible-modals-and-pop-ups-using-html-css-and-minimal-javascript", // 2026-07-18
        "build-pdf-signature-tool-javascript", // 2026-07-21
        "how-to-make-a-static-html-page-editable-in-the-browser-with-vanilla-javascript", // 2026-07-23
        "build-pdf-blur-tool-javascript", // 2026-07-25
        "build-pdf-color-inverter-tool-javascript", // 2026-08-07
        "build-pdf-filter-studio-javascript", // 2026-08-13
        "how-the-chrome-dino-game-works", // 2026-08-14
        "build-pdf-to-grayscale-converter-javascript", // 2026-08-15
        "gamepad-api-javascript-guide", // 2026-09-08
        "how-to-build-a-bulk-image-compressor-tool-with-html-css-and-javascript", // 2026-09-19
        "fullscreen-api-javascript-wake-lock", // 2026-09-29
        "how-to-build-a-real-time-word-counter-tool-with-html-css-and-javascript", // 2026-09-30
        "css-content-visibility-rendering-performance", // 2026-10-01
        "how-to-submit-a-quarterly-update-to-hmrc-making-tax-digital-api", // 2026-10-04
        "fix-common-technical-seo-issues", // 2026-11-04
        BUILD_PDF_STORYBOARD_GENERATOR_JAVASCRIPT, // 2026-11-07
        "build-pdf-password-protector-javascript", // 2026-11-20
        "how-phishing-attacks-work", // 2026-11-25
        "how-to-build-a-retro-dashboard-with-webdatarocks-highcharts-and-pure-css", // 2026-12-07
        "how-rate-limiting-works-token-bucket-leaky-bucket-and-sliding-window-explained", // 2026-12-16
        // END: 2026js
        // END: js
      ]], [
      "ts", [
        "learn-typescript-with-interactive-lessons", // 2024-07-09
        "typescript-for-beginners-guide", // 2024-08-08
        "what-are-type-predicates-in-typescript", // 2024-09-10
        // END: 2024ts
        "start-learning-typescript-beginners-guide", // 2025-01-24
        // END: 2024ts
        "vyper-and-python-smart-contracts-on-blockchain-course", // 2025-02-
        "learn-async-programming-in-typescript-promises-asyncawait-and-callbacks", // 2025-02-01
        LEARN_TYPESCRIPT_WITH_REACT_HANDBOOK, // 2025-02-08
        "build-a-serverless-ai-agent-for-generating-cold-emails", // 2025-02-19
        "how-to-enforce-type-safety-in-formdata-with-typescript", // 2025-03-10
        "how-to-build-rag-ai-agents-with-typescript", // 2025-04-16
        "build-autonomous-agents-using-prompt-chaining-with-ai-primitives", // 2025-04-22
        "recursive-types-in-typescript-a-brief-exploration", // 2025-05-08
        "learn-object-oriented-programming-in-typescript", // 2025-05-12
        HOW_TO_CODE_LINKED_LISTS_WITH_TYPESCRIPT_HANDBOOK, // 2025-06-03
        "how-to-work-with-queues-in-typescript", // 2025-06-17
        "build-a-langgraph-composio-powered-discord-bot", // 2025-06-25
        HOW_TO_BUILD_A_CUSTOM_MCP_SERVER_WITH_TYPESCRIPT_A_HANDBOOK_FOR_DEVELOPERS, // 2025-06-26
        "learn-typescript-in-1-hour", // 2025-07-23
        "how-to-build-a-google-sheet-ai-agent", // 2025-09-26
        "how-to-test-javascript-apps-from-unit-tests-to-ai-augmented-qa", // 2025-10-09
        "how-to-build-no-code-ai-workflows-using-activepieces", // 2025-12-06
        "build-ai-agents-with-langbase", // 2025-12-11
        // END: 2025ts
        "how-to-build-an-in-memory-rate-limiter-in-nextjs", // 2026-01-10
        "build-a-custom-pdf-text-extractor-with-nodejs-and-typescript", // 2026-02-13
        "build-a-production-rag-system-with-cloudflare-workers-handbook", // 2026-03-19
        "service-to-service-communication-when-to-use-rest-grpc-and-event-driven-messaging", // 2026-04-
        "stripe-webhooks-background-jobs", // 2026-04-23
        SAAS_PAYMENT_FLOW_STRIPE_WEBHOOKS_EMAIL, // 2026-05-09
        "technical-design-decisions-educational-app-llms", // 2026-06-04
        "mastra-vs-langchain-building-an-ai-agent-pipeline-and-analyzing-the-data", // 2026-06-13
        "how-to-turn-performance-audits-into-ai-fix-prompts-with-a-devtools-extension", // 2026-06-23
        "how-to-build-a-reliable-sse-client-in-typescript", // 2026-06-26
        "defend-your-js-app-against-unsafe-data-with-typescript-guard-utilities", // 2026-07-02
        "level-up-your-react-skills-with-typescript", // 2026-07-08
        REMOTE_PROCEDURE_CALLS_PROTOCOL_BUFFERS_AND_MODERN_DISTRIBUTED_SYSTEMS_COMMUNICATION, // 2026-07-23
        "modernize-legacy-applications-with-ai", // 2026-08-14
        "understand-a-legacy-codebase-with-ai", // 2026-08-22
        "how-to-get-reliable-structured-data-out-of-an-llm", // 2026-08-28
        "why-you-should-never-send-emails-inside-your-api-requests", // 2026-09-02
        "refactor-legacy-application-before-migration", // 2026-09-08
        "how-to-implement-feature-flags-for-safe-and-gradual-rollouts", // 2026-09-14
        "differential-testing-legacy-migration", // 2026-09-15
        "migrate-legacy-monolith-incrementally", // 2026-09-18
        "executable-operational-specifications-software-automation", // 2026-09-25
        "how-to-build-a-code-graph-in-typescript-using-vs-code-language-apis", // 2026-10-01
        "separate-operational-intent-from-executor", // 2026-10-04
        "measure-conformance-operational-specification-execution", // 2026-10-11
        "how-to-build-an-ai-agent-harness-from-scratch-in-typescript", // 2026-10-20 
        "deploy-genkit-apps-on-cloudflare-workers", // 2026-12-04
        "build-job-search-engine-postgresql-pgvector", // 2026-12-09
        // END: 2026ts
        // END: ts
      ]], [
      "ts-trpc", [
        "type-safety-without-code-generation-using-trpc-and-hono", // 2026-01-13
        // END: 2026ts-trpc
        // END: ts-trpc
      ]], [
      "js-node", [
        "building-a-simple-crud-application-with-express-and-mongodb-63f80f3eb1cd", // 2016-01-26
        // END: 2016
        "render-3d-objects-in-browser-drawing-a-box-with-threejs", // 2021-02-04
        "free-8-hour-node-express-course", // 2021-04-01
        // END: 2021
        // END: 2022
        "rest-api-design-best-practices-build-a-rest-api", // 2022-05-05
        "node-js-basics", // 2023-07-26
        "an-introduction-to-software-architecture-patterns", // 2022-07-27
        // END: 2023
        // END: 2023js-node
        "what-is-dead-zone-in-javascript", // 2024-03-28
        "how-to-run-postgres-in-kubernetes",  // 2024-05-08
        "a-guide-to-the-node-js-event-loop", // 2024-05-28
        "build-an-eks-cluster-using-aws-local-zones-with-aws-cdk", // 2024-05-28
        "learn-threejs-by-building-five-projects", // 2024-06-12
        "how-to-use-time-to-live-in-event-driven-architecture", // 2024-06-19
        "build-a-rag-chatbot-agent-cloud-google-sheets", // 2024-06-26
        "improve-your-javascript-projects-with-build-tools", // 2024-07-02
        "upload-large-files-with-aws", // 2024-07-08
        "how-to-deploy-node-js-app-on-azure", // 2024-07-17
        "learn-javascript-reactivity-build-signals-from-scratch", // 2024-07-18
        "how-to-build-an-event-app-with-node-js", // 2024-08-05
        "create-a-pc-game-using-javascript", // 2024-08-07
        "get-mongodb-url-to-connect-to-a-nodejs-application", // 2024-08-13
        "how-to-implement-message-queues-in-your-backend-applications", // 2024-08-14
        "learn-ml5js-for-machine-learning-in-javascript", // 2024-08-14
        "how-to-read-and-write-files-with-nodejs", // 2024-08-19
        "how-to-build-a-serverless-crud-rest-api", // 2024-08-22
        "implement-api-rate-limiting-in-strapi", // 2024-09-10
        "how-to-handle-side-effects-in-jest", // 2024-09-16
        "tools-for-code-reuse", // 2024-09-25
        "improve-front-end-development-workflow-with-zenui-library", // 2024-10-03
        "understand-how-expressjs-works-by-building-your-own-server-multiplexer-from-scratch", // 2024-10-03
        "how-to-merge-word-files-using-nodejs", // 2024-10-16
        "object-relational-mapping-in-nodejs-with-sequelize-orm", // 2024-10-16
        "code-a-sonic-infinite-runner-game-in-javascript", // 2024-10-18
        "merge-multiple-google-docs-with-apps-script-or-google-docs-api", // 2024-10-30
        "api-crud-course-in-spanish-learn-nodejs-express-mongodb-and-authentication", // 2024-11-05
        "how-to-build-a-dropbox-like-distributed-file-storage-system-using-minio-and-grpc", // 2024-11-13
        "build-a-real-time-multiplayer-tic-tac-toe-game-using-websockets-and-microservices", // 2024-11-16
        "build-rate-limiting-system-using-redis-and-lua", // 2024-11-20
        "build-a-scalable-url-shortener-with-distributed-caching-using-redis", // 2024-11-20
        "handle-mongodb-migrations-with-ts-migrate-mongoose", // 2024-11-27
        THE_MICROSERVICES_BOOK_BUILD_AND_MANAGE_SERVICES_IN_THE_CLOUD, // 2024-11-29
        "learn-continuous-integration-delivery-and-deployment", // 2024-12-06
        "learn-game-development-with-javascript-and-kaplay", // 2024-12-20
        // END: 2024js-node
        "server-sent-events-vs-websockets", // 2025-01-04
        "how-to-use-langbase-memory-agents", // 2025-01-18
        "how-to-use-granular-segmentation-with-feature-flags", // 2025-01-24
        "containerize-a-nodejs-application-using-docker", // 2025-01-24
        "what-are-scripts-and-how-do-they-work", // 2025-01-27
        HOW_TO_CREATE_AN_NPM_LIBRARY, // 2025-02-08
        "how-to-set-up-a-front-end-development-project", // 2025-02-13
        "how-to-write-tests-using-the-nodejs-test-runner-and-mongodb-memory-server", // 2025-02-14
        "build-a-serverless-ai-agent-for-generating-cold-emails", // 2025-02-19
        "how-to-code-a-crossy-road-game-clone-with-threejs", // 2025-02-21
        "build-an-ai-chat-application-with-the-mern-stack", // 2025-02-27
        "javascript-essentials", // 2025-03-13
        "add-live-chat-to-your-applications-with-rocketchat", // 2025-04-07
        "use-typespec-for-documenting-and-modeling-apis", // 2025-04-12
        "serverless-architecture-with-aws-lambda", // 2025-04-17
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        "build-autonomous-agents-using-prompt-chaining-with-ai-primitives", // 2025-04-22
        "how-to-create-an-ai-powered-bot", // 2025-04-24
        "how-to-harden-your-nodejs-apis-security-best-practices", // 2025-04-26
        "how-to-automate-mobile-testing-strategies", // 2025-04-29
        THE_FRONT_END_PERFORMANCE_OPTIMIZATION_HANDBOOK,// 2025-05-07
        "how-to-create-serverless-ai-agents-with-langbase-docs-mcp-server-in-minutes", // 2025-05-07
        "how-to-create-documentation-with-docspage", // 2025-05-07
        "how-hackers-exploit-web-applications-and-how-to-prevent-them", // 2025-05-13
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        "powerful-motion-graphics-frameworks-for-developers", // 2025-06-21
        "build-a-langgraph-composio-powered-discord-bot", // 2025-06-25
        "javascript-frameworks-for-game-developers", // 2025-07-01
        "how-to-deploy-a-nextjs-blog-on-sevalla", // 2025-07-10
        "how-to-convert-your-website-into-an-android-app-using-bubblewrap", // 2025-08-20
        HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS, // 2025-09-03
        "how-the-nodejs-event-loop-works", // 2025-09-04
        "how-to-publish-an-npm-package", // 2025-09-25
        "how-to-build-a-google-sheet-ai-agent", // 2025-09-26
        "create-a-landing-page-with-bootstrap-5-and-context7-mcp-ai", // 2025-10-07
        "how-to-turn-websites-into-llm-ready-data-using-firecrawl", // 2025-10-23
        "how-to-get-started-with-pocketbase-build-a-lightweight-backend-in-minutes", // 2025-11-15
        "how-to-build-production-grade-generative-ai-applications", // 2025-12-09
        // END: 2025js-node
        "how-to-build-an-embeddable-ai-chatbot-widget-with-cloudflare-workers", // 2026-01-06
        "how-to-build-your-first-shopify-app-a-beginners-guide", // 2026-01-09
        "how-to-evaluate-and-select-the-right-llm-for-your-genai-application", // 2026-01-24
        "how-to-test-a-complex-full-stack-app-manual-vs-ai-assisted-testing", // 2026-03-17
        "how-to-use-claude-code-and-marp-to-think-through-presentations", // 2026-03-20
        "how-to-build-a-voice-powered-ai-application-with-the-web-speech-api", // 2026-03-27
        "the-webcodecs-handbook-native-video-processing-in-the-browser", // 2026-04-09
        "how-to-build-reliable-ai-systems", // 2026-04-10
        "how-to-build-a-secure-ai-pr-reviewer-with-claude-github-actions-and-javascript", // 2026-04-11
        "streamline-search-functionality-in-web-apps-with-elasticsearch", // 2026-04-17
        "how-to-use-context-hub-chub-to-build-a-companion-relevance-engine", // 2026-04-18
        "how-to-fix-failing-github-pr-ci-lint-build-errors", // 2026-04-23
        "how-to-build-a-self-learning-rag-system-with-knowledge-reflection", // 2026-04-25
        "how-to-build-an-agentic-terminal-workflow-with-github-copilot-cli-and-mcp-servers", // 2026-04-29
        THE_CODEX_HANDBOOK_A_PRACTICAL_GUIDE_TO_OPENAI_S_CODING_PLATFORM, // 2026-05-09
        "how-to-connect-your-ai-coding-agent-to-a-browser-on-macos", // 2026-05-26
        "a-developers-guide-to-webmcp", // 2026-05-29
        "how-declarative-partial-updates-work-in-html", // 2026-05-30
        "how-to-handle-small-context-window-limits-in-rag-systems", // 2026-06-18
        "how-to-build-secure-by-default-node-js-apis", // 2026-06-25
        "how-to-stop-your-ai-coding-agent-from-writing-outdated-code-with-modern-web-guidance", // 2026-06-25
        HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
        "how-to-get-your-side-project-seen-and-gain-paying-users", // 2026-08-11
        "how-to-manage-context-files-in-your-codebase-and-get-better-agent-output", // 2026-08-17
        "characterization-tests-before-refactoring-legacy-code", // 2026-08-31
        "how-firestore-structures-data-and-how-to-perform-crud-operations-with-it", // 2026-09-01
        "how-ai-receptionists-work-the-architecture-behind-ai-phone-agents", // 2026-09-05
        "how-webrtc-scales-signaling-nat-traversal-and-the-mesh-sfu-mcu-tradeoff", // 2026-09-16
        "why-you-should-never-embed-your-gemini-api-key-in-client-code-and-how-firebase-ai-logic-fixes-it", // 2026-09-20
        "how-to-level-up-your-portfolio-in-the-ai-era-from-technical-writer-to-developer-educator", // 2026-09-27
        "how-to-break-the-ai-coding-agent-fix-loop", // 2026-10-05
        "how-to-make-your-coding-agent-check-its-work-in-the-browser", // 2026-10-20
        "diagnose-vite-not-found-npm-ci-container-build", // 2026-10-22
        "build-with-gemini-4-argon-fast-track-api-crash-course", // 2026-10-30
        "dmarc-rfc-9989-changes", // 2026-12-07
        // END: 2026js-node
        // END: js-node
      ]], [
      "js-react", [
        "learn-react-course", // 2018-12-19
        // END: 2018js-react
        // END: 2019js-react
        "ultimate-guide-to-aws-amplify-and-reacxt", // 2020-11-10
        // END: 2020js-react
        "jsx-in-react-introduction", // 2021-02-02
        "react-router-cheatsheet", // 2021-04-19
        "react-context-for-beginners", // 2021-07-22
        // END: 2021js-react
        "free-react-course-2022", // 2022-01-11
        "test-a-react-app-with-jest-testing-library-and-cypress", // 2022-04-06
        "debouncing-explained", // 2022-06-14
        // END: 2022js-react
        "how-to-write-unit-tests-in-react", // 2023-01-24
        "usereducer-hook-react", // 2023-01-31
        "how-to-build-a-react-app-different-ways", // 2023-03-14
        "what-is-ci-cd", // 2023-04-08
        "full-stack-project-create-a-recipe-app-using-react-node-js", // 2023-10-20
        "avoid-prop-drilling-in-react", // 2023-11-07
        "use-typescript-with-react", // 2023-11-15
        "effective-error-handling-in-react-applications", // 2023-12-13
        // END: 2023js-react
        "learn-react-key-concepts", // 2024-01-06
        "how-to-use-react-server-components", // 2024-01-08
        "react-state-management", // 2024-02-06
        "master-react-by-building-25-projects", // 2024-02-07
        "deboucing-in-react-autocomplete-example", // 2024-02-13
        "throttling-in-javascript", // 2024-05-01
        "react-usereducer-hook", // 2024-05-03
        "how-to-use-react-devtools", // 2024-05-06
        "react-native-splash-screen", // 2024-05-08
        "build-a-qr-code-generator-using-nodejs-nextjs-azure-blob-storage",  // 2024-05-10
        "how-to-create-a-react-chatbot", // 2024-05-11
        "how-to-handle-events-in-react-19", // 2024-05-13
        "how-to-store-data-locally-in-react-native-expo",  // 2024-05-13
        "zustand-vs-usestate-how-to-manage-state-in-react", // 2024-05-15
        "how-to-create-a-rest-api-without-a-server", // 2024-05-20
        "how-to-style-react-components", // 2024-05-22
        "react-19-new-hooks-explained-with-examples", // 2024-05-28
        "react-context-api-explained-with-examples", // 2024-05-30
        "learn-the-basics-of-go-by-building-a-full-stack-web-app-with-react-and-go", // 2024-05-30
        "how-to-build-a-rating-component-with-the-react-compound-component-pattern", // 2024-06-04
        "learn-high-level-system-design-by-building-a-youtube-clone", // 2024-06-11
        "how-to-create-multi-page-animations-using-framer-motion-and-react-router-dom", // 2024-06-17
        "how-to-enhance-embedded-links-in-react-with-microlinks", // 2024-06-18
        "what-are-controlled-and-uncontrolled-components-in-react", // 2024-06-22
        "react-how-to-validate-user-input", // 2024-06-24
        "whats-new-in-react-19", // 2024-06-25
        "mastering-shadcn-ui-components", // 2024-06-28
        "infinite-scrolling-in-react", // 2024-07-01
        "react-19-actions-simpliy-form-submission-and-loading-states", // 2024-07-02
        HOW_DATA_FLOWS_IN_REDUX, // 2024-07-03
        "build-a-meditation-app-with-react-native-expo-router", // 2024-07-03
        "improve-user-experience-with-optimistic-ui-swr", // 2024-07-09
        "build-a-counter-button-with-react", // 2024-07-10
        "how-to-upgrade-node-and-jest-while-on-react-scripts-v4", // 2024-07-11
        "what-is-trpc", // 2024-07-11
        "difference-between-usememo-and-usecallback-hooks", // 2024-07-16
        "use-react-router-to-build-single-page-applications", // 2024-07-18
        "react-context-api-tutorial-examples", // 2024-07-22
        "build-a-sticky-notes-app-with-react-and-appwrite", // 2024-07-25
        "react-common-mistakes", // 2024-08-06
        "relative-vs-dynamic-routing-in-react", // 2024-08-12
        "create-a-macos-app-with-react-native", // 2024-08-22
        "react-compiler-complete-guide-react-19", // 2024-08-27
        "learn-the-mern-stack-by-building-a-store", // 2024-09-04
        "essential-javascript-concepts-before-react", // 2024-09-10
        "use-the-farm-stack-to-develop-full-stack-apps", // 2024-09-18
        "ai-chatbot-with-spring-react-docker", // 2024-09-23
        "boost-web-performance-with-prefetching", // 2024-09-23
        "create-react-reusable-modal-component", // 2024-09-24
        "learn-react-hooks-with-example-code", // 2024-09-25
        "new-react-19-features-you-should-know-with-code-examples", // 2024-09-30
        "authenticate-react-app-using-firebase", // 2024-10-02
        "react-best-practices-ever-developer-should-know", // 2024-10-03
        "create-desktop-apps-with-electron-react-and-typescript", // 2024-10-08
        "javascript-refresher-for-react-beginners", // 2024-10-09
        "build-a-documentation-site-using-react-and-docusaraus", // 2024-10-10
        "how-to-design-and-build-ui-components-with-ai", // 2024-10-15
        "build-a-full-stack-book-store-app-using-react-node-mongodb", // 2024-10-16
        "mobile-app-development-course-with-react-native-supabase-nextjs", // 2024-10-16
        "build-chat-app-with-stomp-and-react", // 2024-10-23
        "build-your-own-wheel-of-names", // 2024-10-24
        "how-to-use-skeleton-screens-to-improve-perceived-website-performance", // 2024-10-24
        "build-crud-app-react-and-convex", // 2024-10-24
        "learn-redux-and-redux-toolkit-for-state-management", // 2024-11-20
        "learn-react-2024", // 2024-11-28
        "how-to-build-a-memory-card-game-using-react", // 2024-11-28
        "build-multilingual-apps-with-i18n-in-react", // 2024-12-05
        "nextjs-vs-react-differences", // 2024-12-05
        "how-to-build-a-reusable-keyboard-shortcut-listener-component-in-react", // 2024-12-17
        "mobile-app-development-with-react-native", // 2024-12-30
        // END: 2024js-react
        "build-a-dynamic-web-scraper-app-with-playwright-and-react", // 2025-01-15
        "how-to-build-dependent-dropdowns-in-react", // 2025-01-30
        HOW_TO_BUILD_SCALABLE_ACCESS_CONTROL_FOR_YOUR_WEB_APP, // 2025-02-05
        "how-to-integrate-rtk-query-with-redux-toolkit", // 2025-02-07
        "build-a-memory-game-in-react", // 2025-02-14
        "how-to-build-a-reusable-usesearch-hook-in-react", // 2025-02-26
        "how-to-code-a-crossy-road-game-clone-with-react-three-fiber", // 2025-02-27
        "how-to-use-zod-for-react-api-validation", // 2025-03-01
        "how-to-build-a-social-learning-platform-using-nextjs-stream-and-supabase", // 2025-03-02
        "how-to-build-a-mern-stack-to-do-app", // 2025-03-05
        "create-a-send-email-function-using-nodemailer-and-oauth2", // 2025-03-25
        BUILD_A_TEAM_OF_AI_AGENTS_FOR_YOUR_WEBSITE_FOR_FREE, // 2025-04-01
        "how-to-create-accessible-and-user-friendly-forms-in-react", // 2025-04-30
        "a-brief-introduction-to-react", // 2025-05-02
        "how-to-build-a-dynamic-wardrobe-app-with-react-drag-and-drop", // 2025-05-05
        "a-brief-introduction-to-web-components", // 2025-05-09
        "learn-vite-for-a-better-web-development-workflow", // 2025-05-14
        "how-to-use-react-19-in-pcf-components", // 2025-05-23
        COMPLETE_MICRO_FRONTENDS_GUIDE, // 2025-06-06
        "learn-the-mern-stack-in-2025", // 2025-06-10
        "build-a-conversational-ai-chatbot-with-stream-chat-and-react", // 2025-06-18
        "an-animated-introduction-to-web-development-from-back-to-front", // 2025-06-26
        "how-to-use-the-view-transition-api", // 2025-07-02
        "how-to-fetch-api-data-in-react-using-axios", // 2025-07-02
        HOW_TO_BUILD_PRODUCTION_READY_FULL_STACK_APPS_WITH_THE_MERN_STACK, // 2025-07-07
        "how-to-work-with-react-forms", // 2025-07-07
        "shadcn-ui-dropdown-menu", // 2025-07-18
        HOW_TO_BUILD_A_TELEHEALTH_APP_USING_STREAM_VIDEO_AND_CHAT_SDK_IN_REACT, // 2025-07-19
        SHARED_STATE_COMPLEXITY_IN_REACT_HANDBOOK, // 2025-08-01
        "learn-react-and-tailwind-css-for-front-end-development", // 2025-08-04
        "how-ai-is-changing-the-way-we-code", // 2025-08-15
        "building-an-ai-powered-e-commerce-chat-assistant-with-mongodb", // 2025-08-20
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "how-to-build-micro-frontends-in-react-with-vite-and-module-federation", // 2025-08-27
        "integrate-facial-recognition-authentication-in-a-social-application", // 2025-09-23
        "fix-memory-leaks-in-react-apps", // 2025-09-25
        "build-a-full-stack-movie-streaming-app-with-go-react-mongodb-openai", // 2025-10-02
        "compound-components-pattern-in-react", // 2025-10-09
        "react-project-tutorial-build-an-ai-code-explainer", // 2025-10-09
        "how-to-use-react-mui-sidebar-to-build-responsive-customizable-sidebars", // 2025-10-10
        "firebase-rbac-custom-claims-rules", // 2025-10-15
        "how-to-optimize-a-graphical-react-codebase", // 2025-10-16
        "how-to-build-a-full-stack-serverless-app", // 2025-10-22
        REACT_HANDBOOK_FOR_BEGINNERS_LEARN_JSX_HOOKS_RENDERING, // 2025-10-23
        "how-to-build-a-crud-app-with-tanstack-start-and-tanstackdb-with-rxdb-integration", // 2025-10-28
        "how-to-create-fluid-animations-with-react-native-reanimated-v4", // 2025-11-18
        "simplify-react-components-with-derived-state", // 2025-11-25
        BUILD_AN_ADMIN_DASHBOARD_WITH_SHADCNUI_AND_TANSTACK_START, // 2025-12-04
        "figma-mcp-vs-kombai-frontend-clone-comparison", // 2025-12-09
        "reacts-critical-react2shell-vulnerability-what-you-should-know-and-how-to-upgrade-your-app", // 2025-12-11
        "how-to-use-the-optimistic-ui-pattern-with-the-useoptim istic-hook-in-react", // 2025-12-13
        "supabase-for-beginners", // 2025-12-17
        // END: 2025js-react
        "real-time-systems-for-web-developers-from-theory-to-a-live-go-react-app", // 2026-01-08
        "how-to-optimize-react", // 2026-01-09
        "how-to-use-tailwind-sidebar-npm-package-in-react-nextjs", // 2026-01-15
        "how-to-deploy-mern-stack-notes-app-aws", // 2026-01-17
        "how-to-chat-with-your-pdf-using-retrieval-augmented-generation", // 2026-01-27
        "how-to-debug-react-state-updates-like-a-pro-without-polluting-production", // 2026-02-03
        "why-your-ui-wont-update-debugging-stale-data-and-caching-in-react-apps", // 2026-02-06
        "how-to-test-react-applications-with-vitest", // 2026-02-11
        "the-modern-react-data-fetching-handbook-suspense-use-and-errorboundary-explained", // 2026-02-13
        "full-stack-aws-react-lambda-dynamodb-tutorial", // 2026-03-18
        "atomic-and-functional-css", // 2026-03-20
        "how-to-use-openstreetmap-free-alternative-to-google-maps", // 2026-03-26
        "build-an-interactive-ranking-system-using-react-and-data-viz-tools", // 2026-03-26
        "how-to-design-a-type-safe-lazy-and-secure-plugin-architecture-in-react", // 2026-03-31
        FULL_STACK_SAAS_TANSTACK_START_ELYSIA_NEON, // 2026-04-03
        "build-responsive-accessible-ui-with-react-and-semantic-html", // 2026-04-08
        "build-online-marketplace-with-next-js-express-stripe-connect", // 2026-04-10
        "how-to-build-a-fashion-app-to-organize-your-wardrobe", // 2026-04-15
        "a-developers-guide-to-lazy-loading-in-react-and-nextjs", // 2026-04-15
        "how-to-create-dynamic-emails-in-go-with-react-email", // 2026-04-21
        "how-to-navigate-microservices-as-a-frontend-engineer", // 2026-05-05
        SAAS_PAYMENT_FLOW_STRIPE_WEBHOOKS_EMAIL, // 2026-05-09
        HOW_TO_DEVELOP_CHROME_EXTENSIONS_USING_PLASMO_HANDBOOK, // 2026-05-12
        "build-professional-web-scrapers-that-actually-work", // 2026-05-30
        "stop-trusting-ai-code-blindly-a-react-code-refactoring-case-study", // 2026-06-04
        "how-to-run-an-llm-locally-on-your-mobile-phone-with-qvac-and-expo", // 2026-06-04
        "how-to-run-private-text-to-speech-on-your-own-hardware-using-qvac", // 2026-06-14
        "how-to-avoid-overusing-usecallback-and-usememo-in-react", // 2026-06-18
        HOW_TO_BUILD_AN_AI_POWERED_LOCAL_FIRST_CHROME_EXTENSION, // 2026-06-20
        "how-to-build-a-scalable-design-system-in-a-monorepo", // 2026-06-23
        "level-up-your-react-skills-with-typescript", // 2026-07-08
        REACT_NATIVE_LIVE_ACTIVITIES_HANDBOOK, // 2026-07-15
        "master-full-stack-mobile-development-with-react-native", // 2026-07-16
        "how-neural-machine-translation-works-build-your-own-translation-app-with-react-native-and-qvac", // 2026-07-18
        "how-to-use-apple-s-foundation-models-in-a-web-app-with-a-macos-companion", // 2026-07-21
        "high-frequency-real-time-data-in-react-from-ring-buffers-to-offscreencanvas", // 2026-08-19
        "how-to-build-an-ai-chatbot-with-gemini-and-vercel-serverless-functions", // 2026-09-08
        "the-ios-nfc-handbook-how-to-read-write-and-lock-nfc-tags-with-react-native", // 2026-09-20
        "build-and-publish-a-full-stack-mobile-app-with-ai", // 2026-10-02
        "how-to-use-shadcn-ui-in-react-native-applications-full-handbook", // 2026-11-06
        "learn-agentic-coding-with-codex-ai-coding-agents", // 2026-11-11
        "localize-react-app-german-i18next", // 2026-12-04
        "build-ios-android-apps-with-claude-code-expo-and-parallel-ai-agents", // 2026-12-05
        // END: 2026js-react
        // END: js-react
      ]], [
      "js-shadcn", [
        "how-to-set-up-a-registry-in-shadcn", // 2025-10-27
        BUILD_AN_ADMIN_DASHBOARD_WITH_SHADCNUI_AND_TANSTACK_START, // 2025-12-04
        // END: 2025js-shadcn
        "how-to-build-an-animated-shadcn-tab-component-with-shadcn-ui", // 2026-03-30
        "build-an-admin-dashboard-sidebar-with-shadcn-ui-and-base-ui", // 2026-04-15
        "how-to-build-an-animated-badge-component-with-shadcn-ui", // 2026-06-25
        "how-to-build-production-ready-card-components-with-shadcn-ui", // 2026-07-08
        "how-to-build-a-shadcn-sheet-component-in-react-cart-and-filter-panel-examples", // 2026-07-13
        "build-a-reusable-date-time-picker-in-react-with-shadcn-ui", // 2026-07-23
        "a-guide-to-modern-react-form-architecture-tanstack-form-zod-shadcn", // 2026-07-29
        "how-to-create-a-marketing-landing-page-using-shadcn-ui", // 2026-07-31
        "how-to-build-landing-page-nextjs-shadcn", // 2026-08-04
        "how-to-create-a-kyc-onboarding-flow-with-shadcn-ui", // 2026-08-14
        "how-to-build-an-ai-chat-app-interface-with-the-ai-sdk", // 2026-09-12
        "how-to-add-shadcn-ui-charts-to-nextjs", // 2026-10-02
        "how-to-build-a-website-user-interface-faster-using-ai-prompts", // 2026-10-19
        "how-to-use-shadcn-ui-in-react-native-applications-full-handbook", // 2026-11-06
        "how-to-set-up-and-customize-light-and-dark-mode-in-shadcn-with-next-js", // 2026-11-25
        // END: 2026js-shadcn
        // END: js-shadcn
      ]], [
      "js-tanstack", [
        "a-guide-to-modern-react-form-architecture-tanstack-form-zod-shadcn", // 2026-07-29
        "master-modern-react-routing-tanstack-router-crash-course", // 2026-10-09
        // END: 2026js-tanstack
        // END: js-tanstack
      ]], [
      "js-vue", [
        "build-a-vue-ecommerce-app-using-msw", // 2024-07-08
        "how-event-handling-works-in-vue-3-guide-for-devs", // 2024-09-12
        // END: 2024js-vue
        "learn-vuejs-in-this-beginners-course", // 2025-05-23
        "how-vue-composables-work", // 2025-06-14
        "learn-vuejs-javascript-framework-course", // 2205-11-11
        // END: 2025js-vue
        // END: js-vue
      ]], [
      "js-next", [
        "how-to-build-a-jamstack-site-with-next-js-and-vercel-jamstack-handbook", // 2020-09-18
        // END: 2020js-next
        // END: 2021js-next
        // END: 2022js-next
        // END: 2023js-next
        "how-to-build-a-realtime-chart-with-react-and-pusher", // 2024-05-02
        "learn-to-code-rest-apis-using-nextjs-14", // 2024-06-04
        "mastering-shadcn-ui-components", // 2024-06-28
        "nextjs-clerk-neon-fullstack-development", // 2024-07-10
        "how-to-set-up-a-ci-cd-pipeline-with-husky-and-github-actions", // 2024-07-15
        "server-side-rendering-in-next-js-for-improved-seo", // 2024-07-17
        "next-js-performance-optimization", // 2024-07-19
        "build-an-invoice-saas-app-with-next-js-and-neon-postgres", // 2024-08-01
        "how-to-index-nextjs-pages-with-indexnow", // 2024-08-06
        HOW_TO_SECURE_A_NEXTJS_AI_APPLICATION_DEPLOYED_ON_VERCEL, // 2024-08-19
        "what-is-speedy-web-compiler", // 2024-09-05
        "how-to-set-up-eslint-prettier-stylelint-and-lint-staged-in-nextjs", // 2024-09-17
        "how-to-create-a-nextjs-pwa", // 2024-09-21
        "integrate-wordpress-with-nextjs", // 2024-10-02
        "how-i-built-a-custom-video-conferencing-app-with-stream-and-nextjs", // 2024-10-03
        "create-a-front-end-portfolio-project-with-nextjs-and-threejs", // 2024-10-03
        "what-are-pre-rendering-and-hydration-in-web-dev", // 2024-10-07
        "mobile-app-development-course-with-react-native-supabase-nextjs", // 2024-10-16
        "how-to-pass-additional-arguments-to-nextjs-server-actions", // 2024-10-23
        "build-your-own-rag-chatbot-with-javascript", // 2024-11-08
        "build-deploy-a-full-stack-dating-app", // 2024-11-13
        "handling-forms-nextjs-server-actions-zod", // 2024-11-23
        "learn-event-driven-architecture-by-building-a-saas-application", // 2024-11-28
        "nextjs-vs-react-differences", // 2024-12-05
        "create-and-send-email-templates-using-react-email-and-resend-in-nextjs", // 2024-12-14
        // END: 2024js-next
        "optimize-nextjs-web-apps-for-better-performance", // 2025-01-02
        "talk-to-databases-using-ai-build-a-sql-query-data-extractor", // 2025-01-09
        "integrate-discord-webhooks-with-nextjs-15-example-project", // 2025-01-21
        "build-a-full-stack-app-with-nextjs-and-strapi", // 2025-02-05
        "build-an-analytical-dashboard-with-nextjs", // 2025-02-06
        HOW_TO_BUILD_A_REPLIT_CLONE_WITH_SOCKETIO_MONACO_EDITOR_AND_COPILOTKIT, // 2025-02-21
        "build-a-full-stack-ai-note-taking-app-with-nextjs-and-supabase", // 2025-03-21
        "how-incremental-static-regeneration-isr-works-in-nextjs", // 2025-05-02
        HOW_TO_BUILD_A_SIMPLE_PORTFOLIO_BLOG_WITH_NEXTJS, // 2025-05-30
        "build-and-deploy-a-calendly-clone-with-google-calendar-integration", // 2025-06-24
        "how-to-use-the-view-transition-api", // 2025-07-02
        "how-to-deploy-a-nextjs-api-to-production-using-sevalla", // 2025-08-02
        THE_NEXTJS_15_STREAMING_HANDBOOK, // 2025-08-07
        "learn-nextjs-15-caching-and-rendering", // 2025-08-14
        "how-to-deploy-a-nextjs-api-with-postgresql-and-sevalla", // 2025-08-18
        "how-to-choose-the-right-nextjs-authentication-library", // 2025-09-23
        "how-to-reduce-round-trip-time-rtt-with-nextjs", // 2025-11-06
        // END: 2025js-next
        "how-to-build-an-in-memory-rate-limiter-in-nextjs", // 2026-01-10
        "how-to-use-tailwind-sidebar-npm-package-in-react-nextjs", // 2026-01-15
        "how-to-build-an-ai-social-media-post-scheduler-using-gemini-and-late-api-in-nextjs", // 2026-01-31
        "why-your-ui-wont-update-debugging-stale-data-and-caching-in-react-apps", // 2026-02-06
        HOW_TO_BUILD_A_PRODUCTION_READY_FEATURE_FLAG_SYSTEM_WITH_NEXTJS_AND_SUPABASE, // 2026-02-06
        "prevent-idor-in-nextjs", // 2026-02-28
        "loom-clone-next-javascript-mux", // 2026-03-03
        "build-an-e-commerce-web-app-with-paystack-nextjs-supabase", // 2026-03-19
        "how-to-share-components-between-server-and-client-in-nextjs", // 2026-03-28
        "how-to-build-a-multi-tenant-saas-platform-with-next-js-express-and-prisma", // 2026-04-29
        "how-to-deploy-a-full-stack-next-js-app-on-cloudflare-workers-with-github-actions-ci-cd", // 2026-04-29
        "build-an-ai-agent-in-telegram-with-vercel-cursor-composio", // 2026-06-26
        HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
        "what-to-do-if-your-site-is-about-to-hit-vercels-free-image-optimization-cap", // 2026-08-19
        "how-to-build-a-flashcard-study-app-with-next-js-and-mongodb", // 2026-08-27
        "build-an-ai-resume-screening-tool-with-next-js-supabase-and-typesafe-jev", // 2026-09-29
        "how-to-add-shadcn-ui-charts-to-nextjs", // 2026-10-02
        "build-your-own-ai-app-builder-with-next-js-aws-and-sandboxes", // 2026-10-02
        "build-an-ai-support-system-that-automatically-routes-bugs-to-github", // 2026-10-02
        "nextjs-json-ld-structured-data", // 2026-10-11
        "how-to-build-a-website-user-interface-faster-using-ai-prompts", // 2026-10-19
        "how-to-build-passkey-authentication-with-webauthn-next-js-and-nestjs", // 2026-10-28
        "how-to-build-a-translator-with-chrome-s-built-in-ai", // 2026-11-17
        "how-to-set-up-and-customize-light-and-dark-mode-in-shadcn-with-next-js", // 2026-11-25
        // END: 2026js-next
        // END: js-next
      ]], [
      "js-nuxt", [
        "rbac-community-dashboard-with-nuxt", // 2024-11-23
        // END: 2024js-nuxt
        "how-to-set-up-social-authentication-with-strapi-and-nuxtjs", // 2025-01-15
        // END: 2025js-nuxt
        // END: js-nuxt
      ]], [
      "js-electron", [
        "integrate-tailwind-with-electron", // 2025-08-14
        // END: 2025js-electron
        // END: js-electron
      ]], [
      "js-express", [
        "learn-api-fundamentals-and-architecture", // 2025-03-22
        "an-animated-introduction-to-web-development-from-back-to-front", // 2025-06-26
        HOW_TO_BUILD_PRODUCTION_READY_FULL_STACK_APPS_WITH_THE_MERN_STACK, // 2025-07-07
        HOW_TO_BUILD_A_TELEHEALTH_APP_USING_STREAM_VIDEO_AND_CHAT_SDK_IN_REACT, // 2025-07-19
        "how-to-assign-unique-ids-to-express-api-requests-for-tracing", // 2025-08-20
        "build-and-deploy-an-image-hosting-service-on-sevalla", // 2025-09-26
        "how-does-the-morgan-library-work", // 2025-09-30
        "how-to-fix-cross-origin-errors", // 2025-10-01
        "the-json-web-token-handbook-learn-to-use-jwts-for-web-authentication", // 2025-10-09
        "how-to-containerize-and-deploy-your-nodejs-applications", // 2025-10-10
        HOW_TO_BUILD_A_TO_DO_LIST_MCP_SERVER_USING_TYPESCRIPT, // 2025-10-23
        HOW_TO_IMPLEMENT_MULTI_THREADING_IN_NODEJS_WITH_WORKER_THREADS_FULL_HANDBOOK, // 2025-10-25
        "intro-to-backend-web-development-nodejs-express-mongodb", // 2025-11-18
        HOW_TO_USE_TO_DOCKER_WITH_NODEJS_HANDBOOK, // 2025-11-19
        "how-to-build-a-secure-authentication-system-with-jwt-and-refresh-tokens", // 2025-11-26
        "build-a-support-agent-with-vercel-ai-sdk", // 2025-12-24
        // END: 2025js-express
        "oauth-2-course-for-beginners", // 2026-01-07
        BUILD_A_PAYROLL_SYSTEM_WITH_EXPRESS_AND_MONNIFY_USING_BACKGROUND_JOBS, // 2026-01-15
        "how-to-deploy-mern-stack-notes-app-aws", // 2026-01-17
        "build-a-custom-pdf-text-extractor-with-nodejs-and-typescript", // 2026-02-13
        "rest-api-documentation-with-scalar", // 2026-02-26
        HOW_TO_BUILD_MCP_SERVERS_FOR_YOUR_INTERNAL_DATA, // 2026-03-05
        "how-to-build-production-ready-voice-agents", // 2026-03-07
        "how-to-build-real-time-update-systems-with-mosquitto-and-expressjs", // 2026-03-11
        "set-up-webauthn-in-node-js-for-passwordless-biometric-login", // 2026-03-20
        "how-to-go-from-toy-api-calls-to-production-ready-networking-in-javascript", // 2026-04-07
        "build-online-marketplace-with-next-js-express-stripe-connect", // 2026-04-10
        "apply-stride-threat-modeling-and-sonarqube-analysis-for-secure-software-development", // 2026-04-28
        "how-to-build-a-multi-tenant-saas-platform-with-next-js-express-and-prisma", // 2026-04-29
        "how-to-navigate-microservices-as-a-frontend-engineer", // 2026-05-05
        "how-to-bypass-cloud-smtp-restrictions-using-brevo-and-http-apis", // 2026-05-09
        "build-professional-web-scrapers-that-actually-work", // 2026-05-30
        "build-your-own-ai-agent", // 2026-06-02
        "how-attribute-based-access-control-helps-you-write-better-authorization-rules", // 2026-06-05
        "web-scraping-for-beginners-2026", // 2026-06-10
        "how-to-build-an-offline-ai-image-generator-in-node-js-with-qvac-and-socket-io", // 2026-06-1
        "role-based-access-control-nodejs-rest-api-jwt", // 2026-07-09
        "containerize-a-node-js-app-with-docker-and-deploy-with-github-actions", // 2026-07-15
        "how-to-build-rag-chatbot-nodejs-gemini-pgvector", // 2026-07-16
        "how-to-fix-common-web-application-security-vulnerabilities-in-node-js", // 2026-07-16
        "how-to-manage-secrets-securely-with-azure-key-vault-in-node-js", // 2026-07-20
        "how-to-build-a-multi-tenant-saas-api-with-nodejs-rbac-and-audit-logging", // 2026-07-21
        "build-bulletproof-apis-using-typescript-in-express", // 2026-07-24
        "how-to-build-ai-agent-function-calling-nodejs-gemini", // 2026-07-25
        "how-to-implement-privacy-by-design-in-modern-apis", // 2026-08-04
        "how-to-fix-the-dual-write-problem-in-node-js-with-the-outbox-pattern", // 2026-08-06
        "how-to-automate-your-tests-in-express-using-vitest", // 2026-08-29
        "how-to-build-a-scholarship-research-mcp-server-with-node-js-express-and-mongodb", // 2026-09-05
        "how-orms-still-let-sql-injection-through-and-how-to-close-the-gaps", // 2026-09-29
        NODEJS_AND_EXPRESSJS_HANDBOOK_FOR_BEGINNERS, // 2026-10-01
        "how-file-transfer-services-work", // 2026-11-10
        "learn-cybersecurity-for-back-end-developers", // 2026-12-02
        "build-ai-agents-from-scratch-with-javascript", // 2026-12-10
        // END: 2026js-express
        // END: js-express
      ]], [
      "js-axios", [
        "fetch-api-vs-axios-vs-alova", // 2025-04-02
        // END: 2025js-axios
        // END: js-axios
      ]], [
      "js-hono", [
        "build-production-ready-web-apps-with-hono", // 2025-09-09
        // END: 2025js-hono
        "how-to-build-type-safe-apis-with-hono-and-zod", // 2026-08-24
        // END: 2026js-hono
        // END: js-hono
      ]], [
      "js-nest", [
        "how-to-setup-typeorm-datasource-nestjs-app", // 2024-04-25
        "how-to-add-jwt-based-authentication-in-nest-js", // 2024-07-31
        "how-to-handle-file-uploads-in-nestjs-with-multer", // 2024-08-28
        // END: 2024js-nest
        "create-microservices-with-nestjs", // 2025-03-27
        "nestjs-unit-testing-e2e-testing-guide", // 2025-04-16
        THE_NESTJS_HANDBOOK_LEARN_TO_USE_NEST_WITH_CODE_EXAMPLES, // 2025-06-14
        "learn-nestjs-for-beginners", // 2025-12-03
        // END: 2025js-nest
        "rest-api-documentation-with-scalar", // 2026-02-26
        "the-saga-pattern-in-node-js-roll-back-distributed-transactions-across-microservices", // 2026-06-13
        "how-to-implement-paypal-in-a-microservice-architecture-using-nestjs-grpc-and-docker", // 2026-07-17
        "how-to-use-nestjs-observe-an-observability-handbook-for-devs", // 2026-10-05
        "how-to-build-passkey-authentication-with-webauthn-next-js-and-nestjs", // 2026-10-28
        HOW_TO_BUILD_A_PRODUCTION_READY_AUTHENTICATION_AUTHORIZATION_SYSTEM_WITH_ANGULAR_AND_NESTJS, // 2026-11-30
        SOCKET_IO_HANDBOOK_BUILD_SCALABLE_REAL_TIME_SYSTEMS_WITH_NODE_JS, // 2026-12-19
        // END: 2026js-nest
        // END: js-nest
      ]], [
      "js-scalar", [
        // END: 2026js-scalar
        // END: js-scalar
      ]], [
      "js-angular", [
        "how-to-transform-an-angular-appl-with-signals", // 2024-09-10
        // END: 2024js-angular
        HOW_TO_BUILD_A_REALTIME_CHAT_APP_WITH_ANGULAR_20_AND_SUPABASE, // 2025-06-17
        // END: 2025js-angular
        HOW_TO_BUILD_A_PRODUCTION_READY_AUTHENTICATION_AUTHORIZATION_SYSTEM_WITH_ANGULAR_AND_NESTJS, // 2026-11-30
        // END: 2026js-angular
        // END: js-angular
      ]], [
      "js-svelte", [
        "svelte-i18n-and-localization-made-easy", // 2024-12-06
        // END: 2024js-svelte
        "learn-interactive-data-visualization-with-svelte-and-d3", // 2025-07-17
        // END: 2025js-svelte
        "data-visualization-tools-for-svelte-developers", // 2026-04-14
        // END: 2026js-svelte
        // END: js-svelte
      ]], [
      "js-astro", [
        "how-to-build-a-callout-component-for-your-astro-blog", // 2024-10-22
        // END: 2024js-astro
        "build-secure-ssr-authentication-with-supabase-astro-and-cloudflare-turnstile", // 2025-06-21
        // END: 2025js-astro
        "how-to-build-a-headless-wordpress-frontend-with-astro-ssr-on-cloudflare-pages", // 2026-04-21
        // END: 2026js-astro
        // END: js-astro
      ]], [
      "js-supabase", [
        "set-up-authentication-in-apps-with-supabase", // 2024-01-29
        "add-auth-to-flutter-apps-with-supabase-auth-ui", // 2024-06-03
        "authenticate-react-app-using-firebase", // 2024-10-02
        "mobile-app-development-course-with-react-native-supabase-nextjs", // 2024-10-16
        // END: 2024js-supabase
        "backend-as-a-service-beginners-guide", // 2025-02-17
        HOW_TO_BUILD_A_SOCIAL_LEARNING_PLATFORM_USING_NEXTJS_STREAM_AND_SUPABASE, // 2025-03-04
        "build-a-full-stack-ai-note-taking-app-with-nextjs-and-supabase", // 2025-03-21
        HOW_TO_BUILD_A_REALTIME_CHAT_APP_WITH_ANGULAR_20_AND_SUPABASE, // 2025-06-17
        "build-secure-ssr-authentication-with-supabase-astro-and-cloudflare-turnstile", // 2025-06-21
        "how-to-build-database-seed-scripts-for-your-node-application", // 2025-07-29
        "how-to-deploy-a-flutter-web-app-to-firebase-hosting-with-github-actions", // 2025-08-21
        "how-to-set-up-firebase-crashlytics-in-a-flutter-app-ios-and-android", // 2025-08-21
        "how-to-build-an-upload-service-in-flutter-web-with-firebase", // 2025-09-06
        "firebase-rbac-custom-claims-rules", // 2025-10-15
        "supabase-for-beginners", // 2025-12-17
        // END: 2025js-supabase
        HOW_TO_BUILD_AN_AI_POWERED_RAG_SEARCH_APPLICATION_WITH_NEXTJS_SUPABASE_AND_OPENAI, // 2026-01-28
        HOW_TO_BUILD_A_PRODUCTION_READY_FEATURE_FLAG_SYSTEM_WITH_NEXTJS_AND_SUPABASE, // 2026-02-06
        "build-an-e-commerce-web-app-with-paystack-nextjs-supabase", // 2026-03-19
        "how-to-deploy-a-full-stack-next-js-app-on-cloudflare-workers-with-github-actions-ci-cd", // 2026-04-29
        HOW_TO_USE_DART_CLOUD_FUNCTIONS_AND_THE_FIREBASE_ADMIN_SDK, // 2026-05-23
        "technical-design-decisions-educational-app-llms", // 2026-06-04
        HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
        REACT_NATIVE_LIVE_ACTIVITIES_HANDBOOK, // 2026-07-15
        "build-an-ai-resume-screening-tool-with-next-js-supabase-and-typesafe-jev", // 2026-09-29
        // END: 2026js-supabase
        // END: js-supabase
      ]], [
      "js-zod", [
        "how-to-build-type-safe-apis-with-hono-and-zod", // 2026-08-24
        "how-to-get-reliable-structured-data-out-of-an-llm", // 2026-08-28
        "master-modern-react-routing-tanstack-router-crash-course", // 2026-10-09
        // END: 2026js-zod
        // END: js-zod
      ]], [
      "js-gatsby", [
        "what-are-pre-rendering-and-hydration-in-web-dev", // 2024-10-07
        // END: 2024js-gatsby
        // END: js-gatsby
      ]], [
      "js-n8n", [
        "how-to-vibe-code-with-help-from-n8n", // 2025-07-09
        "how-to-build-ai-workflows-with-n8n", // 2025-10-14
        "a-beginners-guide-to-automation-with-n8n", // 2025-11-04
        "build-complex-workflows-with-n8n-and-master-ai-integration", // 2025-11-13
        "learn-n8n-to-design-develop-and-deploy-production-grade-ai-agents", // 2025-12-12
        // END: 2025js-n8n
        "how-to-build-an-autonomous-ai-agent-with-n8n-and-decapod", // 2026-03-12
        "build-an-ai-powered-research-automation-system-with-n8n-groq-and-academic-apis", // 2026-03-17
        "how-to-build-a-self-hosted-whatsapp-bot-with-n8n-and-waha", // 2026-05-11
        "build-a-self-healing-ci-cd-pipeline-with-ai", // 2026-06-15
        "create-scalable-ai-automations-with-n8n", // 2026-10-10
        "ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent", // 2026-12-04
        "n8n-error-handling-and-retries", // 2026-12-18
        // END: 2026js-n8n
        // END: js-n8n
      ]], [
      "js-d3", [
        "learn-data-visualization-in-this-free-17-hour-course", // 2021-02-23
        // END: js-2021d3
        // END: js-2022d3
        // END: js-2023d3
        // END: js-2024d3
        "learn-interactive-data-visualization-with-svelte-and-d3", // 2025-07-17
        // END: js-2025d3
        // END: js-d3
      ]], [
      "js-three", [
        "how-webgl-and-threejs-power-interactive-online-stores", // 2025-08-26
        "create-3d-web-experiences-with-javascript-and-threejs", // 2025-08-28
        "creative-web-development-with-threejs-and-blender", // 2025-11-06
        "create-a-cute-room-portfolio-with-threejs-blender-javascript", // 2025-11-19
        // END: 2025js-three
        "3d-web-development-with-blender-and-three-js", // 2026-04-23
        // END: 2026js-three
        // END: js-three
      ]], [
      "js-hono", [
        "type-safety-without-code-generation-using-trpc-and-hono", // 2026-01-13
        // END: 2026js-hono
        // END: js-hono
      ]], [
      "js-tensorflow", [
        // END: 2024js-tensorflow
        // END: 2025js-tensorflow
        "build-ai-apps-in-the-browser-with-tensorflow-js-and-webgpu", // 2026-05-27
        // END: 2026js-tensorflow
        // END: js-tensorflow
      ]], [
      "js-shopify", [
        "shopify-ajax-cart-drawer", // 2026-07-03
        // END: 2024js-shopify
        // END: 2025js-shopify
        // END: 2026js-shopify
        // END: js-shopify
      ]], [
      "js-mermaid", [
        "diagrams-as-code-with-mermaid-github-and-vs-code", // 2023-09-07
        // END: 2024js-mermaid
        "how-to-make-flowcharts-with-mermaid", // 2025-01-13
        "use-mermaid-javascript-library-to-create-flowcharts", // 2025-01-13
        HOW_TO_BECOME_AN_ANALYTICAL_PROGRAMMER_COMPARE_FIVE_PROJECTS, // 2025-05-12
        // END: 2025js-mermaid
        // END: js-mermaid
      ]], [
      "js-playwright", [
        // END: 2025js-playwright
        "software-testing-with-playwright", // 2026-03-20
        "reusable-architecture-for-large-nextjs-applications", // 2026-04-04
        "how-i-tested-malaysia-s-open-data-portals-with-plain-english", // 2026-04-24
        // END: 2026js-playwright
        // END: js-playwright
      ]], [
      "css", [
        "how-to-make-responsiveness-super-simple-with-css-variables", // 2018-02-27
        // END: 2018css
        // END: 2019css
        // END: 2020css
        "css-positioning-and-flexbox-explained", // 2021-03-09
        "learn-flexbox-build-5-layouts", // 2021-03-30
        "learn-css-background-properties", // 2021-04-03
        "learn-css-media-queries-by-building-projects", // 2021-04-27
        "css-flexbox-and-grid-tutorial", // 2021-09-09
        // END: 2021css
        "how-to-create-a-css-only-loader", // 2022-01-15
        "section-divider-using-css", // 2022-02-26
        "learn-html-and-css-from-the-ceo-of-scrimba", // 2022-09-25
        "web-layouts-use-css-grid-and-flex-to-create-responsive-webpages", // 2022-10-22
        // END: 2022css
        "perfect-html-input", // 2023-01-05
        "responsive-design-best-practices", // 2023-05-31
        // END: 2023css
        "how-to-add-media-to-your-html-email-template", // 2024-04-24
        "how-to-create-a-mansory-layout-using-html-and-css", // 2024-06-18
        "breakpoints-for-responsive-web-design", // 2024-06-24
        "media-queries-vs-container-queries", // 2024-06-28
        "create-24-css-projects", // 2024-07-17
        "build-a-bitcoin-to-usd-calculator", // 2024-07-22
        "what-is-css-subgrid", // 2024-08-21
        "how-to-create-interactive-html-prototypes", // 2024-08-27
        "how-to-build-an-accessible-modal-with-example-code", // 2024-08-27
        "how-to-use-html-attributes-to-make-your-websites-and-apps-more-accessible", // 2024-09-06
        "how-to-use-css-to-improve-web-accessibility", // 2024-09-19
        "rounded-and-curved-edge-css-shapes", // 2024-10-15
        "filling-css-loaders", // 2024-10-24
        "less-common-html-elements-and-how-to-use-them", // 2024-11-05
        "what-happens-when-you-visit-a-website", // 2024-11-16
        "create-meme-generator-using-html-canvas", // 2024-11-20
        "zig-zag-css-loaders", // 2024-11-21
        // END: 2024css
        "build-a-simple-portfolio-website-with-html-and-css", // 2025-01-14
        "how-to-programmatically-highlight-text-with-the-css-custom-highlight-api", // 2025-01-16
        "how-to-use-testcontainers-in-net", // 2025-03-26
        "how-to-use-css-text-wrap-property", // 2025-04-14
        "how-to-create-accessible-and-user-friendly-forms-in-react", // 2025-04-30
        THE_FRONT_END_PERFORMANCE_OPTIMIZATION_HANDBOOK,// 2025-05-07
        IMPLEMENT_A_SERVICE_WORKER_WITH_WORKBOX_IN_A_PWA, // 2025-06-23
        "how-to-use-the-view-transition-api", // 2025-07-02
        "build-a-word-search-game-using-html-css-and-javascript", // 2025-07-15
        "how-to-build-simpler-accordion-menus-with-html-details", // 2025-07-21
        "improve-web-accessibility-with-landmarks", // 2025-08-06
        "how-to-design-accessible-browser-extensions", // 2025-09-10
        "how-to-build-a-portfolio-website-using-figma-and-ai-tools", // 2025-11-18
        "learn-css-flexbox-for-beginners-free-2-hour-course", // 2025-11-26
        // END: 2025css
        HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS, // 2026-01-31
        "center-any-element-in-css", // 2026-03-07
        "atomic-and-functional-css", // 2026-03-20
        "build-responsive-accessible-ui-with-react-and-semantic-html", // 2026-04-08
        "how-to-build-high-ranking-seo-landing-page", // 2026-05-06
        "how-declarative-partial-updates-work-in-html", // 2026-05-30
        "how-to-build-responsive-designs-and-scroll-effects-with-css-container-queries", // 2026-06-03
        "how-to-build-a-case-converter-tool", // 2026-06-12
        "how-to-build-text-compare-tool-html-css-javascript", // 2026-07-02
        "how-to-create-accessible-modals-and-pop-ups-using-html-css-and-minimal-javascript", // 2026-07-18
        "how-to-make-a-static-html-page-editable-in-the-browser-with-vanilla-javascript", // 2026-07-23
        "how-to-build-more-accessible-websites-with-wcag-2-2", // 2026-08-19
        "how-to-build-a-bulk-image-compressor-tool-with-html-css-and-javascript", // 2026-09-19
        "fullscreen-api-javascript-wake-lock", // 2026-09-29
        "how-to-build-a-real-time-word-counter-tool-with-html-css-and-javascript", // 2026-09-30
        "css-content-visibility-rendering-performance", // 2026-10-01
        BUILD_PDF_STORYBOARD_GENERATOR_JAVASCRIPT, // 2026-11-07
        "how-to-build-a-retro-dashboard-with-webdatarocks-highcharts-and-pure-css", // 2026-12-07
        "how-to-debug-scroll-driven-animations-with-chrome-devtools-ai-assistance", // 2206-12-09
        // END: 2026css
        // END`: css
      ]], [
      "css-tailwind", [
        "how-to-build-a-login-page-with-material-tailwind-framework", // 2024-04-29
        "how-to-style-react-components", // 2024-05-22
        "build-a-counter-button-with-react", // 2024-07-10
        "create-a-front-end-portfolio-project-with-nextjs-and-threejs", // 2024-10-03
        "learn-tailwind-css-by-building-a-responsive-product-card", // 2024-10-11
        "how-to-integrate-tailwind-with-django", // 2024-11-05
        // END: 2024css-tailwind
        "build-and-deploy-a-calendly-clone-with-google-calendar-integration", // 2025-06-24
        "learn-react-and-tailwind-css-for-front-end-development", // 2025-08-04
        "integrate-tailwind-with-electron", // 2025-08-14
        "how-to-build-an-ai-study-planner-agent-using-gemini-in-python", // 2025-09-06
        "figma-mcp-vs-kombai-frontend-clone-comparison", // 2025-12-09
        // END: 2025css-tailwind
        "how-to-use-tailwind-sidebar-npm-package-in-react-nextjs", // 2026-01-15
        "how-to-use-flex-in-tailwind-css-and-justify-flex-items", // 2026-03-12
        "how-to-build-a-multi-tenant-saas-platform-with-next-js-express-and-prisma", // 2026-04-29
        "how-to-deploy-a-full-stack-next-js-app-on-cloudflare-workers-with-github-actions-ci-cd", // 2026-04-29
        "master-full-stack-mobile-development-with-react-native", // 2026-07-16
        "how-to-build-a-flashcard-study-app-with-next-js-and-mongodb", // 2026-08-27
        "how-to-build-a-website-user-interface-faster-using-ai-prompts", // 2026-10-19
        "how-to-set-up-and-customize-light-and-dark-mode-in-shadcn-with-next-js", // 2026-11-25
        // END: 2026css-tailwind
        // END: css-tailwind
      ]], [
      "npm", [
        // END: 2023npm
        "how-to-build-a-login-page-with-material-tailwind-framework", // 2024-04-29
        "how-to-host-static-sites-on-azure-static-web-apps", // 2024-06-18
        "when-to-use-npm-packages", // 2024-06-24
        "how-to-upgrade-node-and-jest-while-on-react-scripts-v4", // 2024-07-11
        // END: 2024npm
        // END: 2025npm
        // END: npm
      ]], [
      "py", [
        "python-for-everybody", // 2019-05-02
        "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
        "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
        // END: 2019
        "python-dictionary-guide", // 2020-10-27
        // END: 2020py
        "algorithms-and-data-structures-free-treehouse-course", // 2021-03-19
        "learn-algorithms-and-data-structures-in-python", // 2021-09-18
        "python-tuple-vs-list-what-is-the-difference", // 2021-09-21
        // END: 2021py
        "binary-search-in-python-with-examples", // 2022-07-19
        "best-practices-for-refactoring-code", // 2022-08-18
        "introduction-to-linked-lists-in-python", // 2022-09-23
        "bubble-sort-algorithm-in-java-cpp-python-with-example-code", // 2022-09-30
        "stack-data-structure-solve-coding-challenges", // 2022-10-07
        GO_BEGINNERS_HANDBOOK, // 2022-10-19
        // END: 2022py
        "learn-data-structures-and-algorithms", // 2023-02-03
        "how-to-parse-a-string-in-python", // 2023-05-04
        "socket-programming-in-python", // 2023-05-05
        "check-python-version-how-to-check-py-in-mac-windows-and-linux", // 2023-07-07
        "ultimate-beginners-python-course", // 2023-09-20
        // END: 2023py
        "concurrency-in-python", // 2024-02-21
        "how-to-use-oop-in-python", // 2024-04-24
        "how-to-use-defaultdict-python", // 2024-05-02
        "how-to-install-python-on-a-mac", // 2024-05-09
        "automated-unit-testing-with-testgen-llm-and-cover-agent", // 2024-06-02
        APPLIED_DATA_SCIENCE_WITH_PYTHON_BOOK, // 2024-06-04
        "python-coding-challenges-for-beginners", // 2024-06-04
        "unit-testing-in-python", // 2024-06-10
        "how-to-fix-python-installation-errors-on-mac", // 2024-06-10
        "learn-python-for-data-science-hands-on-projects-with-eda-ab-testing-business-intelligence", // 2024-06-11
        "retrieval-augmented-generation-rag-handbook", // 2024-06-11
        "lambda-functions-in-python", // 2024-06-14
        "how-the-black-scholes-equation-works-python-examples", // 2024-06-17
        "how-to-handle-keyerror-exceptions-in-python", // 2024-06-18
        "first-class-functions-and-closures-in-python", // 2024-06-18
        "decorators-in-python-tutorial", // 2024-06-18
        "for-else-loop-in-python", // 2024-06-19
        "pyspark-for-beginners", // 2024-06-26
        "use-python-sdk-to-build-a-web-scraper", // 2024-07-10
        "how-to-use-python-generators", // 2024-07-10
        "how-to-build-an-interpretable-ai-deep-learning-model", // 2024-07-24
        "what-is-recursion", // 2024-07-25
        "basic-control-theory-with-python", // 2024-08-06
        "merge-word-documents-in-python", // 2024-08-13
        "how-to-generate-financial-press-reviews-using-ai", // 2024-08-20
        "how-to-build-good-coding-habits", // 2024-08-21
        "master-multimodal-data-analysis-with-llms-and-python", // 2024-09-04
        "shodan-what-to-know-about-the-internets-most-dangerous-search-engine", // 2024-09-10
        "end-to-end-machine-learning-course-project", // 2024-09-26
        "how-to-start-building-projects-with-llms", // 2024-09-30
        "improve-your-data-science-skills-by-solving-kaggle-challenges", // 2024-09-30
        WORK_WITH_SQLITE_IN_PYTHON_HANDBOOK, // 2024-10-02
        "getting-started-with-matplotlib", // 2024-10-08
        "python-zip-function-explained-with-examples", // 2024-10-10
        "binary-exponentiation-algorithm-explained-with-examples", // 2024-10-15
        "llm-powered-apps-langchain-vs-llamaindex-vs-nim", // 2024-10-22
        "object-oriented-programming-in-python-interview-questions", // 2024-10-25
        "tools-for-open-source-intelligence-gathering", // 2024-10-29
        "how-to-use-langchain-and-gpt-to-analyze-multiple-documents", // 2024-11-07
        LEARN_PYTHON_FOR_JAVASCRIPT_DEVELOPERS_HANDBOOK, // 2024-11-22
        "how-to-contribute-to-open-source-projects-as-a-beginner", // 2024-12-05
        "build-a-web-application-security-scanner-with-python", // 2024-12-13
        "build-a-honeypot-with-python", // 2024-12-20
        // END: 2024py
        "build-a-real-time-network-traffic-dashboard-with-python-and-streamlit", // 2025-01-04
        "svm-kernels-how-to-tackle-nonlinear-data-in-machine-learning", // 2025-01-04
        "what-is-semantic-matching-find-words-in-a-document-using-nlp", // 2025-01-09
        AI_IN_AGRICULTURE_BOOK, // 2025-01-15
        "simplify-python-library-rpm-packaging-with-mock-and-podman", // 2024-01-16
        "understanding-deep-learning-research-tutorial-theory-code-and-math", // 2025-01-16
        "build-a-real-time-intrusion-detection-system-with-python", // 2025-01-21
        "what-are-scripts-and-how-do-they-work", // 2025-01-27
        "build-a-semantic-book-recommender-using-an-llm-and-python", // 2025-01-28
        "master-object-oriented-programming-in-python", // 2025-01-30
        "vyper-and-python-smart-contracts-on-blockchain-course", // 2025-02-04
        CLUSTERING_IN_PYTHON_A_MACHINE_LEARNING_HANDBOOK, // 2025-02-06
        "what-is-polymorphism-in-python-example", // 2025-02-07
        PYTHON_MAGIC_METHODS_PRACTICAL_GUIDE, // 2025-03-21
        "how-to-use-pythons-built-in-profiling-tools-examples-and-best-practices", // 2025-03-26
        "send-emails-in-python-using-mailtrap-smtp-and-the-email-api", // 2025-03-28
        WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
        BUILD_A_TEAM_OF_AI_AGENTS_FOR_YOUR_WEBSITE_FOR_FREE, // 2025-04-01
        BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R, // 2025-04-15
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        "how-to-copy-objects-in-python", // 2025-04-18
        "data-loading-with-python-and-ai", // 2025-04-18
        "what-makes-code-vulnerable-and-how-to-fix-it", // 2025-04-22
        "code-your-own-llama-4-llm-from-scratch", // 2025-04-25
        "learn-college-calculus-and-implement-with-python", // 2025-04-30
        "build-a-local-ai", // 2025-05-07
        "how-to-refactor-complex-codebases", // 2025-05-22
        "build-your-own-vit-model-from-scratch", // 2025-05-28
        "the-agentic-ai-handbook", // 2025-05-28
        LEETCODE_DSA_CONCEPTS_HANDBOOK, // 2025-05-30
        BUILD_A_MULTILAYER_PERCEPTRON_WITH_EXAMPLES_AND_PYTHON_CODE, // 2025-05-31
        "a-beginners-guide-to-graphs", // 2025-06-03
        THE_OPEN_SOURCE_LLM_AGENT_HANDBOOK, // 2025-06-03
        "an-animated-introduction-to-programming-with-python", // 2025-06-17
        "how-to-use-pytest-a-guide-to-testing-in-python", // 2025-07-09
        "how-ai-agents-remember-things-vector-stores-in-llm-memory", // 2025-07-17
        "learn-enterprise-ai-embeddings-rag-and-multimodal-agents-using-amazon-nova-and-bedrock", // 2025-08-01
        "extract-insights-from-text-using-named-entity-recognition", // 2025-08-01
        "how-to-fix-the-python-enoent-error-when-setting-up-mcp-servers-a-complete-guide", // 2025-08-09
        "how-ai-is-changing-the-way-we-code", // 2025-08-15
        "deep-reinforcement-learning-in-natural-language-understanding", // 2025-08-16
        "how-bag-of-words-works", // 2025-08-25
        "build-an-ai-coding-agent-in-python", // 2025-09-03
        "graph-algorithms-in-python-bfs-dfs-and-beyond", // 2025-09-04
        "prompt-engineering-cheat-sheet-for-gpt-5", // 2025-09-12
        "run-python-gui-in-github-codespaces", // 2025-09-13
        "how-does-cosine-similarity-work", // 2025-09-18
        "build-a-multimodal-translator-for-accessible-education", // 2025-09-18
        "how-to-tokenize-text-in-python", // 2025-09-20
        "build-an-enterprise-grade-ai-project", // 2025-09-25
        BUILD_AN_AI_CODING_AGENT_WITH_PYTHON_AND_GEMINI, // 2025-10-03
        "build-a-rate-limiter-with-redis-and-python", // 2025-10-04
        "how-to-work-with-environment-variables-in-python", // 2025-10-09
        "how-to-securely-deploy-apis-to-amazon-lambda-a-practical-guide", // 2025-10-10
        "how-to-use-strix-the-open-source-ai-agent-for-security-testing", // 2025-10-14
        "concurrency-vs-parallelism-whats-the-difference-and-why-should-you-care", // 2025-10-18
        "how-to-parse-ini-config-files-in-python-with-configparser", // 2025-10-18
        "how-to-turn-websites-into-llm-ready-data-using-firecrawl", // 2025-10-23
        "how-to-work-with-toml-files-in-python", // 2025-10-25
        "mcp-vs-apis-whats-the-real-difference", // 2025-10-30
        "how-to-parse-json-in-python-with-examples", // 2025-10-30
        "how-to-build-your-own-mcp-server-with-python", // 2025-10-31
        "how-to-manage-python-packages-with-uv", // 2025-11-03
        "how-to-use-langchain-and-langgraph-a-beginners-guide-to-ai-workflows", // 2025-11-06
        "private-voice-assistant-using-open-source-tools", // 2025-11-06
        "cryptography-for-beginners-full-python-course-sha-256-aes-rsa-passwords", // 2025-11-06
        "how-to-run-an-open-source-llm-on-your-personal-computer-run-ollama-locally", // 2025-11-12
        "how-to-parse-xml-in-python-without-using-external-libraries", // 2025-11-13
        "how-to-solve-5-common-rag-failures-with-knowledge-graphs", // 2025-11-14
        "how-to-compress-your-prompts-and-reduce-llm-costs", // 2025-11-19
        "how-to-manage-your-python-projects-with-poetry", // 2025-11-22
        "how-to-build-an-ai-driven-search-experience-using-meilisearch", // 2025-11-27
        "how-to-build-your-first-mcp-server-using-fastmcp", // 2025-12-04
        "how-to-build-production-grade-generative-ai-applications", // 2025-12-09
        "how-to-reduce-latency-in-your-generative-ai-apps-with-gemini-and-cloud-run", // 2025-12-10
        "how-to-work-with-yaml-in-python-a-guide-with-examples", // 2025-12-11
        "how-to-perform-secure-hashing-using-pythons-hashlib-module", // 2025-12-16
        "how-to-build-a-real-time-ai-gym-coach-with-vision-agents", // 2025-12-20
        "how-to-test-and-improve-ai-applications-with-an-evaluation-flywheel", // 2025-12-22
        "how-to-run-a-docker-container-in-aws-lambda", // 2025-12-25
        // END: 2025py
        "a-developers-guide-to-proxy-servers", // 2026-01-07
        "how-to-manage-blue-green-deployments-on-aws-ecs-with-database-migrations", // 2026-01-16
        "learn-rag-and-mcp-fundamentals", // 2026-01-22
        "how-to-work-with-pdf-files-in-python-a-pypdf-guide", // 2026-01-24
        "build-pipeline-parallelism-from-scratch", // 2026-01-28
        "how-to-use-the-builder-pattern-in-python-a-practical-guide-for-devs", // 2026-01-29
        "how-to-use-the-factory-pattern-in-python-a-practical-guide", // 2026-02-10
        "how-to-build-ai-agents-that-remember-user-preferences-without-breaking-context", // 2026-02-12
        "how-to-build-a-real-time-public-speaking-and-presentation-coach", // 2026-02-12
        "how-to-implement-the-observer-pattern-in-python", // 2026-02-18
        "how-to-develop-ai-agents-using-langgraph-a-practical-guide", // 2026-02-19
        "build-and-deploy-multi-agent-ai-with-python-and-docker", // 2026-02-24
        "serverless-rag-pipeline-on-aws", // 2026-02-25
        "protect-sensitive-data-with-local-llms", // 2026-03-05
        "how-to-build-an-mcp-server-with-python-docker-and-claude-code", // 2026-03-11
        "how-to-build-a-spam-email-detector-with-python-and-naive-bayes-classifier", // 2026-03-11
        "how-to-build-a-serverless-rag-pipeline-on-aws-that-scales-to-zero", // 2026-03-12
        "how-to-implement-the-strategy-pattern-in-python", // 2026-03-12
        "recursion-in-python-intro-for-beginners", // 2026-03-13
        "passwords-hashing-and-salting-explained", // 2026-03-13
        "how-to-use-mlflow-to-manage-your-machine-learning-lifecycle", // 2026-03-24
        "how-to-use-the-command-pattern-in-python", // 2026-03-24
        "how-to-use-mcp-to-build-a-personal-financial-assistant", // 2026-03-26
        "how-passing-by-object-reference-works-in-python", // 2026-03-26
        "how-to-build-a-local-seo-audit-agent-with-browser-use-and-claude-api", // 2026-03-31
        "master-ai-drone-programming", // 2026-04-08
        "how-to-build-a-cost-efficient-ai-agent-with-tiered-model-routing", // 2026-04-09
        "how-to-keep-human-experts-visible-in-your-ai-assisted-codebase", // 2026-04-14
        "traditional-scraping-vs-ai-scraping", // 2026-04-17
        "multi-agent-ai-swarms-tracing", // 2026-04-24
        "deploying-serverless-spam-classifier", // 2026-04-30
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        "itcm-vs-dtcm-vs-ddr-embedded-memory-types-explained-handbook", // 2026-05-07
        QURT_THE_REAL_TIME_OS_INSIDE_YOUR_PHONE_S_PROCESSOR_FULL_HANDBOOK, // 2026-05-07
        HOW_TO_USE_SCONS_TO_BUILD_SOFTWARE_PROJECTS_FULL_HANDBOOK, // 2026-05-08
        "the-rise-of-ai-agents-how-software-is-learning-to-act", // 2026-05-09
        "how-to-build-optimal-ai-agents-that-actually-work-a-handbook-for-devs", // 2026-05-12
        "how-to-avoid-devops-mistakes", // 2026-05-15
        "build-a-calculator-with-tkinter-in-python", // 2026-05-15
        "ai-paper-review-language-models-are-few-shot-learners-gpt-3", // 2026-05-19
        "build-ai-image-de-identification-for-clinical-research", // 2026-05-23
        "production-rag-with-langchain-vector-databases", // 2026-05-28
        "rag-explained-simply-with-a-real-project", // 2026-05-29
        "gdpr-article-32-for-software-engineers-technical-controls-implementations-and-auditor-questions", // 2026-05-29
        "build-a-hybrid-cloud-platform-with-google-cloud-services-and-on-premise-k8s-infra", // 2026-05-29
        "build-professional-web-scrapers-that-actually-work", // 2026-05-30
        "how-contextual-embeddings-and-hybrid-search-fix-retrieval-failures", // 2026-05-30
        "how-to-build-an-ai-support-agent-that-knows-when-not-to-answer-tickets", // 2026-06-01
        HOW_TO_BUILD_BLUETOOTH_APPLICATIONS_WITH_ZEPHYR_OS_A_HANDBOOK_FOR_DEVS, // 2026-06-02
        "the-aws-finops-guide-for-series-a-startups", // 2026-06-03
        "how-to-automate-pdf-data-extraction-using-python", // 2026-06-04
        "backend-challenges-teams-face-when-processing-repeat-payments", // 2026-06-05
        "how-large-scale-platforms-handle-millions-of-daily-transactions", // 2026-06-13
        "how-to-build-a-production-safe-agent-loop-from-exit-conditions-to-audit-trails", // 2026-06-16
        "the-2026-finops-roadmap-from-cost-blind-engineer-to-cloud-financial-manager", // 2026-06-16
        "how-to-build-a-production-architecture-for-small-language-model-fleets", // 2026-06-18
        "how-to-handle-small-context-window-limits-in-rag-systems", // 2026-06-18
        "build-a-synthetic-dataset-for-ai-de-identification", // 2026-06-20
        "what-to-do-when-reflection-won-t-fix-your-ai-agent-s-output", // 2026-06-23
        "how-to-teach-a-small-llm-to-suggest-k12-creative-project-ideas", // 2026-06-24
        "how-to-build-production-grade-ai-guardrails-for-enterprise-applications-a-practical-guide", // 2026-06-25
        "build-a-personal-ai-web-research-agent-with-ollama-and-qwen", // 2026-06-27
        "how-bloom-filters-work-build-one-from-scratch-python", // 2026-06-29
        "how-to-build-your-own-local-ai-agent-with-tool-calling-and-memory", // 2026-07-08
        "build-an-mcp-server-with-fastmcp-for-local-ai-agent", // 2026-07-09
        "build-your-own-healthcare-ai-assistant-with-medgemma-ollama-and-open-webui", // 2026-07-09
        "how-to-turn-a-postman-collection-into-a-maintainable-pytest-suite", // 2026-07-10
        "how-to-build-and-schedule-local-ai-assistants-for-daily-tasks", // 2026-07-14
        "how-to-build-your-first-multi-agent-ai-system-in-python-and-langgraph", // 2026-07-15
        "understanding-dijkstra-s-algorithm", // 2026-07-16
        "how-to-evaluate-ai-agents-with-an-llm-as-a-judge-harness-in-python", // 2026-07-18
        "how-to-trace-and-monitor-ai-agents-with-langsmith", // 2026-07-23
        REMOTE_PROCEDURE_CALLS_PROTOCOL_BUFFERS_AND_MODERN_DISTRIBUTED_SYSTEMS_COMMUNICATION, // 2026-07-23
        "how-programmatic-advertising-works", // 2026-07-23
        "how-to-run-an-ai-extractability-audit", // 2026-07-23
        "how-to-use-prompt-engineering-and-context-engineering-for-ai-agents", // 2026-07-25
        "how-to-build-a-real-time-object-detection-and-tracking-pipeline-with-ros-2-and-yolov11", // 2026-07-25
        "make-your-antigravity-agent-skills-configurable-without-forking-them", // 2026-07-29
        "build-ai-applications-that-switch-models-automatically", // 2026-07-29
        "how-to-implement-hipaa-technical-safeguards-on-aws-full-handbook", // 2026-08-04
        "build-a-privacy-first-medical-image-de-identification-agent", // 2026-08-06
        HOW_TO_BUILD_A_BASIC_DISCORD_BOT_WITH_PYTHON, // 2026-08-15
        HOW_TO_BUILD_A_KNOWLEDGE_GRAPH_WITH_PYTHON_AND_NEO4J_HANDBOOK, // 2026-08-21
        "what-happens-to-a-medical-image-before-and-after-a-model-sees-it", // 2026-08-25
        "how-to-stop-letting-ai-agents-fake-their-own-tests", // 2026-08-27
        BUILD_AN_AI_ANALYSIS_AGENT, // 2026-09-02
        "how-to-build-a-deployment-checklist-that-actually-prevents-production-incidents", // 2026-09-10
        "what-is-an-agent-harness", // 2026-09-12
        "catch-security-vulnerabilities-code-pull-requests", // 2026-09-15
        "how-ai-coding-assistants-can-help-you-debug-without-writing-the-code-for-you", // 2026-09-19
        "how-to-build-a-reading-focused-blog-with-python-markdown-and-github-pages-for-free", // 2026-09-22
        "timescaledb-course-postgresql-for-time-series-data", // 2026-09-24
        "how-to-govern-ai-generated-infrastructure-with-policy-as-code-and-opa-full-handbook", // 2026-09-29
        "how-to-build-a-reliable-ai-assistant-with-the-claude-api", // 2026-09-29
        "how-to-debug-a-stuck-kubernetes-rollout-with-a-hands-on-lab", // 2026-10-01
        "how-to-create-system-design-diagrams-using-python", // 2026-10-08
        AGENTIC_AI_RELIABILITY_BOOK_BUILD_A_TESTING_HARNESS, // 2026-10-17
        "build-a-hybrid-search-engine-in-postgresql-bm25-vector-retrieval", // 2026-10-21
        "how-to-build-a-command-line-weather-app-with-python", // 2026-10-29
        "how-to-detect-financial-fraud-patterns-with-knowledge-graphs-a-production-guide", // 2026-10-30
        "learn-data-structures-and-algorithms-in-python-with-visualizations", // 2026-11-19
        "how-to-scrape-websites-in-python-with-olostep", // 2026-11-20
        "how-to-standardize-mlops-reporting-and-evaluation-using-an-open-source-python-package", // 2026-11-2
        "how-to-build-a-secure-password-generator-with-python", // 2206-12-01
        "how-to-use-sqlalchemy-orm-to-work-with-databases-in-python", // 2026-12-03
        "ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent", // 2026-12-04
        "how-to-manage-context-for-long-running-ai-agents", // 2026-12-09
        "how-to-build-an-ai-agent-with-encryption-and-cryptographic-authorization", // 2026-12-15
        // END: 2026py
        // END: py
      ]], [
      "uv", [
        "how-to-manage-python-packages-with-uv", // 2025-11-03
        // END: 2025uv
        // END: uv
      ]], [
      "py-django", [
        "how-to-create-an-analytics-dashboard-in-django-app", // 2020-02-12
        "how-to-secure-your-django-app", // 2024-05-23
        "how-to-integrate-tailwind-with-django", // 2024-11-05
        "how-django-mvt-architecture-works", // 2024-12-11
        // END: 2024py-django
        "how-to-extend-the-django-user-model", // 2025-04-10
        "how-to-use-django-signals-in-your-projects", // 2025-04-14
        "how-to-build-a-graphql-api-in-django", // 2025-04-16
        "how-to-build-a-rest-api-in-django", // 2025-04-16
        "how-to-create-a-json-web-token-in-the-django-rest-framework", // 2205-04-17
        "how-to-send-emails-with-django", // 2025-04-17
        "how-to-use-celery-in-django", // 2025-04-19
        "how-to-dockerize-your-django-project", // 2025-04-19
        "how-to-export-your-database-in-django", // 2025-04-22
        "how-to-use-postgresql-in-django", // 2025-04-22
        "how-to-use-a-foreign-key-in-django", // 2025-04-22
        "how-to-change-the-password-of-a-superuser-in-django", // 2025-04-23
        "what-is-q-in-django-and-why-its-super-useful", // 2025-04-24
        "how-to-change-your-django-secret-key-without-breaking-your-app", // 2025-04-25
        "how-to-create-models-in-your-django-project", // 2025-04-26
        "how-to-enable-cors-in-django", // 2025-04-29
        "how-to-register-models-in-django-admin", // 2025-04-29
        "how-to-get-user-model-in-django", // 2025-05-01
        "django-crash-course-for-beginners", // 2025-05-02
        "how-to-activate-your-django-virtual-environment", // 2025-07-17
        "how-to-revert-a-migration-in-django", // 2025-07-17
        "how-to-use-the-django-rest-framework", // 2025-11-22
        // END: 2025py-django
        "how-to-optimize-django-rest-apis-for-performance", // 2026-02-18
        "what-happened-when-i-replaced-copilot-with-claude-code-for-2-weeks", // 2026-03-28
        BUILD_AND_DEPLOY_A_FITNESS_TRACKER_USING_PYTHON_DJANGO_AND_PYTHONANYWHERE, // 2026-04-04
        "how-to-build-a-scoped-note-taking-api-with-django-rest-framework-and-simplejwt", // 2026-05-06
        "how-to-build-referral-aware-split-payment-flows-in-django", // 2026-08-25
        "how-to-prevent-race-conditions-in-django", // 2026-09-12
        "python-algorithmic-trading-with-snaptrade-massive-alpaca", // 2026-09-29
        // END: 2026py-django
        // END: py-django
      ]], [
      "py-flask", [
        "how-to-implement-instant-search-with-flask-and-htmx", // 2024-07-22
        // END: 2024py-flask
        "create-a-basic-cicd-pipeline-with-webhooks-on-linux", // 2025-01-29
        "build-slim-fast-docker-images-with-multi-stage-builds", // 2025-05-15
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "how-to-build-an-ai-study-planner-agent-using-gemini-in-python", // 2025-09-06
        "how-to-persist-state-in-time-series-models-with-docker-and-redis", // 2025-10-09
        "build-a-website-screenshot-generator-with-python-and-flask", // 2025-10-30
        // END: 2025py-flask
        "learn-python-and-build-autonomous-agents", // 2026-02-27
        "docker-container-doctor-how-i-built-an-ai-agent-that-monitors-and-fixes-my-containers", // 2026-03-24
        "how-to-build-kubernetes-operators-a-handbook-for-devs", // 2026-07-29
        // END: 2026py-flask
        // END: py-flask
      ]], [
      "py-uvicorn", [
        "learn-how-to-deploy-secure-and-automate-full-stack-web-apps", // 2026-09-17
        // END: 2026py-uvicorn
        // END: py-uvicorn
      ]], [
      "py-numpy", [
        "what-is-a-markov-chain", // 2024-07-08
        "how-to-build-a-quantum-ai-model", // 2024-07-24
        "what-is-a-kalman-filter-with-python-code-examples", // 2024-08-07
        "how-to-build-an-ai-model-for-predicting-data-with-python", // 2024-08-08
        // END: 2024py-numpy
        "how-to-create-a-python-siem-system-using-ai-and-llms", // 2025-03-08
        "learn-software-design-basics", // 2025-03-08
        "make-it-operations-more-efficient-with-aiops", // 2025-05-10
        "automate-compliance-and-fraud-detection-in-finance-with-mlops", // 2025-05-13
        "the-architecture-of-mathematics-and-how-developers-can-use-it-in-code", // 2025-05-24
        "learn-python-for-data-science-full-course", // 2025-05-30
        "implement-vgg-from-scratch-with-pytorch-deep-learning-theory", // 2025-07-22
        "learn-time-series-forecasting-in-python", // 2025-08-08
        "create-a-real-time-gesture-to-text-translator", // 2025-08-18
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "build-ai-accessibility-tools-with-python", // 2025-09-01
        "using-transformers-for-real-time-gesture-recognition", // 2025-10-06
        HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE, // 2025-10-16
        "become-an-ai-researcher", // 2025-12-05
        // END: 2025py-numpy
        THE_MATH_BEHIND_ARTIFICIAL_INTELLIGENCE_BOOK, // 2026-01-07
        "learn-python-and-build-autonomous-agents", // 2026-02-27
        "financial-storytelling-using-data-visualization", // 2026-03-12
        "build-rag-app-faiss-fastapi", // 2026-03-17
        "how-to-build-a-market-pulse-app-in-python-real-time-multi-asset", // 2026-04-06
        "build-a-positioning-based-crude-oil-strategy-in-python", // 2026-04-11
        THE_AI_GOVERNANCE_HANDBOOK_BUILD_RESPONSIBLE_AI_SYSTEMS, // 2026-04-14
        "why-ab-testing-breaks-in-ai-rollouts-and-how-to-fix-it", // 2026-04-23
        "product-experimentation-with-propensity-scores-causal-inference-for-llm-based-features-in-python", // 2026-05-01
        "data-science-insights-why-the-mean-lies-when-handling-messy-retail-data", // 2026-05-06
        HOW_TO_BUILD_A_MARKET_RESEARCH_COPILOT_WITH_MCP_AND_PYTHON_HANDBOOK, // 2026-05-07
        "how-to-build-a-live-options-database-in-python-a-complete-guide", // 2026-05-08
        "gen-ai-product-experimentation-with-regression-discontinuity-design", // 2026-05-08
        "product-experimentation-with-synthetic-control-causal-inference-for-global-llm-rollouts-in-python", // 2026-05-12
        "how-to-clean-time-series-data-in-python", // 2026-05-18
        "cluster-randomization-for-llm-based-tools-in-python", // 2026-05-23
        "why-your-deep-learning-model-isn-t-learning-data-problems-in-medical-imaging", // 2026-05-30
        "beyond-nvidia-where-the-ai-infra-trade-actually-shows-up", // 2026-05-30
        "how-to-preprocess-medical-images-for-machine-learning", // 2026-06-05
        "geopolitical-risk-isn-t-one-thing-i-built-a-python-framework-to-prove-it", // 2026-06-13
        "how-to-analyze-analyst-estimate-ranges-with-python", // 2026-06-19
        "how-to-find-stock-specific-moves-in-the-s-p-500-with-python", // 2026-06-25
        "build-an-ai-agent-that-runs-its-own-llm-experiments-with-autoresearch", // 2026-06-29
        "switchback-experiments-for-ai-platform-features-in-python", // 2026-07-01
        "stop-early-without-p-hacking-using-msprt-and-sequential-testing-in-python", // 2026-07-03
        "uplift-modeling-for-personalized-ai-rollouts-in-python", // 2026-07-10
        "how-to-analyze-insider-transactions-with-python-a-ceo-buying-case-study", // 2026-07-15
        "regression-models-for-causal-inference-on-ai-features", // 2026-07-16
        "what-is-hyde-how-to-improve-rag-with-hypothetical-documents", // 2026-07-23
        "counterfactual-meta-learners-for-llm-prompt-decisions", // 2026-07-24
        THE_ETL_PIPELINE_HANDBOOK_HOW_TO_BUILD_A_PRODUCTION_GRADE_PIPELINE_IN_PYTHON, // 2026-07-28
        "instrumental-variables-for-llm-routing-in-python", // 2026-07-29
        "doubly-robust-estimation-for-llm-product-experiments", // 2026-08-11
        "causal-inference-at-scale-with-case-studies", // 2026-08-12
        "python-for-mechanical-engineering", // 2026-08-13
        BUILD_A_MULTI_AGENT_TRADING_RESEARCH_SYSTEM_WITH_LANGCHAIN_DEEP_AGENTS_HANDBOOK, // 2026-08-15
        NEURAL_NETWORKS_EXPLAINED_SIMPLY_IN_PYTHON, // 2026-08-22
        "build-a-self-evaluating-ai-system-automated-testing-and-evaluation-pipelines-for-llm-apps", // 2026-09-12
        "how-to-turn-a-recist-line-into-a-3d-tumor-segmentation-mask", // 2026-09-19
        PYTHON_IN_MARKETING_A_PRACTICAL_BOOK, // 2026-10-30
        "build-and-train-a-glm-53-flash-model-from-scratch-with-python", // 2026-11-15
        // END: 2026py-numpy
        // END: py-numpy
      ]], [
      "py-fastapi", [
        "use-the-farm-stack-to-develop-full-stack-apps", // 2024-09-18
        "create-a-full-stack-spotify-clone-with-flutter", // 2024-11-15
        // END: 2024py-fastapi 
        "deploy-fastapi-postgresql-app-on-render", // 2025-05-23
        "learn-mcp-essentials-and-how-to-create-secure-agent-interfaces-with-fastmcp", // 2025-10-15
        "how-to-implement-dependency-injection-in-fastapi", // 2025-11-14
        // END: 2025py-fastapi 
        "build-ai-agent-with-langchain-fastapi-and-sevalla", // 2026-01-09
        "build-and-deploy-blog-to-audio-openai", // 2026-01-14
        "how-to-chat-with-your-pdf-using-retrieval-augmented-generation", // 2026-01-27
        "how-to-build-and-deploy-a-loganalyzer-agent-using-langchain", // 2026-02-05
        "learn-python-and-build-autonomous-agents", // 2026-02-27
        "how-to-use-websockets-from-python-to-fastapi", // 2026-03-12
        "containerize-mlops-pipeline-from-training-to-serving", // 2026-03-13
        "build-end-to-end-llm-observability-in-fastapi-with-opentelemetry", // 2026-03-14
        "build-rag-app-faiss-fastapi", // 2026-03-17
        BUILD_END_TO_END_ML_PLATFORM_LOCALLY_FROM_EXPERIMENT_TRACKING_TO_CICD, // 2026-03-18
        "token-bucket-rate-limiting-fastapi", // 2026-03-28
        "how-to-build-a-fashion-app-to-organize-your-wardrobe", // 2026-04-15
        "how-to-use-bash-python-for-real-devops-automation-handbook-with-production-use-cases", // 2026-05-28
        "how-to-serve-a-multi-user-ai-agent-with-fastapi-and-streamlit", // 2026-07-21
        AI_EVALUATION_ENGINEERING_BUILD_A_PRODUCTION_GRADE_LLM_EVALUATION_PLATFORM_HANDBOOK, // 2026-08-11
        "how-to-convert-prometheus-histogramsotlp-with-the-opentelemetry-collector", // 2026-08-22
        // END: 2026py-fastapi
        // END: py-fastapi 
      ]], [
      "py-tensorflow", [
        "what-are-monte-carlo-methods", // 2024-07-17
        // END: 2024py-tensorflow
        "using-transformers-for-real-time-gesture-recognition", // 2025-10-06
        HOW_TO_USE_NLP_TECHNIQUES_AND_TOOLS_IN_YOUR_PROJECTS_FULL_HANDBOOK, // 2025-11-22
        "how-to-set-up-cuda-and-wsl2-for-windows-11-including-pytorch-and-tensorflow-gpu", // 2025-12-04
        // END: 2025py-tensorflow
        // END: 2026py-tensorflow
        // END: py-tensorflow
      ]], [
      "py-torch", [
        "build-a-stable-diffusion-vae-from-scratch-using-pytorch", // 2024-12-04
        // END: 2024py-torch
        "learn-pytorch-in-five-projects", // 2025-03-07
        "implement-vgg-from-scratch-with-pytorch-deep-learning-theory", // 2025-07-22
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "build-ai-accessibility-tools-with-python", // 2025-09-01
        "how-transformer-models-work-for-language-processing", // 2025-09-13
        "code-an-llm-from-scratch-theory-to-rlhf", // 2025-09-23
        "how-llms-work-under-the-hood", // 2025-10-02
        "how-to-set-up-cuda-and-wsl2-for-windows-11-including-pytorch-and-tensorflow-gpu", // 2025-12-04
        "become-an-ai-researcher", // 2025-12-05
        "building-nmt-from-scratch-pytorch-replications-of-7-landmark-papers", // 2025-12-11
        // END: 2025py-torch
        THE_MATH_BEHIND_ARTIFICIAL_INTELLIGENCE_BOOK, // 2026-01-07
        HOW_TO_BUILD_YOUR_OWN_LANGUAGE_SPECIFIC_LLM_HANDBOOK, // 2026-04-25
        "scaling-your-ai-models-with-micro-ddp", // 2026-06-26
        "build-an-ai-agent-that-runs-its-own-llm-experiments-with-autoresearch", // 2026-06-29
        "how-to-train-a-tumor-segmentation-model-on-ultrasound-data-with-monai", // 2026-07-23
        "how-to-customize-an-llm-for-ai-agents-using-sft-and-qlora", // 2026-08-07
        "how-to-turn-a-recist-line-into-a-3d-tumor-segmentation-mask", // 2026-09-19
        "what-is-model-distillation-a-guide-for-developers", // 2026-10-22
        "build-and-train-a-glm-53-flash-model-from-scratch-with-python", // 2026-11-15
        // END: 2026py-torch
        // END: py-torch
      ]], [
      "py-pandas", [
        EMPIRE_STATE_BUILDING_RUN_UP_ANALYSIS_WITH_PYTHON, // 2024-05-09
        // END: 2024py-pandas
        "how-to-create-a-python-siem-system-using-ai-and-llms", // 2025-03-08
        "learn-software-design-basics", // 2025-03-08
        "extract-youtube-analytics-data-and-analyze-in-python", // 2025-03-27
        "automate-compliance-and-fraud-detection-in-finance-with-mlops", // 2025-05-13
        "learn-python-for-data-science-full-course", // 2025-05-30
        "learn-mlops-by-creating-a-youtube-sentiment-analyzer", // 2205-06-15
        "transform-json-data-schema", // 2025-07-10
        "learn-time-series-forecasting-in-python", // 2025-08-08
        "create-a-real-time-gesture-to-text-translator", // 2025-08-18
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "build-smart-expense-tracker-with-python-and-llms", // 2025-09-09
        "how-to-forecast-time-series-data-with-python-darts", // 2025-10-07
        HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE, // 2025-10-16
        "choose-the-right-llm-for-your-projects-benchmarking-guide", // 2025-11-08
        // END: 2025py-pandas
        "how-to-build-agentic-ai-workflows", // 2026-01-07
        "how-to-work-with-the-orc-file-format-in-python-a-guide-with-examples", // 2026-01-14
        "how-to-use-alphaearth-for-similarity-search-in-google-earth-engine", // 2026-02-18
        "learn-python-and-build-autonomous-agents", // 2026-02-27
        "financial-storytelling-using-data-visualization", // 2026-03-12
        "build-a-positioning-based-crude-oil-strategy-in-python", // 2026-04-11
        "efficient-data-processing-in-python-batch-vs-streaming-pipelines", // 2026-04-13
        THE_AI_GOVERNANCE_HANDBOOK_BUILD_RESPONSIBLE_AI_SYSTEMS, // 2026-04-14
        "why-ab-testing-breaks-in-ai-rollouts-and-how-to-fix-it", // 2026-04-23
        "product-experimentation-with-propensity-scores-causal-inference-for-llm-based-features-in-python", // 2026-05-01
        "data-science-insights-why-the-mean-lies-when-handling-messy-retail-data", // 2026-05-06
        HOW_TO_BUILD_A_MARKET_RESEARCH_COPILOT_WITH_MCP_AND_PYTHON_HANDBOOK, // 2026-05-07
        "how-to-build-a-live-options-database-in-python-a-complete-guide", // 2026-05-08
        "gen-ai-product-experimentation-with-regression-discontinuity-design", // 2026-05-08
        "product-experimentation-with-synthetic-control-causal-inference-for-global-llm-rollouts-in-python", // 2026-05-12
        "how-to-clean-time-series-data-in-python", // 2026-05-18
        "cluster-randomization-for-llm-based-tools-in-python", // 2026-05-23
        "beyond-nvidia-where-the-ai-infra-trade-actually-shows-up", // 2026-05-30
        "how-to-choose-the-best-stock-market-api-for-fintech-projects-and-ai-agents", // 2026-06-07
        "geopolitical-risk-isn-t-one-thing-i-built-a-python-framework-to-prove-it", // 2026-06-13
        "how-to-analyze-analyst-estimate-ranges-with-python", // 2026-06-19
        "how-to-find-stock-specific-moves-in-the-s-p-500-with-python", // 2026-06-25
        "build-an-ai-agent-that-runs-its-own-llm-experiments-with-autoresearch", // 2026-06-29
        "switchback-experiments-for-ai-platform-features-in-python", // 2026-07-01
        "stop-early-without-p-hacking-using-msprt-and-sequential-testing-in-python", // 2026-07-03
        "uplift-modeling-for-personalized-ai-rollouts-in-python", // 2026-07-10
        "how-to-analyze-insider-transactions-with-python-a-ceo-buying-case-study", // 2026-07-15
        "regression-models-for-causal-inference-on-ai-features", // 2026-07-16
        "counterfactual-meta-learners-for-llm-prompt-decisions", // 2026-07-24
        THE_ETL_PIPELINE_HANDBOOK_HOW_TO_BUILD_A_PRODUCTION_GRADE_PIPELINE_IN_PYTHON, // 2026-07-28
        "instrumental-variables-for-llm-routing-in-python", // 2026-07-29
        "doubly-robust-estimation-for-llm-product-experiments", // 2026-08-11
        "causal-inference-at-scale-with-case-studies", // 2026-08-12
        "python-for-mechanical-engineering", // 2026-08-13
        BUILD_A_MULTI_AGENT_TRADING_RESEARCH_SYSTEM_WITH_LANGCHAIN_DEEP_AGENTS_HANDBOOK, // 2026-08-15
        HOW_TO_USE_GRADIO_WITH_PYTHON_BEGINNER_TO_ADVANCED_BOOK, // 2026-09-10
        "build-a-self-evaluating-ai-system-automated-testing-and-evaluation-pipelines-for-llm-apps", // 2026-09-12
        "how-to-build-a-simple-data-analyzer-in-python-with-pandas", // 2026-10-27
        PYTHON_IN_MARKETING_A_PRACTICAL_BOOK, // 2026-10-30
        "how-to-generate-synthetic-healthcare-data-using-synthea-a-hands-on-tutorial", // 2026-11-20
        // END: 2026py-pandas
        // END: py-pandas
      ]], [
      "py-polars", [
        "how-to-use-the-polars-library-in-python-for-data-analysis", // 2025-12-11
        // END: 2025py-polars
        // END: py-polars
      ]], [
      "py-jupyter", [
        "how-to-run-r-programs-directly-in-jupyter-notebook-locally", // 2024-10-03
        // END: 2024py-jupyter
        // END: 2025py-jupyter
        "how-to-benchmark-embedding-models-on-your-own-data", // 2026-01-16
        "how-to-run-rust-on-jupyter-notebooks", // 2026-02-21
        "learn-mlops-with-mlflow-and-databricks", // 2026-03-05
        HOW_TO_BUILD_A_MARKET_RESEARCH_COPILOT_WITH_MCP_AND_PYTHON_HANDBOOK, // 2026-05-07
        "hands-on-evolution-of-deep-learning-geoffrey-hinton-s-ai-legacy", // 2026-09-18
        // END: 2026py-jupyter
        // END: py-jupyter
      ]], [
      "py-matplotlib", [
        "how-to-validate-user-input-with-automated-trie-visualization", // 2023-04-06
        // END: 2023py-matplotlib
        "how-to-build-a-quantum-ai-model", // 2024-07-24
        // END: 2024py-matplotlib
        "extract-youtube-analytics-data-and-analyze-in-python", // 2025-03-27
        "implement-vgg-from-scratch-with-pytorch-deep-learning-theory", // 2025-07-22
        "build-smart-expense-tracker-with-python-and-llms", // 2025-09-09
        "how-llms-work-under-the-hood", // 2025-10-02
        "using-transformers-for-real-time-gesture-recognition", // 2025-10-06
        "how-to-forecast-time-series-data-with-python-darts", // 2025-10-07
        // END: 2025py-matplotlib
        "how-to-use-alphaearth-for-similarity-search-in-google-earth-engine", // 2026-02-18
        "financial-storytelling-using-data-visualization", // 2026-03-12
        "build-a-positioning-based-crude-oil-strategy-in-python", // 2026-04-11
        "why-ab-testing-breaks-in-ai-rollouts-and-how-to-fix-it", // 2026-04-23
        "beyond-nvidia-where-the-ai-infra-trade-actually-shows-up", // 2026-05-30
        "how-to-analyze-analyst-estimate-ranges-with-python", // 2026-06-19
        "how-to-find-stock-specific-moves-in-the-s-p-500-with-python", // 2026-06-25
        "build-an-ai-agent-that-runs-its-own-llm-experiments-with-autoresearch", // 2026-06-29
        "how-to-write-your-first-quantum-circuit-in-python-a-beginner-s-step-by-step-guide", // 2026-06-30
        "switchback-experiments-for-ai-platform-features-in-python", // 2026-07-01
        "stop-early-without-p-hacking-using-msprt-and-sequential-testing-in-python", // 2026-07-03
        "how-to-build-a-simple-data-analyzer-in-python-with-pandas", // 2026-10-27
        "build-and-train-a-glm-53-flash-model-from-scratch-with-python", // 2026-11-15
        // END: 2026py-matplotlib
        // END: py-matplotlib
      ]], [
      "py-opencv", [
        // END: 2024py-opencv
        "create-a-real-time-gesture-to-text-translator", // 2025-08-18
        "use-arduinos-for-computer-vision", // 2205-08-27
        // END: 2025py-opencv
        // END: py-opencv
      ]], [
      "py-gradio", [
        "how-to-build-your-ai-demos-with-gradio", // 2025-08-28
        // END: 2025py-gradio
        HOW_TO_USE_GRADIO_WITH_PYTHON_BEGINNER_TO_ADVANCED_BOOK, // 2026-09-10
        // END: 2026py-gradio
        // END: py-gradio
      ]], [
      "py-streamlit", [
        "build-smart-expense-tracker-with-python-and-llms", // 2025-09-09
        // END: 2025py-streamlit
        "python-resume-screening-system", // 2026-02-06
        "how-to-take-machine-learning-beyond-python-notebooks-with-these-helpful-tools", // 2026-02-17
        "build-an-llm-market-copilot-with-langchain", // 2026-02-25
        "how-to-build-a-market-pulse-app-in-python-real-time-multi-asset", // 2026-04-06
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        "how-to-serve-a-multi-user-ai-agent-with-fastapi-and-streamlit", // 2026-07-21
        // END: 2026py-streamlit
        // END: py-streamlit
      ]], [
      "py-spark", [
        // END: 2021py-spark
        // END: 2022py-spark
        // END: 2023py-spark
        // END: 2024py-spark
        // END: 2025py-spark
        HOW_TO_OPTIMIZE_PYSPARK_JOBS_HANDBOOK, // 2026-02-06
        "how-to-standardize-healthcare-data-using-omop-cdm-and-pyspark", // 2026-12-02
        // END: 2026py-spark
        // END: py-spark
      ]], [
      "py-airflow", [
        "how-to-build-an-open-source-data-lake-for-batch-ingestion", // 2026-04-16
        // END: 2026airflow
        // END: airflow
      ]], [
      "py-pydantic", [
        "how-to-keep-llm-outputs-predictable-using-pydantic-validation", // 2025-11-14
        // END: 2025py-pydantic
        "build-ai-applications-that-switch-models-automatically", // 2026-07-29
        "building-agents-with-pydantic-ai", // 2026-08-14
        "schema-drift-vs-semantic-drift-in-data-pipelines", // 2026-11-13
        // END: 2026py-pydantic
        // END: py-pydantic
      ]], [
      "py-vllm", [
        "how-to-scale-llm-inference-for-ai-agents-using-vllm", // 2026-08-18
        // END: 2026py-vllm
        // END: py-vllm
      ]], [
      "py-openwebui", [
        // END: 2025py-openwebui
        "run-an-llm-locally-to-interact-with-your-documents", // 2026-01-10
        // END: 2026py-openwebui
        // END: py-openwebui
      ]], [
      "py-prefect", [
        // END: 2025py-prefect
        "how-to-take-machine-learning-beyond-python-notebooks-with-these-helpful-tools", // 2026-02-17
        // END: 2026py-prefect
        // END: py-prefect
      ]], [
      "py-dagster", [
        // END: 2025py-dagster
        "how-to-take-machine-learning-beyond-python-notebooks-with-these-helpful-tools", // 2026-02-17
        // END: 2026py-dagster
        // END: py-dagster
      ]], [
      "py-bentoml", [
        // END: 2025py-bentoml
        "how-to-take-machine-learning-beyond-python-notebooks-with-these-helpful-tools", // 2026-02-17
        // END: 2026py-bentoml
        // END: py-bentoml
      ]], [
      "py-pinecone", [
        // END: 2025py-pinecone
        "how-to-take-machine-learning-beyond-python-notebooks-with-these-helpful-tools", // 2026-02-17
        // END: 2026py-pinecone
        // END: py-pinecone
      ]], [
      "py-qiskit", [
        // END: 2025py-qiskit
        "how-to-write-your-first-quantum-circuit-in-python-a-beginner-s-step-by-step-guide", // 2026-06-30
        "why-your-quantum-circuit-works-in-a-simulator-but-fails-on-real-hardware-full-handbook", // 2026-08-04
        "why-2d-trapped-ion-quantum-computers-could-be-easier-to-scale-than-1d-architectures", // 2026-08-07
        "how-quantum-connectivity-shapes-what-your-quantum-computer-can-actually-compute", // 2026-09-03
        // END: 2026py-qiskit
        // END: py-qiskit
      ]], [
      "dart", [
        // END: 2023dart
        "how-to-develop-a-flutter-app-from-scratch", // 2024-04-26
        "how-is-flutter-platform-agnostic", // 2024-05-07
        "how-to-make-your-flutter-package-privacy-manifest-compatible", // 2024-05-20
        "add-auth-to-flutter-apps-with-supabase-auth-ui", // 2024-06-03
        "build-a-youtube-clone-with-flutter-firebase-and-riverpod", // 2024-06-04
        "migrate-from-play-core-library", // 2024-06-26
        "migrate-a-flutter-application-from-getit-to-bloc", // 2024-07-19
        "how-to-use-enhanced-enums-in-dart", // 2024-07-22
        "flutter-streams-and-services", // 2024-09-25
        "create-a-full-stack-spotify-clone-with-flutter", // 2024-11-15
        "how-to-support-multiple-languages-in-flutter", // 2024-11-15
        // END: 2024dart
        BUILD_A_MULTILINGUAL_SOCIAL_RECIPE_APP_WITH_FLUTTER_AND_STRAPI,// 2025-04-09
        "how-to-secure-mobile-apis-in-flutter", // 2025-05-07
        BUILD_AN_AI_POWERED_COOKING_ASSISTANT_WITH_FLUTTER_AND_GEMINI, // 2025-05-28
        "how-to-build-a-medical-chatbot-with-flutter-and-gemini", // 2025-06-14
        "routing-and-multi-screen-development-in-flutter-for-beginners", // 2025-06-27
        "how-to-use-local-notifications-in-flutter", // 2025-06-27
        HOW_TO_INTEGRATE_FIREBASE_INTO_YOUR_FLUTTER_APPLICATIONS_A_HANDBOOK_FOR_DEVELOPERS, // 2025-07-25
        "how-to-push-silent-updates-in-flutter-using-shorebird", // 2025-08-02
        "how-to-replicate-figma-designs-in-flutter", // 2025-08-08
        "how-to-build-an-always-listening-network-connectivity-checker-in-flutter-using-bloc", // 2025-08-18
        "how-to-deploy-a-flutter-web-app-to-firebase-hosting-with-github-actions", // 2025-08-21
        "how-to-set-up-firebase-crashlytics-in-a-flutter-app-ios-and-android", // 2025-08-21
        "how-to-automate-flutter-testing-and-builds-with-github-actions-for-android-and-ios", // 2025-08-22
        "how-to-handle-permissions-in-flutter-for-beginners", // 2025-08-28
        "how-to-save-and-share-flutter-widgets-as-images-a-complete-production-ready-guide", // 2025-09-03
        "how-to-get-started-with-gorouter-in-flutter", // 2025-09-04
        "how-to-build-an-upload-service-in-flutter-web-with-firebase", // 2025-09-06
        "how-to-get-started-with-navigation-in-flutter-using-autoroute", // 2025-09-08
        "how-to-store-data-locally-using-hive-in-flutter", // 2025-09-09
        "how-to-use-objectbox-in-flutter", // 2025-09-17
        "store-data-locally-with-isar-in-flutter", // 2025-09-19
        "learn-flutter-hooks-with-code-examples", // 2025-09-26
        "implement-the-solid-principles-in-flutter-and-dart", // 2025-10-01
        "how-to-use-animations-in-flutter", // 2025-10-04
        "how-to-use-freezed-in-flutter", // 2025-10-06
        HOW_TO_BUILD_SCALABLE_AND_PERFORMANT_FLUTTER_APPLICATIONS_A_HANDBOOK_FOR_DEVS, // 2025-10-23
        "how-to-use-the-model-context-protocol-mcp-with-flutter-and-dart", // 2025-10-25
        "how-to-build-responsive-uis-in-flutter", // 2025-10-29
        "how-to-manage-assets-in-flutter-using-fluttergen", // 2025-10-29
        "how-to-use-streams-in-flutter", // 2025-10-30
        THEMING_AND_CUSTOMIZATION_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS, // 2025-11-27
        "how-to-use-genui-in-flutter-to-build-dynamic-ai-driven-interfaces", // 2025-12-24
        // END: 2025dart
        "build-an-ai-powered-flutter-app-with-google-antigravity", // 2026-01-08
        "decoupling-material-and-cupertino-in-flutter", // 2026-01-17
        "how-to-use-the-singleton-design-pattern-in-flutter-lazy-eager-and-factory-variations", // 2026-01-24
        "how-the-factory-and-abstract-factory-design-patterns-work-in-flutter", // 2026-01-28
        "how-to-add-multi-language-support-in-flutter-manual-and-ai-automated-translations-for-flutter-apps", // 2026-01-31
        "how-to-use-monorepos-in-flutter", // 2026-02-05
        "learn-how-ai-agents-are-changing-development-by-building-a-flutter-app", // 2026-03-12
        HOW_TO_BUILD_A_PRODUCTION_READY_FLUTTER_CI_CD_PIPELINE_WITH_GITHUB_ACTIONS_QUALITY_GATES_ENVIRONMENTS_AND_STORE_DEPLOYMENT, // 2026-03-19
        "build-a-complete-flutter-ci-cd-pipeline-with-codemagic", // 2026-03-24
        "efficient-state-management-in-flutter-using-indexedstack", // 2026-03-31
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        HOW_TO_USE_GRAPHQL_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS, // 2026-04-06
        HOW_TO_USE_MIXINS_IN_FLUTTER_FULL_HANDBOOK, // 2026-04-14
        LEARN_COMMAND_LINE_INTERFACE_CLI_DEVELOPMENT_WITH_DART_FROM_ZERO_TO_A_FULLY_PUBLISHED_DEVELOPER_TOOL, // 2026-05-09
        HOW_TO_BUILD_PRODUCTION_READY_AI_FEATURES_WITH_FLUTTER_HANDBOOK_FOR_DEVS, // 2026-05-12
        HOW_TO_USE_DART_CLOUD_FUNCTIONS_AND_THE_FIREBASE_ADMIN_SDK, // 2026-05-23
        "advanced-error-handling-in-dart-records-result-types-monads-and-freezed-exceptions", // 2026-05-28
        HOW_TO_BUILD_AND_SHIP_PRODUCTION_REST_APIS_WITH_DART_AND_SHELF, // 2026-06-01
        "how-to-build-production-grade-rest-apis-with-dart-and-serverpod", // 2026-06-03
        "what-production-ready-actually-means-in-flutter", // 2026-06-04
        HOW_TO_BUILD_PRODUCTION_GRADE_REST_APIS_WITH_DART_AND_DART_FROG, // 2026-06-12
        "how-to-use-dartexceptor-a-lighter-way-to-handle-errors-in-dart-3", // 2026-06-18
        "how-to-handle-errors-the-right-way-in-flutter-a-practical-guide-to-sealed-classes-records-and-result-types", // 2026-06-21
        "how-flutter-renders-under-the-hood-buildcontext-and-element-tree-explained", // 2026-06-24
        "how-to-structure-large-flutter-applications-for-scalable-and-maintainable-growth", // 2026-06-24
        HOW_TO_USE_DART_DOT_SHORTHANDS_HANDBOOK, // 2026-06-26
        "advanced-dart-learn-async-programming-with-streams-isolates-event-loop", // 2026-06-2
        "how-to-use-claude-code-to-build-flutter-apps-faster-best-practices", // 2026-06-29
        "how-to-fix-app-jank-profiling-flutter-apps-with-devtools", // 2026-07-09
        "the-observer-design-pattern-handbook-event-driven-architecture-domain-driven-design-in-dart", // 2026-07-17
        REMOTE_PROCEDURE_CALLS_PROTOCOL_BUFFERS_AND_MODERN_DISTRIBUTED_SYSTEMS_COMMUNICATION, // 2026-07-23
        "bluetooth-low-energy-in-flutter-a-handbook-for-devs", // 2026-08-06
        "the-visitor-design-pattern-and-its-clean-operations-across-complex-object-structures", // 2026-08-07
        HOW_TO_TEST_AI_FEATURES_IN_FLUTTER_FULL_HANDBOOK, // 2026-08-08
        "flutter-frontend-systems-design-how-to-think-like-a-senior-engineer-in-the-ai-age", // 2026-08-10
        "how-to-automate-flutter-releases-with-fastlane-and-github-actions", // 2026-08-12
        "how-to-work-with-material-and-cupertino-decoupling-in-flutter-full-handbook", // 2026-08-19
        "chain-of-responsibility-design-pattern-decoupling-complex-business-rules", // 2026-08-22
        THE_SANITIZERS_HANDBOOK, // 2026-08-22
        "mobile-background-execution-ios-background-modes-android-workmanager-and-background-services-in-dart", // 2026-08-25
        "how-to-test-flutter-apps-unit-widget-golden-and-integration-tests-explained", // 2026-08-28
        "bloom-filters-explained", // 2026-09-01
        "feature-modularization-in-flutter-combine-clean-architecture-and-domain-driven-design", // 2026-09-02
        "the-builder-design-pattern-a-better-approach-to-complex-object-construction", // 2026-09-03
        "the-composite-design-pattern-work-with-individual-objects-and-groups-through-the-same-interface", // 2026-09-10
        "how-to-implement-lego-architecture-in-flutter-handbook", // 2026-09-12
        "build-a-dart-package-analytics-tool-with-the-pub-dev-api", // 2026-09-24
        "engineering-anatomy-of-api-vulnerabilities-owasp-api-security-top-10", // 2026-10-05
        "api-authentication-authorization-mechanisms-trade-offs-and-failure-modes", // 2026-10-05
        "how-to-build-an-agentic-home-network-security-system", // 2026-12-09
        "material-and-cupertino-decoupling-in-flutter-migrate-without-breaking-dependencies", // 2026-12-09
        // END: 2026dart
        // END: dart
      ]], [
      "rust", [
        "procedural-macros-in-rust", // 2024-04-24
        "rust-tutorial-build-a-json-parse", // 2024-05-29
        BUILD_AND_DEPLOY_SMART_CONTRACT_RUST_GEAR_PROTOCOL, // 2024-06-04
        "how-asynchronous-programming-works-in-rust", // 2024-08-16
        "how-to-blend-images-in-rust-using-pixel-math", // 2024-08-27
        "what-are-lifetimes-in-rust-explained-with-code-examples", // 2024-09-06
        "smart-pointers-in-rust-with-code-examples", // 2024-10-30
        // END: 2024rust
        "how-to-build-a-voice-ai-agent-using-open-source-tools", // 2025-10-22
        // END: 2025rust
        HOW_TO_BUILD_A_LOCAL_FIRST_CLI_FINANCIAL_TRACKER_WITH_RUST, // 2026-01-10
        "how-to-run-rust-on-jupyter-notebooks", // 2026-02-21
        // END: 2026rust
        // END: rust
      ]], [
      "lua", [
        // END: 2023lua
        "build-rate-limiting-system-using-redis-and-lua", // 2024-11-20
        // END: 2024lua
        // END: 2025lua
        // END: lua
      ]], [
      "go", [
        GO_BEGINNERS_HANDBOOK, // 2022-10-19
        // END: 2022go
        // END: 2023go
        "how-to-handle-concurrency-in-go", // 2024-05-10
        "learn-the-basics-of-go-by-building-a-full-stack-web-app-with-react-and-go", // 2024-05-30
        "learn-how-to-build-a-decentralized-file-storage-system-with-go", // 2024-06-05
        "real-time-chat-with-go-fiber-htmx", // 2024-06-06
        "how-to-create-database-migrations-in-go", // 2024-06-26
        "go-for-absolute-beginners", // 2024-07-01
        "encoding-and-decoding-data-in-golang", // 2024-08-05
        "graceful-shutdowns-k8s-go", // 2024-08-14
        "integration-tests-using-testcontainers", // 2024-08-14
        "variables-and-constants-in-go", // 2024-08-19
        "how-to-implement-server-sent-events-in-go", // 2024-08-28
        "how-the-comma-ok-idiom-and-package-system-work-in-go", // 2024-09-09
        "golang-statically-and-dynamically-linked-go-binaries", // 2024-09-10
        "how-to-write-benchmark-tests-for-your-golang-functions", // 2024-09-23
        "how-to-work-with-sql-databases-in-go", // 2024-09-24
        "how-to-run-database-migrations-in-kubernetes", // 2024-10-02
        "how-to-fuzz-test-golang-http-services", // 2024-11-05
        "key-golang-concepts-for-beginner-go-devs", // 2024-11-14
        "build-a-flexible-api-with-feature-flags-using-open-source-tools", // 2024-11-20
        // END: 2024go
        "what-is-the-language-server-protocol-easier-code-editing-across-languages", // 2025-01-09
        "how-to-work-with-openapi-in-go", // 2025-02-19
        "what-is-typecasting-in-go", // 2025-04-22
        "how-to-use-mongodb-with-go", // 2025-07-31
        "arrays-slices-and-maps-in-go-a-quick-guide-to-collection-types", // 2025-09-06
        "what-is-new-in-go", // 2025-09-06
        HOW_TO_WORK_WITH_COLLECTIONS_IN_GO_USING_THE_STANDARD_LIBRARY_HELPERS, // 2025-09-13
        HOW_TO_USE_DEPENDENCY_INJECTION_IN_GO, // 2025-09-25
        "common-slice-mistakes-in-go", // 2025-10-01
        "build-a-full-stack-movie-streaming-app-with-go-react-mongodb-openai", // 2025-10-02
        "learn-how-to-use-pointers-in-go-with-example-code", // 2025-10-07
        "how-to-cache-golang-api-responses", // 2025-10-15
        "how-to-use-closures-in-go", // 2025-10-28
        "how-to-get-started-with-pocketbase-build-a-lightweight-backend-in-minutes", // 2025-11-15
        // END: 2025go
        "real-time-systems-for-web-developers-from-theory-to-a-live-go-react-app", // 2026-01-08
        "build-your-own-kubernetes-operators-with-go-and-kubebuilder", // 2026-01-16
        "build-a-production-ready-pipeline-with-docker-cicd-and-hostinger", // 2026-02-12
        "understanding-escape-analysis-in-go", // 2026-02-13
        HOW_TO_BUILD_A_PRODUCTION_GRADE_DISTRIBUTED_CHATROOM_IN_GO_FULL_HANDBOOK, // 2026-02-14
        "how-to-find-the-top-k-items-heap-and-streaming-approaches-in-go", // 2026-03-11
        "how-to-get-started-coding-in-golang", // 2026-03-13
        "how-to-implement-the-outbox-pattern-in-go-and-postgresql", // 2026-03-20
        "build-a-bank-ledger-in-go-with-postgresql-using-the-double-entry-accounting-principle", // 2026-03-26
        "build-and-deploy-multi-architecture-docker-apps-on-google-cloud-using-arm-nodes", // 2026-04-13
        "how-to-create-dynamic-emails-in-go-with-react-email", // 2026-04-21
        "how-to-dockerize-a-go-application-full-step-by-step-walkthrough", // 2026-04-30
        "how-to-build-a-postgresql-backed-job-queue-in-go", // 2026-06-10
        REMOTE_PROCEDURE_CALLS_PROTOCOL_BUFFERS_AND_MODERN_DISTRIBUTED_SYSTEMS_COMMUNICATION, // 2026-07-23
        "how-to-build-kubernetes-operators-a-handbook-for-devs", // 2026-07-29
        "what-to-do-when-your-constants-are-someone-else-s-law", // 2026-10-11
        "how-to-build-a-container-runtime-in-go", // 2026-12-08
        // END: 2026go
        // END: go
      ]], [
      "go-grafana", [
        "how-to-set-up-grafana-on-ec2", // 2024-08-02
        // END: 2024go-grafana
        "kubernetes-cluster-observability-with-prometheus-and-grafana-on-aws", // 2025-01-22
        "how-to-build-a-public-grafana-based-solar-monitoring-dashboard-in-home-assistant", // 2025-04-17
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        "top-application-monitoring-tools-for-developers", // 2025-07-03
        // END: 2025go-grafana
        // END: 2026go-grafana
        // END: go-grafana
      ]], [
      "go-prometheus", [
        "kubernetes-cluster-observability-with-prometheus-and-grafana-on-aws", // 2025-01-22
        "observability-in-cloud-native-applications", // 2025-03-26
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        "top-application-monitoring-tools-for-developers", // 2025-07-03
        // END: 2025go-prometheus
      ]], [
      "cs", [
        "explore-mocking-in-net", // 2024-04-13
        "how-to-use-oop-in-c-sharp", // 2024-05-01
        "build-crud-operations-with-dotnet-core-handbook", // 2024-05-24
        "how-to-use-linq", // 2024-07-16
        "learn-c-sharp-for-unity-in-spanish", // 2024-07-31
        "master-object-oriented-programming-and-design-patterns-in-c", // 2024-09-19
        "learn-aspnet-core-mvc-with-net-9", // 2024-10-02
        "conditional-statements-in-csharp-if-switch-and-more", // 2024-10-22
        "what-are-the-solid-principles-in-csharp", // 2024-10-25
        "set-semantic-versioning-for-net", // 2024-11-08
        "how-to-benchmark-your-code-in-csharp", // 2024-11-19
        CREATE_A_MINIMAL_API_IN_NET_CORE_HANDBOOK, // 2024-12-03
        "classes-in-c-sharp-handbook-with-examples", // 2024-12-20
        // END: 2024cs
        "how-to-use-collections-in-csharp", // 2025-01-24
        "how-to-use-fakelogger-to-make-testing-easier-in-net", // 2025-02-18
        "how-to-build-an-aspnet-core-mvc-web-app", // 2025-02-20
        "create-a-simple-mmo-game-in-unity", // 2025-03-06
        WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
        "choose-the-right-language-js-vs-c-sharp", // 2025-08-07
        GET_STARTED_WITH_ASPNET_CORE_AND_GRPC_HANDBOOK, // 2025-08-13
        "how-to-use-loops-in-c", // 2025-09-17
        "master-authentication-and-authorization-in-aspnet", // 2025-09-19
        "improve-developer-experience-with-net-aspire", // 2025-10-24
        "serverless-and-microservices-with-c-and-azure", // 2025-10-30
        // END: 2025cs
        "how-to-implement-type-safe-unions-in-c-with-oneof", // 2026-01-24
        "how-to-work-with-dapper-in-net", // 2026-03-26
        "cloud-native-development-with-azure-devops-ci-cd-pipelines-in-enterprise-net-applications", // 2026-03-28
        "how-to-build-microservices-based-rest-apis-for-healthcare-portals", // 2026-04-18
        "how-to-query-data-in-dynamodb-using-net", // 2026-05-06
        "migrate-from-asp-net-to-asp-net-core", // 2026-05-20
        "how-to-integrate-ai-agents-in-net-environments-for-faster-development", // 2026-07-13
        "bloom-filters-explained", // 2026-09-01
        "the-builder-design-pattern-a-better-approach-to-complex-object-construction", // 2026-09-03
        THE_DESIGN_PATTERNS_HANDBOOK_LEARN_POPULAR_DESIGN_PATTERNS_WITH_C_CODE_EXAMPLES, // 2026-09-08
        "the-composite-design-pattern-work-with-individual-objects-and-groups-through-the-same-interface", // 2026-09-10
        "engineering-anatomy-of-api-vulnerabilities-owasp-api-security-top-10", // 2026-10-05
        "api-authentication-authorization-mechanisms-trade-offs-and-failure-modes", // 2026-10-05
        "multi-layered-security-in-aspnet-core", /// 2026-12-19
        // END: 2026cs
        // END: cs
      ]], [
      "cs-blazor", [
        // END: 2023cs-blazor
        "use-local-storage-in-blazor-apps", // 2024-07-29
        USING_ENTITY_FRAMEWORK_CORE_WITH_MONGODB, // 2024-07-29
        // END: 2024cs-blazor
        // END: 2025cs-blazor
        // END: cs-blazor
      ]], [
      "cs-unity", [
        "create-a-simple-mmo-game-in-unity", // 2025-03-06
        "create-a-2d-pixel-art-game-in-unity", // 2025-12-19
        // END: cs-unity2025
        "build-a-the-backrooms-game-in-unreal-engine-5", // 2026-01-22
        "build-reusable-modular-unity-packages-to-speed-up-development", // 2026-02-21
        // END: cs-unity2026
        // END: cs-unity
      ]], [
      "c", [
        "complete-c-programming-course-from-dr-chuck", // 2024-05-30
        "how-to-create-linux-device-drivers", // 2024-10-03
        // END: 2024c
        "how-to-debug-and-prevent-buffer-overflows-in-embedded-systems", // 2025-03-18
        WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
        "c-game-development-with-raylib", // 2025-06-05
        LEARN_EMBEDDED_SYSTEMS_FIRMWARE_BASICS_HANDBOOK_FOR_DEVS, // 2025-06-24
        "how-to-use-a-resistive-soil-moisture-sensor", // 2025-07-10
        "embedded-swift-a-modern-approach-to-low-level-programming", // 2025-08-02
        // END: 2025c
        "how-passing-by-object-reference-works-in-python", // 2026-03-26
        "itcm-vs-dtcm-vs-ddr-embedded-memory-types-explained-handbook", // 2026-05-07
        QURT_THE_REAL_TIME_OS_INSIDE_YOUR_PHONE_S_PROCESSOR_FULL_HANDBOOK, // 2026-05-07
        HOW_TO_BUILD_BLUETOOTH_APPLICATIONS_WITH_ZEPHYR_OS_A_HANDBOOK_FOR_DEVS, // 2026-06-02
        "master-low-level-graphics-in-c-build-a-software-renderer-from-scratch", // 2026-08-13
        "building-a-reinforcement-learning-framework-from-scratch-in-pure-c", // 2026-08-19
        "how-a-system-call-actually-works-in-linux", // 2026-09-08
        "how-to-sandbox-a-linux-process-with-landlock-no-root-required", // 2026-09-12
        "how-to-write-a-linux-kernel-module-that-actually-builds", // 2026-09-16
        // END: 2026c
        // END: c
      ]], [
      "cpp", [
        "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
        "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
        // END: 2019cpp
        // END: 2020cpp
        "understanding-sorting-algorithms", // 2021-06-18
        // END: 2021cpp
        "bubble-sort-algorithm-in-java-cpp-python-with-example-code", // 2022-09-30
        // END: 2022cpp
        // END: 2023cpp
        "run-sql-like-queries-on-cplusplus-files", // 2024-05-02
        "learn-cuda-programming", // 2024-09-24
        "understand-how-expressjs-works-by-building-your-own-server-multiplexer-from-scratch", // 2024-10-03
        "how-to-use-switch-case-in-arduino-control-leds", // 2024-10-08
        // END: 2024cpp
        "learn-programming-in-cpp", // 2025-03-27
        WHY_YOUR_CODE_IS_SLOW_COMMON_PERFORMANCE_MISTAKES_BEGINNERS_MAKE, // 2025-03-29
        "c-setup-and-installation-tools-cmake-vcpkg-docker-and-copilot", // 2025-04-09
        "improve-you-c-skills-by-coding-an-audio-plugin", // 2025-05-06
        LEARN_EMBEDDED_SYSTEMS_FIRMWARE_BASICS_HANDBOOK_FOR_DEVS, // 2025-06-24
        "how-to-use-a-resistive-soil-moisture-sensor", // 2025-07-10
        "helpful-built-in-functions-in-cpp", // 2025-07-22
        "how-infinite-loops-work-in-c", // 2025-08-02
        "how-does-bluetooth-le-secure-pairing-work", // 2025-09-14
        "machine-learning-tutorial-how-to-program-without-creating-your-own-algorithms", // 2025-10-10
        "the-secret-life-of-your-cpu-exploring-the-low-power-island-in-android-bluetooth", // 2025-11-14
        // END: 2025cpp
        HOW_TO_USE_SCONS_TO_BUILD_SOFTWARE_PROJECTS_FULL_HANDBOOK, // 2026-05-08
        "a-deep-dive-into-gabeldorsche-the-bluetooth-stack-android-rebuilt-on-purpose", // 2026-07-15
        THE_SANITIZERS_HANDBOOK, // 2026-08-22
        "how-to-avoid-jni-crashes-by-managing-local-and-global-references-correctly", // 2026-10-04
        // END: 2026cpp
        // END: cpp
      ]], [
      "cpp-cuda", [
        // END: 2025cpp-cuda
        "pass-the-nvidia-certified-associate-ai-infrastructure-and-operations-certification-exam", // 2026-03-05
        "cuda-programming-for-nvidia-h100s", // 2026-04-10
        // END: 2026cpp-cuda
        "the-evolution-of-nvidia-blackwell-gpu-memory-architecture", // 2026-04-21
        // END: cpp-cuda
      ]], [
      "php", [
        "how-to-create-an-ecommere-website-using-woocomerce", // 2022-03-03
        "php-jwt-authentication-implementation", // 2024-04-24
        "php-array-handbook", // 2024-05-08
        "php-arrays-how-to-rebuild-the-football-team-cards-with-php-and-mongodb", // 2024-06-18
        "how-to-use-wpscan-to-keep-your-wordpress-site-secure", // 2024-12-06
        // END: 2024php
        "how-to-develop-with-codeigniter-on-ubuntu-environment-setup", // 2025-01-24
        "how-php-type-juggling-works-explained-with-code-examples", // 2025-04-16
        "how-to-use-arrow-functions-in-php", // 2025-05-09
        "how-hackers-exploit-web-applications-and-how-to-prevent-them", // 2025-05-13
        "how-loops-work-in-php-beginners-guide", // 2025-06-19
        "use-php-to-calculate-the-area-of-a-triangle", // 2025-06-20
        "build-a-google-calendar-clone-with-php-mysql-and-javascript", // 2025-07-04
        // END: 2025php
        "data-quality-handbook-data-errors-the-developer-s-role-validation-layers", // 2026-04-15
        "build-automatic-knowledge-graph-php-json-ld", // 2026-04-22
        "how-to-build-a-zero-cost-personal-project-with-php-wasmer-and-cloudflare", // 2026-07-02
        "how-to-build-a-production-ready-ai-agent-for-0-month-using-php-cpanel-and-gemini-flash", // 2026-08-14
        // END: 2026php
        // END: php
      ]], [
      "php-laravel", [
        "how-to-set-up-google-auth-in-laravel-apps", // 2024-12-04
        // END: 2024php-laravel
        "code-a-full-stack-instagram-clone-with-laravel-and-mongodb", // 2025-04-02
        "learn-laravel-by-building-a-medium-clone", // 2025-04-18
        // END: 2025php-laravel
        "how-to-scale-laravel-applications-for-high-traffic-production-systems", // 2026-06-12
        // END: 2026php-laravel
        // END: php-laravel
      ]], [
      "php-symphony", [
        "build-secure-web-applications-with-php-symfony-and-mongodb", // 2025-09-11
        // END: 2025php-symphony
        // END: php-symphony
      ]], [
      "php-wordpress", [
        "create-a-wordpress-website", // 2025-01-23
        "what-wordpress-development-looks-like-in-the-age-of-ai", // 2025-08-13
        // END: 2025php-wordpress
        "how-to-build-a-headless-wordpress-frontend-with-astro-ssr-on-cloudflare-pages", // 2026-04-21
        "how-mcp-is-changing-wordpress-development", // 2026-07-09
        // END: 2026php-wordpress
        // END: php-wordpress
      ]], [
      "rb", [
        "a-brief-introduction-to-ruby", // 2025-08-21
        // END: 2025rb
        "how-to-automate-flutter-releases-with-fastlane-and-github-actions", // 2026-08-12
        // END: 2026rb
        // END: rb
      ]], [
      "elixir", [
        "an-animated-introduction-to-elixir", // 2025-05-23
        // END: 2025elixir
        // END: elixir
      ]], [
      "erl-rabbitmq", [
        THE_MICROSERVICES_BOOK_BUILD_AND_MANAGE_SERVICES_IN_THE_CLOUD, // 2024-11-29
        // END: 2025erl-rabbitmq
        // END: erl-rabbitmq
      ]], [
      "lisp", [
        "how-to-match-parentheses-in-javascript-without-using-regex", // 2024-08-13
        // END: 2024lisp
        "learn-the-lisp-programming-language", // 2025-01-15
        // END: 2025lisp
        // END: lisp
      ]], [
      "sh", [
        "jazz-up-your-zsh-terminal-in-seven-steps-a-visual-guide", // 2018-03-13
        // END: 2018sh
        // END: 2019sh
        // END: 2020sh
        // END: 2021sh
        COMMAND_LINE_FOR_BEGINNERS, // 2022-04-06
        // END: 2022sh
        // END: 2023sh
        "linux-terminal-piping-and-redirection-guide", //2024-04-27
        HOW_TO_CREATE_AN_INTERACTIVE_TERMINAL_PORTFOLIO_WEBSITE, // 2024-04-29
        "how-to-use-medusa-for-fast-multi-protocol-brute-force-attacks-security-tutorial", // 2024-10-02
        "tools-for-open-source-intelligence-gathering", // 2024-10-29
        "how-to-automate-branch-specific-netlify-configurations-with-a-bash-script", // 2024-12-17
        // END: 2024sh
        "what-are-scripts-and-how-do-they-work", // 2025-01-27
        "essential-cli-tui-tools-for-developers", // 2025-01-29
        "what-is-a-process-id-process-management-tutorial", // 2025-01-31
        GET_LINUX_SYSTEM_INFO_THROUGH_CLI, // 2025-06-11
        "configure-network-interfaces-in-linux", // 2025-06-17
        "integrate-ai-into-your-terminal-using-opencode", // 2025-10-10
        "the-secret-life-of-your-cpu-exploring-the-low-power-island-in-android-bluetooth", // 2025-11-14
        "command-line-basics-for-beginners", // 2026-07-01
        "how-to-automate-docker-image-creation-for-postgres-using-shell", // 2026-11-04
        "fix-common-technical-seo-issues", // 2026-11-04
        // END: 2025sh
        // END: sh
      ]], [
      "sh-make", [
        "how-to-automate-documentation-conversion-with-pandoc-in-cicd-pipelines", // 2024-10-24
        // END: 2024sh-make
        LEARN_EMBEDDED_SYSTEMS_FIRMWARE_BASICS_HANDBOOK_FOR_DEVS, // 2025-06-24
        // END: 2025sh-make
        // END: sh-make
      ]], [
      "powershell", [
        "what-is-a-process-id-process-management-tutorial", // 2025-01-31
        "how-to-free-up-and-automatically-manage-disk-space-for-wsl-on-windows-1011", // 2025-08-07
        // END: 2025pwsh
        // END: pwsh
      ]], [
      "git", [
        "learn-the-basics-of-git-in-under-10-minutes", // 2019-01-06
        // END: 2019git
        GIT_INTERNALS_OBJECTS_BRANCHES_CREATE_REPO, // 2020-12-15
        "save-the-day-with-git-reset", // 2020-09-29
        // END: 2020git
        // END: 2021git
        // END: 2022git
        THE_DEFINITIVE_GUIDE_TO_GIT_MERGE, // 2023-04-28
        GIT_REBASE_HANDBOOK, // 2023-07-03
        "how-to-write-commit-messages-maintainers-will-like", // 2023-11-11
        // END: 2023git
        GITTING_THINGS_DONE_BOOK, // 2024-01-09
        "guide-to-git-github-for-beginners-and-experienced-devs", // 2024-04-06
        "git-checkout-remote-branch-how-to-fetch-and-list-remote-branches", // 2024-05-01
        "how-to-use-git-submodules", // 2024-05-08
        "learn-git-in-detail-to-manage-your-code", // 2024-05-08
        "what-is-trunk-based-development", // 2024-06-18
        "host-your-first-project-on-github", // 2024-08-08
        "git-cheat-sheet-helpful-git-commands-with-examples", // 2024-08-20
        "how-to-create-software-architecture-diagrams-using-the-c4-model", // 2024-08-21
        "how-to-use-git-stash-to-manage-code", // 2024-10-11
        "how-to-simplify-your-git-commands-with-git-aliases", // 2024-11-12
        "how-to-perform-code-reviews-in-tech-the-painless-way", // 2024-12-04
        "how-to-contribute-to-open-source-projects-as-a-beginner", // 2024-12-05
        // END: 2024git
        "learn-git-through-gamification", // 2025-03-02
        "how-to-use-github-from-the-command-line", // 2025-09-27
        "git-and-github-crash-course-for-beginners", // 2025-12-05
        LEARN_HOW_TO_USE_GIT_AND_GITHUB_A_BEGINNER_FRIENDLY_HANDBOOK, // 2025-12-13
        // END: 2025git
        HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS, // 2026-01-31
        "how-to-save-multiple-drafts-in-git-a-guide-to-using-stash", // 2026-02-10
        "how-to-avoid-devops-mistakes", // 2026-05-15
        "how-to-fix-a-leaked-api-key", // 2026-08-26
        // END: 2026git
        // END: git
      ]], [
      "gd", [
        "learn-to-create-a-3d-rpg-game-with-godot", // 2024-06-20
        // END: 2024gd
        "learn-godot-course-for-beginners-in-spanish", // 2025-06-04
        "learn-game-development-by-building-your-first-platformer-with-godot", // 2025-09-10
        // END: 2025gd
        "godot-4-roguelike-course-build-a-complete-top-down-action-game", // 2026-11-07
        // END: 2026gd
        // END: gd
      ]], [
      "hs", [
        "how-to-use-pandoc", // 2024-07-09
        // END: 2024hs
        // END: 2025hs
        // END: hs
      ]], [
      "clj", [
        "learn-clojure-programming-basics", // 2025-04-10
        // END: 2025clj
        // END: clj
      ]], [
      "vb", [
        // END: 2024vb
        "learn-a-level-computer-science-concepts", // 2025-02-14
        // END: 2025vb
        // END: vb
      ]], [
      "latex", [
        "how-to-run-latex-projects-locally-for-free-on-windows", // 2025-02-26
        // END: 2025latex
        "learn-latex-in-41-hours", // 2026-05-22
        // END: 2026latex
        // END: latex
      ]], [
      "regex", [
        "how-to-match-parentheses-in-javascript-without-using-regex", // 2024-08-13
        // END: 2024regex
        // END: 2025regex
        // END: regex
      ]], [
      "md", [
        "markdown-cheat-sheet", // 2022-02-10
        // END: md2022
        // END: md2023
        "how-to-start-your-open-source-journey-beginners-guide", // 2024-10-03
        // END: md2024
        "how-to-structure-your-readme-file", // 2025-11-07
        // END: md2025
        "how-to-use-claude-code-and-marp-to-think-through-presentations", // 2026-03-20
        "how-to-fix-failing-github-pr-ci-lint-build-errors", // 2026-04-23
        "how-to-write-an-api-migration-guide", // 2026-11-21
        // END: md2026
        // END: md
      ]], [
      "devops", [
        "how-devops-works", // 2023-04-18
        // END: 2023devops
        // END: 2024devops
        "how-to-choose-a-cloud-development-environment", // 2025-02-05
        "speed-up-website-loading", // 2025-02-25
        "observability-in-cloud-native-applications", // 2025-03-26
        "what-is-site-reliability-engineering", // 2025-03-27
        "top-hosting-platforms-for-indie-hackers", // 2025-06-26
        "top-application-monitoring-tools-for-developers", // 2025-07-03
        "vps-vs-paas-how-to-choose-a-hosting-solution", // 2025-07-23
        // END: 2025devops
        "a-developers-guide-to-proxy-servers", // 2026-01-07
        "top-heroku-alternatives-for-deployment", // 2026-02-12
        "the-hidden-tax-of-infrastructure-why-your-team-shouldn-t-be-running-it-anymore", // 2026-04-24
        "how-to-land-your-first-cloud-or-devops-role-what-hiring-managers-actually-look-for", // 2026-04-30
        "why-your-simple-deploy-turned-into-a-week-of-infrastructure-work",  // 2026-05-12
        "how-to-avoid-devops-mistakes", // 2026-05-15
        "top-5-proxy-providers-for-developers", // 2026-05-28
        "the-tradeoff-that-slows-production-teams-down-flexibility-vs-actually-shipping", // 2026-05-30
        "building-a-website-what-matters-more-than-your-tech-stack", // 2026-06-14
        "how-to-choose-the-right-tunneling-tool", // 2026-06-27
        "why-it-worked-on-my-machine-still-happens-in-2026", // 2026-07-16
        "from-manufacturing-to-microservices-universal-lessons-about-reliability", // 2026-07-20
        "how-to-diagnose-production-bugs-when-you-can-t-reproduce-them-locally", // 2026-07-25
        "what-happens-during-a-production-deployment", // 2026-08-04
        "how-to-add-dynamic-features-to-a-static-site-without-a-server", // 2026-08-10
        "cdn-cache-made-my-site-slower", // 2026-08-28
        "how-to-build-api-documentation-from-scratch-roadmap", // 2026-08-31
        "executable-operational-specifications-software-automation", // 2026-09-25
        "cloud-service-models-explained-iaas-vs-paas-vs-saas", // 2026-10-30
        // END: 2026devops
        // END: devops
      ]], [
      "github", [
        "learn-how-to-automate-deployment-on-github-pages-with-travis-ci", // 2019-06-22
        // END: 2019github
        // END: 2020github
        // END: 2021github
        // END: 2022github
        "what-is-ci-cd", // 2023-04-08
        "how-to-deploy-websites-and-applications", // 2023-08-09
        "diagrams-as-code-with-mermaid-github-and-vs-code", // 2023-09-07
        // END: 2023github
        "how-to-run-github-actions-locally", // 2024-03-12
        "guide-to-git-github-for-beginners-and-experienced-devs", // 2024-04-06
        "create-personalized-github-profile-page", // 2024-05-02
        "pass-the-github-actions-certification-exam", // 2024-05-08
        "how-to-become-an-open-source-maintainer", // 2024-05-21
        "how-to-create-notice-blocks-in-markdown", // 2024-06-10
        "how-to-host-static-sites-on-azure-static-web-apps", // 2024-06-18
        "how-to-set-up-a-ci-cd-pipeline-with-husky-and-github-actions", // 2024-07-15
        "pass-the-github-advanced-security-certification-exam", // 2024-07-17
        "host-your-first-project-on-github", // 2024-08-08
        "how-to-build-a-serverless-crud-rest-api", // 2024-08-22
        "how-to-manage-your-open-source-project-with-github", // 2024-09-05
        "how-to-use-ssh-to-connect-to-github-guide-for-windows", // 2024-09-27
        "how-to-start-your-open-source-journey-beginners-guide", // 2024-10-03
        "how-to-automate-documentation-conversion-with-pandoc-in-cicd-pipelines", // 2024-10-24
        "how-to-set-up-automated-github-workflows-for-python-react-apps", // 2024-11-08
        "how-to-contribute-to-open-source-projects-as-a-beginner", // 2024-12-05
        "learn-continuous-integration-delivery-and-deployment", // 2024-12-06
        // END: 2024github
        "how-to-run-integration-tests-with-github-service-containers", // 2025-01-08
        "learn-to-use-github-actions-step-by-step-guide", // 2025-01-16
        "set-up-docs-as-code-with-docusaurus-and-github-actions", // 2025-02-05
        "ssh-authentication-with-github-under-the-hood", // 2025-02-13
        "how-to-use-lazygit-to-improve-your-git-workflow", // 2025-04-10
        "automate-cicd-with-github-actions-streamline-workflow", // 2025-04-15
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        "how-to-build-a-website-from-scratch-start-to-finish-walkthrough", // 2025-04-29
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVOPS_PIPELINE_WITH_FREE_TOOLS, // 2025-04-29
        ORACLE_ERP_TEST_AUTOMATION_GUIDE, // 2025-05-01
        FROM_COMMIT_TO_PRODUCTION_HANDS_ON_GITOPS_PROMOTION_WITH_GITHUB_ACTIONS_ARGO_CD_HELM_AND_KARGO, // 2025-06-06
        "deploy-to-vercel-with-github-actions", // 2025-06-11
        "protect-github-repos-from-malicious-clones", // 2025-07-17
        "github-cli-wsl2-guide", // 2025-08-15
        "how-to-deploy-a-flutter-web-app-to-firebase-hosting-with-github-actions", // 2025-08-21
        "how-to-automate-flutter-testing-and-builds-with-github-actions-for-android-and-ios", // 2025-08-22
        "common-open-source-contribution-myths-debunked", // 2025-09-02
        "how-to-automate-api-documentation-updates-with-github-actions-and-openapi-specifications", // 2025-09-09
        "how-to-use-github-from-the-command-line", // 2025-09-27
        "git-and-github-crash-course-for-beginners", // 2025-12-05
        // END: 2025github
        "how-to-turn-your-favorite-blogs-into-personal-podcast", // 2026-01-22
        HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS, // 2026-01-31
        "how-to-implement-gitops-on-kubernetes-using-argo-cd", // 2026-03-18
        BUILD_END_TO_END_ML_PLATFORM_LOCALLY_FROM_EXPERIMENT_TRACKING_TO_CICD, // 2026-03-18// END: 2026github
        HOW_TO_BUILD_A_PRODUCTION_READY_FLUTTER_CI_CD_PIPELINE_WITH_GITHUB_ACTIONS_QUALITY_GATES_ENVIRONMENTS_AND_STORE_DEPLOYMENT, // 2026-03-19
        "reusable-architecture-for-large-nextjs-applications", // 2026-04-04
        "how-to-build-a-secure-ai-pr-reviewer-with-claude-github-actions-and-javascript", // 2026-04-11
        "how-to-make-your-github-profile-stand-out", // 2026-04-18
        "reclaim-your-time-master-automation-with-zapier", // 2026-04-21
        "how-to-fix-failing-github-pr-ci-lint-build-errors", // 2026-04-23
        "how-to-set-up-openid-connect-oidc-in-github-actions-for-aws", // 2026-04-28
        "how-to-deploy-a-full-stack-next-js-app-on-cloudflare-workers-with-github-actions-ci-cd", // 2026-04-29
        "the-complete-soc-2-type-ii-implementation-guide-for-engineers", // 2026-05-06
        LEARN_COMMAND_LINE_INTERFACE_CLI_DEVELOPMENT_WITH_DART_FROM_ZERO_TO_A_FULLY_PUBLISHED_DEVELOPER_TOOL, // 2026-05-09
        "how-to-avoid-devops-mistakes", // 2026-05-15
        "how-to-use-github-search-like-a-pro", // 2026-05-22
        "build-a-self-healing-ci-cd-pipeline-with-ai", // 2026-06-15
        "how-enterprise-teams-manage-infrastructure-at-scale-with-terraform", // 2026-06-24
        "how-to-turn-a-postman-collection-into-a-maintainable-pytest-suite", // 2026-07-10
        "how-to-integrate-ai-agents-in-net-environments-for-faster-development", // 2026-07-13
        "containerize-a-node-js-app-with-docker-and-deploy-with-github-actions", // 2026-07-15
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVSECOPS_PLATFORM_FROM_HOMELAB_TO_AWS_FULL_BOOK, // 2026-07-28
        "how-to-harden-github-actions-permissions", // 2026-08-07
        AI_EVALUATION_ENGINEERING_BUILD_A_PRODUCTION_GRADE_LLM_EVALUATION_PLATFORM_HANDBOOK, // 2026-08-11
        "how-to-automate-flutter-releases-with-fastlane-and-github-actions", // 2026-08-12
        "how-to-test-flutter-apps-unit-widget-golden-and-integration-tests-explained", // 2026-08-28
        "agentic-ai-engineering-in-practice-how-to-build-with-claude-code-codex-and-gemini", // 2026-09-05
        "catch-security-vulnerabilities-code-pull-requests", // 2026-09-15
        "build-an-endpoint-data-loss-prevention-strategy-for-your-dev-team", // 2026-09-16
        "learn-how-to-deploy-secure-and-automate-full-stack-web-apps", // 2026-09-17
        "how-to-prevent-poisoned-github-actions-dependencies", // 2026-09-19
        "how-to-build-a-reading-focused-blog-with-python-markdown-and-github-pages-for-free", // 2026-09-22
        "build-an-ai-support-system-that-automatically-routes-bugs-to-github", // 2026-10-02
        "speed-up-ci-in-the-age-of-ai-written-code", // 2026-11-13
        "how-to-use-the-github-cli-with-github-actions", // 2026-11-24
        // END: 2026github
        // END: github
      ]], [
      "gitlab", [
        DEVOPS_WITH_GITLAB_CI_COURSE, // 2022-03-02
        // END: 2022gitlab
        // END: 2023gitlab
        // END: 2024gitlab
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        // END: 2025gitlab
        "how-to-deploy-to-amazon-s3-using-gitlab-ci-cd-and-aws-oidc-without-aws-access-keys", // 2026-11-26
        // END: 2026gitlab
        // END: gitlab
      ]], [
      "macos", [
        "mac-control-keyboard-shortcuts-hotkeys-that-work-everywhere-in-macos", //2024-04-25
        "how-to-install-python-on-a-mac", // 2024-05-09
        "how-to-fix-python-installation-errors-on-mac", // 2024-06-10
        // END: 2024macos
        // END: 2025macos
        "how-to-install-java-on-mac", // 2026-02-21
        "how-to-connect-your-ai-coding-agent-to-a-browser-on-macos", // 2026-05-26
        "how-to-automate-flutter-releases-with-fastlane-and-github-actions", // 2026-08-12
        "whats-new-in-macos-27-for-developers", // 2026-09-16
        // END: 2026macos
        // END: macos
      ]], [
      "win", [
        "how-to-use-ssh-to-connect-to-github-guide-for-windows", // 2024-09-27
        // END: 2024win
        "how-to-exploit-the-eternalblue-vulnerability-on-windows", // 2025-03-14
        "how-to-free-up-and-automatically-manage-disk-space-for-wsl-on-windows-1011", // 2025-08-07
        "github-cli-wsl2-guide", // 2025-08-15
        // END: 2025win
        "self-host-affine-windows", // 2026-03-13
        // END: 2026win
        // END: win
      ]], [
      "ios", [
        "how-to-use-the-screen-reader-that-s-built-into-your-iphone", // 2026-07-01
        // END: 2026ios
        // END: ios
      ]], [
      "linux-debian", [
        "learn-linux-for-beginners-book-basic-to-advanced", // 2024-07-12
        "how-to-use-medusa-for-fast-multi-protocol-brute-force-attacks-security-tutorial", // 2024-10-02
        "build-a-simple-secure-chat-system-with-netcat", // 2024-10-24
        "build-a-private-hacking-lab-with-virtualbox", // 2024-10-25
        // END: 2024linux-debian
        "how-to-develop-with-codeigniter-on-ubuntu-environment-setup", // 2025-01-24
        "create-a-basic-cicd-pipeline-with-webhooks-on-linux", // 2025-01-29
        "set-up-a-home-vpn-using-tailscale-on-a-raspberry-pi", // 2025-03-29
        "turn-ubuntu-2404-into-a-kvm-hypervisor", // 2025-04-29
        GET_LINUX_SYSTEM_INFO_THROUGH_CLI, // 2025-06-11
        "configure-network-interfaces-in-linux", // 2025-06-17
        "how-to-set-up-cuda-and-wsl2-for-windows-11-including-pytorch-and-tensorflow-gpu", // 2025-12-04
        "what-firewalls-really-do-and-why-every-network-still-needs-them", // 2025-12-20
        // END: 2025linux-debian
        "learn-cybersecurity-and-ethical-hacking-using-kali-linux", // 2026-02-12
        "how-to-build-and-deploy-a-production-ready-whatsapp-bot", // 2026-02-21
        "openclaw-a2a-plugin-architecture-guide", // 2026-04-08
        "how-a-system-call-actually-works-in-linux", // 2026-09-08
        "how-linux-actually-boots-from-firmware-to-the-login-screen", // 2026-09-10
        "how-to-sandbox-a-linux-process-with-landlock-no-root-required", // 2026-09-12
        "how-to-write-a-linux-kernel-module-that-actually-builds", // 2026-09-16
        "learn-real-world-penetration-testing-hands-on-ethical-hacking-crash-course", // 2026-10-30
        // END: 2026linux-debian
        // END: linux-debian
      ]], [
      "linux-fedora", [
        "free-linux-crash-course-with-labs", // 2024-06-13
        // END: 2024linux-fedora
        "guide-to-rhel-linux-basics", // 2025-01-11
        "learn-user-management-in-rhel-a-comprehensive-guide", // 2025-02-19
        GET_LINUX_SYSTEM_INFO_THROUGH_CLI, // 2025-06-11
        "configure-network-interfaces-in-linux", // 2025-06-17
        "how-to-schedule-tasks-in-red-hat-enterprise-linux", // 2025-06-26
        // END: 2025linux-fedora
        "how-linux-actually-boots-from-firmware-to-the-login-screen", // 2026-09-10
        // END: 2026linux-fedora
        // END: linux-fedora
      ]], [
      "linux-nixos", [
        "how-to-use-the-nixos-linux-distro-a-tutorial-for-developers", // 2026-01-14
        // END: 2026linux-nixos
        // END: linux-nixos
      ]], [
      "chromeos", [
        "why-chrome-os-is-the-ai-os", // 2026-04-18
        // END: 2026chromeos
        // END: chromeos
      ]], [
      "proxmox", [
        "set-up-a-proxmox-cluster-virtualization-basics", // 2025-04-14
        "build-a-rate-limiter-with-redis-and-python", // 2025-10-04
        // END: 2025proxmox
        // END: proxmox
      ]], [
      "virtualbox", [
        // END: 2024virtualbox
        // END: 2025virtualbox
        "how-to-build-a-local-devops-homelab-with-docker-kubernetes-and-ansible", // 2026-04-14
        // END: 2026virtualbox
        // END: virtualbox
      ]], [
      "docker", [
        "what-is-docker-used-for-a-docker-container-tutorial-for-beginners", // 2020-12-10
        // END: 2020docker
        "how-do-deploy-docker-containers-to-the-cloud-with-aws-lightsail", // 2021-02-10
        // END: 2021docker
        DEVOPS_WITH_GITLAB_CI_COURSE, // 2022-03-02
        "kotlin-aws-app-runner", // 2022-04-15
        // END: 2022docker
        "what-is-docker-compose-how-to-use-it", // 2023-04-08
        // END: 2023docker
        "how-to-run-github-actions-locally", // 2024-03-12
        "how-to-create-database-migrations-in-go", // 2024-06-26
        "how-to-upgrade-node-and-jest-while-on-react-scripts-v4", // 2024-07-11
        "ai-chatbot-with-spring-react-docker", // 2024-09-23
        "how-to-self-host-a-container-registry", // 2024-10-16
        "how-to-automate-documentation-conversion-with-pandoc-in-cicd-pipelines", // 2024-10-24
        "how-to-build-multi-module-projects-in-spring-boot-for-scalable-microservices", // 2024-11-13
        "how-to-build-a-dropbox-like-distributed-file-storage-system-using-minio-and-grpc", // 2024-11-13
        "build-a-real-time-multiplayer-tic-tac-toe-game-using-websockets-and-microservices", // 2024-11-16
        "how-to-implement-event-driven-data-processing", // 2024-11-19
        "how-to-set-up-zigbee2mqtt-with-docker", // 2024-11-20
        "build-rate-limiting-system-using-redis-and-lua", // 2024-11-20
        "build-a-scalable-url-shortener-with-distributed-caching-using-redis", // 2024-11-20
        "an-introduction-to-docker-and-containers-for-beginners", // 2024-11-26
        THE_MICROSERVICES_BOOK_BUILD_AND_MANAGE_SERVICES_IN_THE_CLOUD, // 2024-11-29
        "learn-continuous-integration-delivery-and-deployment", // 2024-12-06
        "simplify-python-library-rpm-packaging-with-mock-and-podman", // 2024-01-16
        // END: 2024docker
        "keycloak-identity-and-access-management", // 2025-01-23
        "containerize-a-nodejs-application-using-docker", // 2025-01-24
        "host-llms-locally-in-docker-on-azure", // 2025-03-27
        "deploy-a-restful-web-service-on-microsoft-azure-app-service", // 2025-03-29
        "c-setup-and-installation-tools-cmake-vcpkg-docker-and-copilot", // 2025-04-09
        BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R, // 2025-04-15
        "serverless-architecture-with-aws-lambda", // 2025-04-17
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        "how-to-dockerize-your-django-project", // 2025-04-19
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVOPS_PIPELINE_WITH_FREE_TOOLS, // 2025-04-29
        "build-slim-fast-docker-images-with-multi-stage-builds", // 2025-05-15
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "docker-build-tutorial-learn-contexts-architecture-and-performance-optimization-techniques", // 2025-10-08
        "how-to-persist-state-in-time-series-models-with-docker-and-redis", // 2025-10-09
        "how-to-containerize-and-deploy-your-nodejs-applications", // 2025-10-10
        HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE, // 2025-10-16
        "how-to-set-up-your-own-google-analytics-alternative-using-umami", // 2025-11-12
        HOW_TO_USE_TO_DOCKER_WITH_NODEJS_HANDBOOK, // 2025-11-19
        "how-to-build-an-ai-driven-search-experience-using-meilisearch", // 2025-11-27
        "how-to-reduce-latency-in-your-generative-ai-apps-with-gemini-and-cloud-run", // 2025-12-10
        "how-to-run-a-docker-container-in-aws-lambda", // 2025-12-25
        // END: 2025docker
        STOP_MANAGING_KAFKA_MANUALLY_A_GUIDE_TO_KAFKA_UI_AND_CRUISE_CONTROL, // 2026-01-15
        BUILD_A_PAYROLL_SYSTEM_WITH_EXPRESS_AND_MONNIFY_USING_BACKGROUND_JOBS, // 2026-01-15
        "how-to-manage-blue-green-deployments-on-aws-ecs-with-database-migrations", // 2026-01-16
        "how-to-dockerize-your-application-and-deploy-it", // 2026-02-06
        "build-a-production-ready-pipeline-with-docker-cicd-and-hostinger", // 2026-02-12
        HOW_TO_BUILD_A_PRODUCTION_GRADE_DISTRIBUTED_CHATROOM_IN_GO_FULL_HANDBOOK, // 2026-02-14
        "how-to-use-different-container-runtimes-docker-podman-and-containerd-explained", // 2026-02-18
        "how-to-build-and-deploy-a-production-ready-whatsapp-bot", // 2026-02-21
        "build-and-deploy-multi-agent-ai-with-python-and-docker", // 2026-02-24
        HOW_TO_BUILD_MCP_SERVERS_FOR_YOUR_INTERNAL_DATA, // 2026-03-05
        "pass-the-nvidia-certified-associate-ai-infrastructure-and-operations-certification-exam", // 2026-03-05
        "how-to-use-docker-compose-for-production-workloads", // 2026-03-06
        "how-to-build-real-time-update-systems-with-mosquitto-and-expressjs", // 2026-03-11
        "how-to-build-an-mcp-server-with-python-docker-and-claude-code", // 2026-03-11
        "how-to-build-an-autonomous-ai-agent-with-n8n-and-decapod", // 2026-03-12
        "self-host-affine-windows", // 2026-03-13
        "containerize-mlops-pipeline-from-training-to-serving", // 2026-03-13
        "how-to-deploy-your-own-24x7-ai-agent-using-openclaw", // 2026-03-17
        BUILD_END_TO_END_ML_PLATFORM_LOCALLY_FROM_EXPERIMENT_TRACKING_TO_CICD, // 2026-03-18// END: 2026github
        "fix-ghost-cms-errors", // 2026-03-20
        "docker-container-doctor-how-i-built-an-ai-agent-that-monitors-and-fixes-my-containers", // 2026-03-24
        "build-a-bank-ledger-in-go-with-postgresql-using-the-double-entry-accounting-principle", // 2026-03-26
        "learn-sql-course-for-beginners-in-spanish", // 2026-03-26
        "cloud-native-development-with-azure-devops-ci-cd-pipelines-in-enterprise-net-applications", // 2026-03-28
        FULL_STACK_SAAS_TANSTACK_START_ELYSIA_NEON, // 2026-04-03
        "self-host-uptime-kuma-docker", // 2026-04-07
        "build-and-deploy-multi-architecture-docker-apps-on-google-cloud-using-arm-nodes", // 2026-04-13
        "how-to-build-a-local-devops-homelab-with-docker-kubernetes-and-ansible", // 2026-04-14
        "how-to-build-an-open-source-data-lake-for-batch-ingestion", // 2026-04-16
        "how-to-build-microservices-based-rest-apis-for-healthcare-portals", // 2026-04-18
        "how-to-create-dynamic-emails-in-go-with-react-email", // 2026-04-21
        "build-production-ready-ci-cd-pipeline-for-monorepo-based-microservices-system", // 2026-04-24
        "multi-agent-ai-swarms-tracing", // 2026-04-24
        "apply-stride-threat-modeling-and-sonarqube-analysis-for-secure-software-development", // 2026-04-28
        "how-to-dockerize-a-go-application-full-step-by-step-walkthrough", // 2026-04-30
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        LEARN_COMMAND_LINE_INTERFACE_CLI_DEVELOPMENT_WITH_DART_FROM_ZERO_TO_A_FULLY_PUBLISHED_DEVELOPER_TOOL, // 2026-05-09
        "how-to-build-a-self-hosted-whatsapp-bot-with-n8n-and-waha", // 2026-05-11
        "migrate-from-asp-net-to-asp-net-core", // 2026-05-20
        HOW_TO_BUILD_AND_SHIP_PRODUCTION_REST_APIS_WITH_DART_AND_SHELF, // 2026-06-01
        "how-to-deploy-a-spring-boot-app-with-mysql-on-amazon-eks", // 2026-06-04
        "docker-full-course", // 2026-06-04
        HOW_TO_BUILD_PRODUCTION_GRADE_REST_APIS_WITH_DART_AND_DART_FROG, // 2026-06-12
        "how-to-build-a-durable-autoscaling-ai-agent-with-temporal-composio-keda-and-kubernetes", // 2026-06-24
        "build-your-own-healthcare-ai-assistant-with-medgemma-ollama-and-open-webui", // 2026-07-09
        "containerize-a-node-js-app-with-docker-and-deploy-with-github-actions", // 2026-07-15
        "how-to-build-rag-chatbot-nodejs-gemini-pgvector", // 2026-07-16
        "how-to-implement-paypal-in-a-microservice-architecture-using-nestjs-grpc-and-docker", // 2026-07-17
        "how-to-manage-secrets-securely-with-azure-key-vault-in-node-js", // 2026-07-20
        "how-to-build-a-multi-tenant-saas-api-with-nodejs-rbac-and-audit-logging", // 2026-07-21
        "what-to-do-if-you-ve-outgrown-your-cron-job-scheduler", // 2026-07-25
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVSECOPS_PLATFORM_FROM_HOMELAB_TO_AWS_FULL_BOOK, // 2026-07-28
        "agentic-ai-using-langgraph-build-ai-agents-automate-workflows", // 2026-07-30
        HOW_TO_BUILD_A_KNOWLEDGE_GRAPH_WITH_PYTHON_AND_NEO4J_HANDBOOK, // 2026-08-21
        "how-to-host-odoo", // 2026-08-22
        "how-to-convert-prometheus-histogramsotlp-with-the-opentelemetry-collector", // 2026-08-22
        "how-to-build-a-flashcard-study-app-with-next-js-and-mongodb", // 2026-08-27
        "how-to-build-a-scholarship-research-mcp-server-with-node-js-express-and-mongodb", // 2026-09-05
        "how-to-prevent-race-conditions-in-django", // 2026-09-12
        "build-an-endpoint-data-loss-prevention-strategy-for-your-dev-team", // 2026-09-16
        "claude-code-in-a-docker-sandbox", // 2026-10-06
        HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK, // 2026-10-17
        "diagnose-vite-not-found-npm-ci-container-build", // 2026-10-22
        "how-to-detect-financial-fraud-patterns-with-knowledge-graphs-a-production-guide", // 2026-10-30
        "how-to-build-a-container-runtime-in-go", // 2026-12-08
        "build-job-search-engine-postgresql-pgvector", // 2026-12-09
        // END: 2026docker
        // END: docker
      ]], [
      "podman", [
        "simplify-python-library-rpm-packaging-with-mock-and-podman", // 2024-01-16
        // END: 2025podman
        "how-to-use-different-container-runtimes-docker-podman-and-containerd-explained", // 2026-02-18
        // END: 2026podman
        // END: podman
      ]], [
      "lima", [
        "how-to-use-different-container-runtimes-docker-podman-and-containerd-explained", // 2026-02-18
        // END: 2026lima
        // END: lima
      ]], [
      "k8s", [
        "how-to-run-postgres-in-kubernetes",  // 2024-05-08
        "graceful-shutdowns-k8s-go", // 2024-08-14
        "how-to-run-database-migrations-in-kubernetes", // 2024-10-02
        // END: 2024k8s
        "kubernetes-cluster-observability-with-prometheus-and-grafana-on-aws", // 2025-01-22
        "essential-cli-tui-tools-for-developers", // 2025-01-29
        "set-up-kubernetes-network-policy-and-secure-your-cluster", // 2025-02-18
        "learn-kubernetes-and-eks-for-deployment", // 2025-02-21
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        LEARN_KUBERNETES_HANDBOOK_DEVS_STARTUPS_BUSINESSES, // 2025-05-03
        FROM_COMMIT_TO_PRODUCTION_HANDS_ON_GITOPS_PROMOTION_WITH_GITHUB_ACTIONS_ARGO_CD_HELM_AND_KARGO, // 2025-06-06
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        KUBERNETES_NETWORKING_TUTORIAL_FOR_DEVELOPERS, // 2025-06-24
        "how-to-deploy-a-kubernetes-app-on-aws-eks", // 2025-08-22
        HOW_TO_CREATE_KUBERNETES_CLUSTER_AND_SECURITY_GROUPS_FOR_PODS_IN_AWS_HANDBOOK, // 2025-10-16
        "prepare-for-the-kubernetes-administrator-certification-and-pass", // 2025-10-29
        DEPLOY_YOUR_OWN_COCKROACH_DB_INSTANCE_ON_KUBERNETES_FULL_BOOK_FOR_DEVS, // 2025-11-26
        "how-to-debug-kubernetes-apps-when-logs-fail-you-an-ebpf-tracing-handbook", // 2025-12-17
        // END: 2025k8s
        "build-your-own-kubernetes-operators-with-go-and-kubebuilder", // 2026-01-16
        "prepare-for-the-kubernetes-administrator-certification-and-pass-2026-update", // 2026-02-11
        "master-kubernetes-through-production-ready-practice", // 2026-02-27
        "kubernetes-self-healing-explained", // 2026-03-06
        "how-to-implement-gitops-on-kubernetes-using-argo-cd", // 2026-03-18
        HOW_TO_SECURE_A_KUBERNETES_CLUSTER_HANDBOOK, // 2026-03-26
        "how-to-run-multiple-kubernetes-clusters-without-the-overhead-using-kcp", // 2026-03-28
        "how-to-authenticate-users-in-kubernetes-x509-certificates-oidc-and-cloud-identity", // 2026-04-07
        "build-and-deploy-multi-architecture-docker-apps-on-google-cloud-using-arm-nodes", // 2026-04-13
        "how-to-build-a-local-devops-homelab-with-docker-kubernetes-and-ansible", // 2026-04-14
        "how-to-encrypt-kubernetes-traffic", // 2026-05-21
        "how-to-use-bash-python-for-real-devops-automation-handbook-with-production-use-cases", // 2026-05-28
        "gdpr-article-32-for-software-engineers-technical-controls-implementations-and-auditor-questions", // 2026-05-29
        "build-a-hybrid-cloud-platform-with-google-cloud-services-and-on-premise-k8s-infra", // 2026-05-29
        "the-llm-gateway-pattern-why-every-kubernetes-based-ai-app-needs-one", // 2026-06-04
        "how-to-deploy-a-spring-boot-app-with-mysql-on-amazon-eks", // 2026-06-04
        "eks-cost-optimization-reduce-your-aws-bill-using-karpenter-and-rightsizing", // 2026-06-23
        "how-to-build-a-durable-autoscaling-ai-agent-with-temporal-composio-keda-and-kubernetes", // 2026-06-24
        "implement-zero-trust-workload-identity-in-kubernetes-with-spiffe-spire-and-cilium", // 2026-07-08
        "how-to-build-an-internal-developer-platform-a-complete-guide-to-backstage-argocd-and-crossplane", // 2026-07-18
        "how-to-build-kubernetes-networking-without-kubernetes-do-what-the-cni-does-by-hand", // 2026-07-23
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVSECOPS_PLATFORM_FROM_HOMELAB_TO_AWS_FULL_BOOK, // 2026-07-28
        "how-to-build-kubernetes-operators-a-handbook-for-devs", // 2026-07-29
        "kubernetes-networking-explained-from-clusterip-to-cilium-service-mesh", // 2026-08-22
        "executable-operational-specifications-software-automation", // 2026-09-25
        "how-to-govern-ai-generated-infrastructure-with-policy-as-code-and-opa-full-handbook", // 2026-09-29
        "how-to-diagnose-and-fix-ai-inference-latency-on-kubernetes", // 2026-09-30
        "how-to-debug-a-stuck-kubernetes-rollout-with-a-hands-on-lab", // 2026-10-01
        HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK, // 2026-10-17
        "how-to-build-an-llm-traffic-aware-ai-inference-platform-on-kubernetes-with-prefix-cache-aware-routing-and-openrouter-fallback", // 2026-12-05
        // END: 2026k8s
        // END: k8s
      ]], [
      "vagrant", [
        "build-a-private-hacking-lab-with-virtualbox", // 2024-10-25
        // END: 2024vagrant
        // END: 2025vagrant
        "how-to-build-a-local-devops-homelab-with-docker-kubernetes-and-ansible", // 2026-04-14
        // END: 2026vagrant
        // END: vagrant
      ]], [
      "aws", [
        "ultimate-guide-to-aws-amplify-and-reacxt", // 2020-11-10
        // END: 2020aws
        "how-do-deploy-docker-containers-to-the-cloud-with-aws-lightsail", // 2021-02-10
        // END: 2021aws
        DEVOPS_WITH_GITLAB_CI_COURSE, // 2022-03-02
        "kotlin-aws-app-runner", // 2022-04-15
        // END: 2022aws
        "how-to-deploy-websites-and-applications", // 2023-08-09
        // END: 2023aws
        "what-is-amazon-ec2-auto-scaling", // 2024-05-06
        "pass-the-aws-certified-solutions-architect-associate-certification", // 2024-05-23
        "build-an-eks-cluster-using-aws-local-zones-with-aws-cdk", // 2024-05-28
        "comparing-iac-tools-aws-cdk-cloudformation-terraform", // 2024-06-03
        "auto-scaling-and-load-balancing", // 2024-06-17
        "how-to-use-time-to-live-in-event-driven-architecture", // 2024-06-19
        "upload-large-files-with-aws", // 2024-07-08
        "prepare-to-pass-the-aws-sysops-administrator-associate-soa-c02-certification", // 2024-07-09
        "how-to-set-up-grafana-on-ec2", // 2024-08-02
        "ultimate-aws-certified-developer-associate-dva-c02-course-from-andrew-brown", // 2024-08-12
        "simplify-aws-multi-account-management", // 2024-08-13
        "how-to-build-a-serverless-crud-rest-api", // 2024-08-22
        "ecs-monitoring-explained-with-examples", // 2024-09-23
        "prepare-to-pass-the-aws-certified-ai-practitioner-certification", // 2024-10-10
        "aws-security-specialty-certification-study-tips", // 2024-10-16
        "beginners-guide-to-cloud-computing-with-aws", // 2024-10-18
        "connect-to-your-ec2-instance-using-mobaxterm", // 2024-10-22
        "how-message-queues-make-distributed-systems-more-reliable", // 2024-10-28
        "how-to-launch-an-ec2-instance-and-a-web-server-using-httpd", // 2024-11-05
        "host-a-website-on-aws-ec2-using-a-css-template", // 2024-11-08
        "simplify-aws-multi-account-management-with-terraform-and-gitops", // 2024-11-26
        "aws-ec2-how-to-host-a-website-with-user-data-scripts", // 2024-11-27
        "aws-solutions-architect-professional-sap-c02-certification-course", // 2024-12-20
        // END: 2024aws
        "kubernetes-cluster-observability-with-prometheus-and-grafana-on-aws", // 2025-01-22
        "how-to-build-an-application-with-aws-lambda", // 2025-01-29
        "backend-as-a-service-beginners-guide", // 2025-02-17
        "learn-kubernetes-and-eks-for-deployment", // 2025-02-21
        "learn-aws-incognito-for-authentication", // 2025-03-14
        "host-a-static-website-on-aws-s3-and-cloudfront", // 2025-03-25
        "how-to-orchestrate-aws-lambda-with-graphql-and-apollo-connectors", // 2025-03-26
        "how-to-connect-your-aws-ec2-instance-to-vs-code", // 2025-03-26
        "serverless-architecture-with-aws-lambda", // 2025-04-17
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVOPS_PIPELINE_WITH_FREE_TOOLS, // 2025-04-29
        "make-it-operations-more-efficient-with-aiops", // 2025-05-10
        "best-aws-services-for-frontend-deployment", // 2025-05-28
        "learn-mlops-by-creating-a-youtube-sentiment-analyzer", // 2205-06-15
        "how-to-set-up-coolify-in-aws-ec2", // 2025-06-30
        "how-to-create-an-aws-free-tier-account", // 2025-07-16
        "how-to-deploy-a-static-web-app-on-aws-with-amplify-lambda-api-gateway-and-dynamodb", // 2025-07-18
        "how-to-upload-large-objects-to-s3-with-aws-cli-multipart-upload", // 2025-07-31
        "learn-enterprise-ai-embeddings-rag-and-multimodal-agents-using-amazon-nova-and-bedrock", // 2025-08-01
        "how-to-deploy-a-kubernetes-app-on-aws-eks", // 2025-08-22
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "build-and-deploy-an-image-hosting-service-on-sevalla", // 2025-09-26
        "how-to-securely-deploy-apis-to-amazon-lambda-a-practical-guide", // 2025-10-10
        "deploy-an-ai-agent-with-amazon-bedrock", // 2025-10-15
        HOW_TO_CREATE_KUBERNETES_CLUSTER_AND_SECURITY_GROUPS_FOR_PODS_IN_AWS_HANDBOOK, // 2025-10-16
        HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE, // 2025-10-16
        "how-to-build-a-full-stack-serverless-app", // 2025-10-22
        HOW_TO_USE_TO_DOCKER_WITH_NODEJS_HANDBOOK, // 2025-11-19
        "how-to-build-an-ai-powered-rag-chatbot", // 2025-12-04
        "learn-cloud-security-fundamentals-in-aws-a-guide-for-beginners",  // 2025-12-09
        "how-to-run-a-docker-container-in-aws-lambda", // 2025-12-25
        // END: 2025aws
        "how-to-manage-blue-green-deployments-on-aws-ecs-with-database-migrations", // 2026-01-16
        "how-to-deploy-mern-stack-notes-app-aws", // 2026-01-17
        "serverless-rag-pipeline-on-aws", // 2026-02-25
        "how-to-build-a-serverless-rag-pipeline-on-aws-that-scales-to-zero", // 2026-03-12
        "containerize-mlops-pipeline-from-training-to-serving", // 2026-03-13
        "full-stack-aws-react-lambda-dynamodb-tutorial", // 2026-03-18
        "cloud-native-development-with-azure-devops-ci-cd-pipelines-in-enterprise-net-applications", // 2026-03-28
        "how-to-set-up-openid-connect-oidc-in-github-actions-for-aws", // 2026-04-28
        "deploying-serverless-spam-classifier", // 2026-04-30
        "how-to-query-data-in-dynamodb-using-net", // 2026-05-06
        "the-complete-soc-2-type-ii-implementation-guide-for-engineers", // 2026-05-06
        "how-to-migrate-to-s3-native-state-locking-in-terraform", // 2026-05-08
        "aws-certified-cloud-practitioner-study-course-pass-the-exam-with-this-free-13-hour-course", // 2026-05-14
        "how-to-avoid-devops-mistakes", // 2026-05-15
        "how-to-use-bash-python-for-real-devops-automation-handbook-with-production-use-cases", // 2026-05-28
        "gdpr-article-32-for-software-engineers-technical-controls-implementations-and-auditor-questions", // 2026-05-29
        "the-aws-finops-guide-for-series-a-startups", // 2026-06-03
        "how-to-deploy-a-spring-boot-app-with-mysql-on-amazon-eks", // 2026-06-04
        "the-2026-finops-roadmap-from-cost-blind-engineer-to-cloud-financial-manager", // 2026-06-16
        "eks-cost-optimization-reduce-your-aws-bill-using-karpenter-and-rightsizing", // 2026-06-23
        "how-enterprise-teams-manage-infrastructure-at-scale-with-terraform", // 2026-06-24
        "my-team-s-experience-moving-from-aws-to-a-paas", // 2026-07-01
        "why-does-the-internet-keep-breaking-a-deep-dive-into-aws-us-east-1", // 2026-07-08
        "how-to-build-an-internal-developer-platform-a-complete-guide-to-backstage-argocd-and-crossplane", // 2026-07-18
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVSECOPS_PLATFORM_FROM_HOMELAB_TO_AWS_FULL_BOOK, // 2026-07-28
        "agentic-ai-using-langgraph-build-ai-agents-automate-workflows", // 2026-07-30
        "how-to-implement-hipaa-technical-safeguards-on-aws-full-handbook", // 2026-08-04
        HOW_TO_BUILD_A_KNOWLEDGE_GRAPH_WITH_PYTHON_AND_NEO4J_HANDBOOK, // 2026-08-21
        "aws-cloud-cost-monitoring-alerting-and-optimization-a-guide-for-devs", // 2026-09-08
        "how-to-govern-ai-generated-infrastructure-with-policy-as-code-and-opa-full-handbook", // 2026-09-29
        "build-your-own-ai-app-builder-with-next-js-aws-and-sandboxes", // 2026-10-02
        "learn-how-to-design-software-systems-like-a-senior-engineer-in-our-new-course", // 2026-10-16
        HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK, // 2026-10-17
        "how-to-deploy-to-amazon-s3-using-gitlab-ci-cd-and-aws-oidc-without-aws-access-keys", // 2026-11-26
        "build-a-data-lake-using-s3-glue-and-athena", // 2026-12-15
        // END: 2026aws
        // END: aws
      ]], [
      "azure", [
        "how-to-run-postgres-in-kubernetes",  // 2024-05-08
        "build-a-qr-code-generator-using-nodejs-nextjs-azure-blob-storage",  // 2024-05-10
        "master-the-azure-devops-engineer-expert-certification-az-400", // 2024-06-06
        "how-to-host-static-sites-on-azure-static-web-apps", // 2024-06-18
        "create-an-ml-model-with-azure-machine-learning-designer", // 2024-06-25
        "how-to-deploy-a-web-app", // 2024-07-11
        "how-to-deploy-node-js-app-on-azure", // 2024-07-17
        "build-a-crud-app-spring-boot-neon-postgres", // 2024-07-26
        "pass-the-azure-ai-engineer-associate-certification-ai-102", // 2024-09-10
        // END: 2024azure
        "host-llms-locally-in-docker-on-azure", // 2025-03-27
        "deploy-a-restful-web-service-on-microsoft-azure-app-service", // 2025-03-29
        LOAD_BALANCING_WITH_AZURE_APPLICATION_GATEWAY_AND_AZURE_LOAD_BALANCER, // 2025-05-15
        "serverless-and-microservices-with-c-and-azure", // 2025-10-30
        // END: 2025azure
        "cloud-native-development-with-azure-devops-ci-cd-pipelines-in-enterprise-net-applications", // 2026-03-28
        "how-to-organize-and-maintain-azure-repositories-at-scale", // 2026-06-23
        "how-to-manage-secrets-securely-with-azure-key-vault-in-node-js", // 2026-07-20
        "pass-the-microsoft-azure-ai-fundamentals-ai-901-certification-exam", // 2026-11-25
        // END: 2026azure
        // END: azure
      ]], [
      "gcp", [
        "build-a-rag-chatbot-agent-cloud-google-sheets", // 2024-06-26
        "prepare-for-and-pass-the-google-cloud-digital-leader-certification-exam", // 2024-10-25
        "learn-continuous-integration-delivery-and-deployment", // 2024-12-06
        // END: 2024gcp
        "beginners-guide-to-cloud-data-analytics", // 2025-06-17
        "beginners-guide-to-cloud-cybersecurity", // 2025-07-02
        "pass-the-google-cloud-associate-cloud-engineer-exam", // 2025-08-08
        "prepare-for-the-google-professional-cloud-architect-certification-exam-and-pass", // 2025-08-27
        "pass-the-google-generative-ai-leader-certification-exam", // 2025-10-13
        DEPLOY_YOUR_OWN_COCKROACH_DB_INSTANCE_ON_KUBERNETES_FULL_BOOK_FOR_DEVS, // 2025-11-26
        "how-to-reduce-latency-in-your-generative-ai-apps-with-gemini-and-cloud-run", // 2025-12-10
        // END: 2025gcp
        HOW_TO_GO_FROM_HELLO_WORLD_TO_BUILDING_REAL_WORLD_APPLICATIONS, // 2026-01-31
        "how-to-build-and-deploy-a-production-ready-whatsapp-bot", // 2026-02-21
        "how-to-build-a-voice-powered-ai-application-with-the-web-speech-api", // 2026-03-27
        "build-and-deploy-multi-architecture-docker-apps-on-google-cloud-using-arm-nodes", // 2026-04-13
        "how-to-create-a-gpu-optimized-machine-image-with-hashicorp-packer-on-gcp", // 2026-04-23
        "build-a-hybrid-cloud-platform-with-google-cloud-services-and-on-premise-k8s-infra", // 2026-05-29
        "firestore-data-modeling-guide-embedded-documents-vs-referencing-with-a-blog-case-study", // 2026-07-25
        HOW_TO_TEST_AI_FEATURES_IN_FLUTTER_FULL_HANDBOOK, // 2026-08-08
        "how-to-automate-flutter-releases-with-fastlane-and-github-actions", // 2026-08-12
        "how-firestore-structures-data-and-how-to-perform-crud-operations-with-it", // 2026-09-01
        "why-you-should-never-embed-your-gemini-api-key-in-client-code-and-how-firebase-ai-logic-fixes-it", // 2026-09-20
        HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK, // 2026-10-17
        // END: 2026gcp
        // END: gcp
      ]], [
      "netlify", [
        "how-to-deploy-your-front-end-app", // 2021-01-09
        // END: 2021netlify
        "how-to-build-a-website-from-scratch-start-to-finish-walkthrough", // 2025-04-29
        // END: 2025netlify
        "how-to-build-high-ranking-seo-landing-page", // 2026-05-06
        // END: 2026netlify
        // END: netlify
      ]], [
      "cloudflare", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        "build-secure-ssr-authentication-with-supabase-astro-and-cloudflare-turnstile", // 2025-06-21
        // END: 2025cloudflare
        "how-to-build-an-embeddable-ai-chatbot-widget-with-cloudflare-workers", // 2026-01-06
        "how-to-turn-your-favorite-blogs-into-personal-podcast", // 2026-01-22
        "how-to-build-a-headless-wordpress-frontend-with-astro-ssr-on-cloudflare-pages", // 2026-04-21
        "how-to-deploy-a-full-stack-next-js-app-on-cloudflare-workers-with-github-actions-ci-cd", // 2026-04-29
        "how-to-build-a-zero-cost-personal-project-with-php-wasmer-and-cloudflare", // 2026-07-02
        "learn-how-to-deploy-secure-and-automate-full-stack-web-apps", // 2026-09-17
        "deploy-genkit-apps-on-cloudflare-workers", // 2026-12-04
        // END: 2026cloudflare
        // END: cloudflare
      ]], [
      "vercel", [
        "how-to-build-a-jamstack-site-with-next-js-and-vercel-jamstack-handbook", // 2020-09-18
        // END: 2020vercel
        "how-to-deploy-your-project-on-vercel", // 2024-10-26
        // END: 2024vercel
        "deploy-to-vercel-with-github-actions", // 2025-06-11  
        "top-hosting-platforms-for-indie-hackers", // 2025-06-26
        "how-to-set-up-a-ci-cd-pipeline-with-husky-and-github-actions", // 2024-07-15
        // END: 2025vercel
        HOW_TO_BUILD_AN_AI_POWERED_RAG_SEARCH_APPLICATION_WITH_NEXTJS_SUPABASE_AND_OPENAI, // 2026-01-28
        "top-heroku-alternatives-for-deployment", // 2026-02-12
        "build-an-e-commerce-web-app-with-paystack-nextjs-supabase", // 2026-03-19
        "build-an-ai-agent-in-telegram-with-vercel-cursor-composio", // 2026-06-26
        "how-to-build-an-ai-chatbot-with-gemini-and-vercel-serverless-functions", // 2026-09-08
        "how-to-build-an-ai-chat-app-interface-with-the-ai-sdk", // 2026-09-12
        // END: 2026vercel
        // END: vercel
      ]], [
      "sevalla", [
        "how-to-deploy-a-nextjs-api-to-production-using-sevalla", // 2025-08-02
        "how-to-deploy-a-nextjs-api-with-postgresql-and-sevalla", // 2025-08-18
        "build-and-deploy-an-image-hosting-service-on-sevalla", // 2025-09-26
        "how-to-containerize-and-deploy-your-nodejs-applications", // 2025-10-10
        "how-to-turn-websites-into-llm-ready-data-using-firecrawl", // 2025-10-23
        "how-to-build-your-own-mcp-server-with-python", // 2025-10-31
        "a-beginners-guide-to-automation-with-n8n", // 2025-11-04
        "how-to-set-up-your-own-google-analytics-alternative-using-umami", // 2025-11-12
        "how-to-get-started-with-pocketbase-build-a-lightweight-backend-in-minutes", // 2025-11-15
        "how-to-build-an-ai-driven-search-experience-using-meilisearch", // 2025-11-27
        "how-to-build-no-code-ai-workflows-using-activepieces", // 2025-12-06
        // END: 2025sevalla
        "build-ai-agent-with-langchain-fastapi-and-sevalla", // 2026-01-09
        "build-and-deploy-blog-to-audio-openai", // 2026-01-14
        "how-to-build-and-deploy-a-loganalyzer-agent-using-langchain", // 2026-02-05
        "how-to-dockerize-your-application-and-deploy-it", // 2026-02-06
        "top-heroku-alternatives-for-deployment", // 2026-02-12
        "deploy-ai-generated-code-using-paas", // 2026-03-06
        "how-to-deploy-your-own-24x7-ai-agent-using-openclaw", // 2026-03-17
        "how-to-build-ai-agents-that-can-control-cloud-infrastructure", // 2026-04-01
        "how-to-get-started-with-terraform", // 2026-04-16
        "from-metrics-to-meaning-how-paas-helps-developers-understand-production", // 2026-04-24
        "my-team-s-experience-moving-from-aws-to-a-paas", // 2026-07-01
        // END: 2026sevalla
        // END: sevalla
      ]], [
      "fly", [
        "top-hosting-platforms-for-indie-hackers", // 2025-06-26
        // END: 2025fly
        "top-heroku-alternatives-for-deployment", // 2026-02-12
        HOW_TO_BUILD_AND_SHIP_PRODUCTION_REST_APIS_WITH_DART_AND_SHELF, // 2026-06-01
        "how-to-build-production-grade-rest-apis-with-dart-and-serverpod", // 2026-06-03
        HOW_TO_BUILD_PRODUCTION_GRADE_REST_APIS_WITH_DART_AND_DART_FROG, // 2026-06-12
        // END: 2026fly
        // END: fly
      ]], [
      "ansible", [
        "how-to-build-a-local-devops-homelab-with-docker-kubernetes-and-ansible", // 2026-04-14
        // END: 2026ansible
        // END: ansible
      ]], [
      "packer", [
        "how-to-create-a-gpu-optimized-machine-image-with-hashicorp-packer-on-gcp", // 2026-04-23
        // END: 2026packer
        // END: packer
      ]], [
      "heroku", [
        "top-hosting-platforms-for-indie-hackers", // 2025-06-26
        // END: 2025heroku
        "top-heroku-alternatives-for-deployment", // 2026-02-12
        "the-heroku-nostalgia-trap-why-easy-deploys-arent-the-only-answer", // 2026-07-07
        // END: 2026heroku
        // END: heroku
      ]], [
      "hostinger", [
        "top-hosting-platforms-for-indie-hackers", // 2025-06-26
        // END: 2025hostinger
        "build-a-production-ready-pipeline-with-docker-cicd-and-hostinger", // 2026-02-12
        // END: 2026hostinger
        // END: hostinger
      ]], [
      "railway", [
        "top-hosting-platforms-for-indie-hackers", // 2025-06-26
        // END: 2025railway
        // END: railway
      ]], [
      "render", [
        "how-to-deploy-websites-and-applications", // 2023-08-09
        // END: 2023render
        // END: 2024render
        // END: 2025render
        "top-heroku-alternatives-for-deployment", // 2026-02-12
        // END: 2026render
        // END: render
      ]], [
      "clerk", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 2025clerk
        // END: clerk
      ]], [
      "convex", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 2025convex
        // END: convex
      ]], [
      "8base", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 20258base
        // END: 8base
      ]], [
      "backendless", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 2025backendless
        // END: backendless
      ]], [
      "appwrite", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 2025appwrite
        // END: appwrite
      ]], [
      "nhost", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 2025nhost
        // END: nhost
      ]], [
      "back4app", [
        "backend-as-a-service-beginners-guide", // 2025-02-17
        // END: 2025back4app
        // END: back4app
      ]], [
      "terraform", [
        "comparing-iac-tools-aws-cdk-cloudformation-terraform", // 2024-06-03
        // END: 2024terraform
        "a-beginners-guide-to-terraform-infrastructure-as-code-in-practice", // 2025-01-04
        "automate-alert-provisioning-with-the-signoz-terraform-provider", // 2025-03-18
        HOW_TO_BUILD_A_PRODUCTION_READY_DEVOPS_PIPELINE_WITH_FREE_TOOLS, // 2025-04-29
        // END: 2025terraform
        "how-to-get-started-with-terraform", // 2026-04-16
        "how-to-migrate-to-s3-native-state-locking-in-terraform", // 2026-05-08
        "how-to-use-bash-python-for-real-devops-automation-handbook-with-production-use-cases", // 2026-05-28
        "build-a-hybrid-cloud-platform-with-google-cloud-services-and-on-premise-k8s-infra", // 2026-05-29
        "the-2026-finops-roadmap-from-cost-blind-engineer-to-cloud-financial-manager", // 2026-06-16
        "how-to-organize-and-maintain-azure-repositories-at-scale", // 2026-06-23
        "how-enterprise-teams-manage-infrastructure-at-scale-with-terraform", // 2026-06-24
        "how-to-implement-hipaa-technical-safeguards-on-aws-full-handbook", // 2026-08-04
        "aws-cloud-cost-monitoring-alerting-and-optimization-a-guide-for-devs", // 2026-09-08
        "how-to-govern-ai-generated-infrastructure-with-policy-as-code-and-opa-full-handbook", // 2026-09-29
        HOW_TO_MIGRATE_AN_APPLICATION_FROM_AWS_TO_GKE_FULL_BOOK, // 2026-10-17
        "how-to-build-an-llm-traffic-aware-ai-inference-platform-on-kubernetes-with-prefix-cache-aware-routing-and-openrouter-fallback", // 2026-12-05
        // END: 2026terraform
        // END: terraform
      ]], [
      "jenkins", [
        "how-to-automate-mobile-testing-strategies", // 2025-04-29
        ORACLE_ERP_TEST_AUTOMATION_GUIDE, // 2025-05-01
        HOW_TO_DEBUG_CICD_PIPELINES_HANDBOOK, // 2025-06-17
        // END: 2025jenkins
        "ci-cd-in-production-with-jenkins", // 2026-03-12
        "build-production-ready-ci-cd-pipeline-for-monorepo-based-microservices-system", // 2026-04-24
        // END: 2026jenkins
        // END: jenkins
      ]], [
      "travis-ci", [
        "learn-how-to-automate-deployment-on-github-pages-with-travis-ci", // 2019-06-22
        // END: 2019travis-ci
        // END: travis-ci
      ]], [
      "argo", [
        "how-to-implement-gitops-on-kubernetes-using-argo-cd", // 2026-03-18
        "how-to-build-an-internal-developer-platform-a-complete-guide-to-backstage-argocd-and-crossplane", // 2026-07-18
        // END: 2026argo
        // END: argo
      ]], [
      "appium", [
        "how-to-automate-mobile-testing-strategies", // 2025-04-29
        // END: 2025appium
        // END: appium
      ]], [
      "sonarqube", [
        "how-to-improve-your-code-quality-with-sonarqube", // 2025-05-03
        // END: 2025sonarqube
        // END: sonarqube
      ]], [
      "nginx", [
        "how-attackers-steal-data-from-websites-and-how-to-stop-them", // 2025-06-12
        // END: 2025nginx
        "learn-how-to-deploy-secure-and-automate-full-stack-web-apps", // 2026-09-17
        // END: 2026nginx
        // END: nginx
      ]], [
      "traefik", [
        "build-production-ready-ci-cd-pipeline-for-monorepo-based-microservices-system", // 2026-04-24
        "how-to-self-host-an-s3-compatible-object-store-with-minio-on-your-staging-server", // 2026-06-01
        // END: 2026traefik
        // END: traefik
      ]], [
      "opentelemetry", [
        "how-to-convert-prometheus-histogramsotlp-with-the-opentelemetry-collector", // 2026-08-22
        "how-opentelemetry-works", // 2026-09-04
        // END: 2026opentelemetry
        // END: opentelemetry
      ]], [
      "ngrok", [
        // END: 2025ngrok
        "top-ngrok-alternatives-tunneling-tools", // 2026-03-18
        HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
        // END: 2026ngrok
        // END: ngrok
      ]], [
      "dvc", [
        HOW_TO_BUILD_END_TO_END_MACHINE_LEARNING_LINEAGE, // 2025-10-16
        // END: 2025dvc
        // END: dvc
      ]], [
      "umami", [
        "how-to-set-up-your-own-google-analytics-alternative-using-umami", // 2025-11-12
        // END: 2025dvc
        // END: dvc
      ]], [
      "newrelic", [
        "how-to-build-an-automated-workload-model-for-peak-readiness", // 2026-07-28
        // END: 2026newrelic
        // END: newrelic
      ]], [
      "dynatrace", [
        "how-to-build-an-automated-workload-model-for-peak-readiness", // 2026-07-28
        // END: 2025dynatrace
        // END: dynatrace
      ]], [
      "security", [
        "crack-passwords-using-john-the-ripper-pentesting-tutorial", // 2022-11-18
        "principle-of-lease-privilege-meaning-cybersecurity", // 2022-12-01
        // END: 2022security
        // END: 2023security
        "how-suz-hinton-went-from-dev-to-white-hat-hacker-podcast-126", // 2024-05-31
        "how-to-improve-your-digital-security-and-privacy", // 2024-06-18
        "more-secure-authentication-from-passwords-to-passkeys", // 2024-07-11
        "getting-started-in-cybersecurity", // 2024-07-16
        "vm-data-protection-best-practices", // 2024-08-16
        "what-is-rate-limiting-web-apis", // 2024-09-04
        "what-is-cache-poisoning-and-how-to-avoid-it", // 2024-09-05
        "shodan-what-to-know-about-the-internets-most-dangerous-search-engine", // 2024-09-10
        "learn-how-to-secure-api-servers", // 2024-09-19
        "how-to-use-medusa-for-fast-multi-protocol-brute-force-attacks-security-tutorial", // 2024-10-02
        "the-power-of-wordlists-why-every-ethical-hacker-needs-one", // 2024-10-03
        "hack-your-first-machine-a-guide-for-aspiring-security-enthusiasts", // 2024-10-03
        "improve-hacking-skills-by-playing-wargames", // 2024-10-08
        "key-cybersecurity-concepts-for-career", // 2024-10-09
        "build-a-simple-secure-chat-system-with-netcat", // 2024-10-24
        "build-a-private-hacking-lab-with-virtualbox", // 2024-10-25
        "google-dorking-how-to-find-hidden-information-on-the-web", // 2024-10-26
        "tools-for-open-source-intelligence-gathering", // 2024-10-29
        "top-cybersecurity-certifications-for-devs", // 2024-11-01
        "how-to-reverse-engineer-a-website", // 2024-11-14
        "how-hackers-use-command-execution-to-break-into-systems", // 2024-11-27
        "how-to-use-wpscan-to-keep-your-wordpress-site-secure", // 2024-12-06
        // END: 2024security
        "how-to-discover-hidden-subdomains-as-an-ethical-hacker", // 2025-01-08
        "learn-metasploit-for-beginners", // 2025-01-22
        "keycloak-identity-and-access-management", // 2025-01-23
        "learn-the-basics-of-api-security", // 2025-01-31
        "beginners-guide-to-penetration-testing-cybersecurity", // 2025-02-08
        "ssh-authentication-with-github-under-the-hood", // 2025-02-13
        "how-to-exploit-the-eternalblue-vulnerability-on-windows", // 2025-03-14
        "why-security-audits-are-important", // 2025-03-20
        THE_CRYPTOGRAPHY_HANDBOOK_RSA_ALGORITHM, // 2025-04-03
        "use-wireshark-filters-to-analyze-network-traffic", // 2025-04-03
        "vulnerabilities-vs-exploits-for-ethical-hackers", // 2025-04-05
        "what-makes-code-vulnerable-and-how-to-fix-it", // 2025-04-22
        "how-to-automate-information-gathering-for-ethical-hackers-autorecon-tutorial", // 2025-04-25
        "how-hackers-exploit-web-applications-and-how-to-prevent-them", // 2025-05-13
        "how-cybercriminals-crack-your-passwords-and-how-to-stay-one-step-ahead", // 2025-05-19
        "how-attackers-target-travelers-and-how-to-defend-yourself", // 2025-05-29
        "why-public-wi-fi-is-dangerous-and-how-to-protect-yourself", // 2025-06-03
        "how-attackers-steal-data-from-websites-and-how-to-stop-them", // 2025-06-12
        "how-to-improve-your-phones-privacy", // 2025-06-14
        "how-to-choose-a-web-application-firewall-for-web-security", // 2025-06-22
        "beginners-guide-to-cloud-cybersecurity", // 2025-07-02
        "what-are-json-web-tokens-jwt", // 2025-07-08
        "learn-how-to-build-security-into-ai", // 2025-07-17
        "protect-github-repos-from-malicious-clones", // 2025-07-17
        "how-to-implement-zero-trust-authentication-in-your-web-apps", // 2025-08-07
        "learn-devsecops-and-api-security", // 2025-08-12
        "how-to-fix-cross-origin-errors", // 2025-10-01
        "how-to-use-strix-the-open-source-ai-agent-for-security-testing", // 2025-10-14
        "learn-cybersecurity-from-harvard-university", // 2025-10-31
        "top-cybersecurity-certifications-to-boost-your-career", // 2025-11-04
        "cryptography-for-beginners-full-python-course-sha-256-aes-rsa-passwords", // 2025-11-06
        "vpns-vs-proxies-what-are-the-differences", // 2025-11-08
        "reacts-critical-react2shell-vulnerability-what-you-should-know-and-how-to-upgrade-your-app", // 2025-12-11
        "what-firewalls-really-do-and-why-every-network-still-needs-them", // 2025-12-20
        // END: 2025security
        "how-does-extended-bluetooth-advertising-work-in-aosp", // 2026-01-28
        "penetration-testing-services-vs-automated-platforms-what-is-better", // 2026-03-17
        "shadow-ai-explained-why-employees-are-using-ai-behind-your-back", // 2026-04-17
        "apply-stride-threat-modeling-and-sonarqube-analysis-for-secure-software-development", // 2026-04-28
        "how-to-protect-your-privacy-online-in-2026", // 2026-05-20
        "how-i-became-brazils-first-visually-impaired-cybersecurity-graduate", // 2026-06-26
        "the-cloud-pentesting-problem-why-traditional-security-models-stop-working-at-scale", // 2026-07-02
        "how-to-take-control-of-your-online-privacy", // 2026-07-06
        "the-hidden-engineering-behind-ai-products-what-devs-should-know", // 2026-07-07
        "how-to-implement-privacy-by-design-in-modern-apis", // 2026-08-04
        "the-hidden-risks-lurking-in-your-cloud-infrastructure", // 202-08-21
        "how-to-fix-a-leaked-api-key", // 2026-08-26
        "how-to-protect-your-privacy-while-browsing-the-web", // 2026-09-02
        "how-ai-is-breaking-traditional-patch-management", // 2026-09-05
        "how-ai-is-changing-malware-detection", // 2026-09-12
        "catch-security-vulnerabilities-code-pull-requests", // 2026-09-15
        "how-orms-still-let-sql-injection-through-and-how-to-close-the-gaps", // 2026-09-29
        "engineering-anatomy-of-api-vulnerabilities-owasp-api-security-top-10", // 2026-10-05
        "api-authentication-authorization-mechanisms-trade-offs-and-failure-modes", // 2026-10-05
        "how-to-encrypt-pii-in-data-pipelines-while-keeping-it-searchable", // 2026-10-06
        "secure-your-ai-agents-free-model-context-protocol-mcp-security-course", // 2026-10-30
        "learn-real-world-penetration-testing-hands-on-ethical-hacking-crash-course", // 2026-10-30
        "captcha-farm-attack", // 2026-11-05
        "how-phishing-attacks-work", // 2026-11-25
        "learn-cybersecurity-for-back-end-developers", // 2026-12-02
        "social-engineering-attacks-developers", // 2026-12-02
        "dmarc-rfc-9989-changes", // 2026-12-07
        "what-happens-when-rsa-encryption-actually-breaks", // 2026-12-17
        // END: 2026security
        // END: security
      ]], [
      "security-jwt", [
        // END: 2023security-jwt
        "how-to-create-a-rest-api-without-a-server", // 2024-05-20
        "how-to-add-jwt-based-authentication-in-nest-js", // 2024-07-31
        // END: 2024security-jwt
        "the-json-web-token-handbook-learn-to-use-jwts-for-web-authentication", // 2025-10-09
        "how-to-build-a-secure-authentication-system-with-jwt-and-refresh-tokens", // 2025-11-26
        // END: 2025security-jwt
        "how-to-build-a-scoped-note-taking-api-with-django-rest-framework-and-simplejwt", // 2026-05-06
        "role-based-access-control-nodejs-rest-api-jwt", // 2026-07-09
        "how-to-fix-common-web-application-security-vulnerabilities-in-node-js", // 2026-07-16
        "oauth-2-0-guide-for-backend-developers", // 2026-07-29
        CSRF_FROM_SCRATCH_BROWSER_MECHANICS_ATTACKS_AND_SPRING_SECURITY_IMPLEMENTATION_HANDBOOK, // 2026-08-07
        "multi-layered-security-in-aspnet-core", /// 2026-12-19
        SOCKET_IO_HANDBOOK_BUILD_SCALABLE_REAL_TIME_SYSTEMS_WITH_NODE_JS, // 2026-12-19
        // END: 2026security-jwt
        // END: security-jwt
      ]], [
      "security-oauth", [
        // END: 2025security-oauth
        "oauth-2-course-for-beginners", // 2026-01-07
        "oauth-2-0-guide-for-backend-developers", // 2026-07-29
        CSRF_FROM_SCRATCH_BROWSER_MECHANICS_ATTACKS_AND_SPRING_SECURITY_IMPLEMENTATION_HANDBOOK, // 2026-08-07
        // END: 2026security-oauth
        // END: security-oauth
      ]], [
      "gatling", [
        "how-to-integrate-spring-boot-with-gatling", // 2024-07-08
        // END: 2024gatling
        // END: gatling
      ]], [
      "selenium", [
        EMPIRE_STATE_BUILDING_RUN_UP_ANALYSIS_WITH_PYTHON, // 2024-05-09
        "learn-java-testing-with-selenium", // 2024-08-27
        // END: 2024selenium
        // END: 2025selenium
        // END: selenium
      ]], [
      "jmeter", [
        "how-to-build-your-first-dynamic-performance-test-in-apache-jmeter", // 2025-10-29
        // END: 2025jmeter
        // END: jmeter
      ]], [
      "vim", [
        COMMAND_LINE_FOR_BEGINNERS, // 2022-04-06
        // END: 2022vim
        // END: 2023vim
        "mastering-vim-your-guide-to-efficient-text-editing", // 2024-06-24
        // END: 2024vim
        "how-to-use-the-vim-text-editor-intro-for-devs", // 2025-02-05
        // END: 2025vim
        // END: vim
      ]], [
      "nmap", [
        "hack-your-first-machine-a-guide-for-aspiring-security-enthusiasts", // 2024-10-03
        "useful-nmap-scripts-for-ethical-hackers", // 2024-11-08
        // END: 2024nmap
        "how-to-exploit-the-eternalblue-vulnerability-on-windows", // 2025-03-14
        // END: 2025nmap
        // END: nmap
      ]], [
      "metasploit", [
        "learn-metasploit-for-beginners", // 2025-01-22
        // END: 2025metasploit
        // END: metasploit
      ]], [
      "wireshark", [
        "use-wireshark-filters-to-analyze-network-traffic", // 2025-04-03
        // END: 2025wireshark
        // END: wireshark
      ]], [
      "figma", [
        "ui-ux-design-tutorial-from-zero-to-hero-with-wireframe-prototype-figma", // 2021-02-10
        // END: 2021figma
        // END: 2022figma
        // END: 2023figma
        // END: 2024figma
        "how-to-recreate-figma-components-in-penpot", // 2025-03-27
        "how-to-build-a-portfolio-website-using-figma-and-ai-tools", // 2025-11-18
        "figma-mcp-vs-kombai-frontend-clone-comparison", // 2025-12-09
        // END: 2025figma
        "how-to-create-and-use-checkboxes-in-figma", // 2026-03-28
        "learn-figma-for-ui-ux-design", // 2026-05-29
        // END: 2026figma
        // END: figma
      ]], [
      "penpot", [
        "how-to-recreate-figma-components-in-penpot", // 2025-03-27
        // END: 2025penpot
        // END: penpot
      ]], [
      "blender", [
        "creative-web-development-with-threejs-and-blender", // 2025-11-06
        "create-a-cute-room-portfolio-with-threejs-blender-javascript", // 2025-11-19
        // END: 2025blender
        // END: blender
      ]], [
      "xls", [
        "learn-the-top-excel-formulas-and-functions", // 2025-03-27
        "how-to-build-a-google-sheet-ai-agent", // 2025-09-26
        // END: 2025xls
        "how-to-insert-images-in-google-sheets", // 2026-06-25
        "learn-excel-formulas-and-functions", // 2026-09-02
        "ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent", // 2026-12-04
        // END: 2026xls
        // END: xls
      ]], [
      "discord", [
        "using-discord-with-a-screen-reader", // 2026-09-05
        // END: 2026discord
        // END: discord
      ]], [
      "data-science", [
        // END: 2020data-science
        "learn-sql-in-10-minutes", // 2021-11-24
        // END: 2021data-science
        // END: 2022data-science
        "learn-sql-full-course", // 2023-05-11
        A_BEGINNERS_GUIDE_TO_SQL, // 2023-09-05
        // END: 2023data-science
        "create-database-documentation-using-dbdocs-with-dbml", // 2024-10-15
        // END: 2024data-science
        "learn-relational-database-basics-key-concepts-for-beginners", // 2025-01-14
        "data-synchronization-for-edge-computing", // 2025-03-13
        "master-database-management-systems", // 2025-05-22
        "beginners-guide-to-cloud-data-analytics", // 2025-06-17
        "learn-databases-and-sql-from-harvard-university", // 2025-10-09
        "how-to-integrate-vector-search-in-columnar-storage", // 2025-11-13
        // END: 2025data-science
        "how-relational-database-constraints-work-and-why-theyre-important", // 2026-01-15
        "learn-relational-database-design", // 2026-01-28
        "how-to-build-an-open-source-data-lake-for-batch-ingestion", // 2026-04-16
        "gdpr-article-32-for-software-engineers-technical-controls-implementations-and-auditor-questions", // 2026-05-29
        "tech-giants-wearable-data-race", // 2026-05-30
        "firestore-data-modeling-guide-embedded-documents-vs-referencing-with-a-blog-case-study", // 2026-07-25
        "how-to-work-with-subqueries-in-sql", // 2026-08-18
        UNDERSTANDING_DATA_MANAGEMENT_WITH_A_REAL_WORLD_USE_CASE_BOOK, // 2026-08-26
        "learn-vector-databases-for-beginners-embeddings-similarity-search-chromadb", // 2026-11-04
        "build-a-data-lake-using-s3-glue-and-athena", // 2026-12-15
        // END: 2026data-science
        // END: data-science
      ]], [
      "mysql", [
        "object-relational-mapping-in-nodejs-with-sequelize-orm", // 2024-10-17
        // END: 2024mysql
        "build-a-google-calendar-clone-with-php-mysql-and-javascript", // 2025-07-04
        "learn-databases-and-sql-from-harvard-university", // 2025-10-09
        // END: 2025mysql
        "learn-sql-course-for-beginners-in-spanish", // 2026-03-26
        "how-to-scale-laravel-applications-for-high-traffic-production-systems", // 2026-06-12
        "how-to-build-a-production-ready-ai-agent-for-0-month-using-php-cpanel-and-gemini-flash", // 2026-08-14
        // END: 2026mysql
        // END: mysql
      ]], [
      "postgresql", [
        "how-to-setup-typeorm-datasource-nestjs-app", // 2024-04-25
        "postgresql-indexing-strategies", // 2023-05-12
        "full-stack-project-create-a-recipe-app-using-react-node-js", // 2023-10-20
        "how-to-run-postgres-in-kubernetes",  // 2024-05-08
        "how-to-create-database-migrations-in-go", // 2024-06-26
        "nextjs-clerk-neon-fullstack-development", // 2024-07-10
        "build-a-crud-app-spring-boot-neon-postgres", // 2024-07-26
        "build-an-invoice-saas-app-with-next-js-and-neon-postgres", // 2024-08-01
        "create-database-documentation-using-dbdocs-with-dbml", // 2024-10-15
        "create-a-full-stack-spotify-clone-with-flutter", // 2024-11-15
        // END: 2024postgresql
        "how-to-export-your-database-in-django", // 2025-04-22
        "how-to-use-postgresql-in-django", // 2025-04-22
        "deploy-fastapi-postgresql-app-on-render", // 2025-05-23
        HOW_TO_DESIGN_STRUCTURED_DATABASE_SYSTEMS_USING_SQL_FULL_BOOK, // 2025-08-14
        "how-to-deploy-a-nextjs-api-with-postgresql-and-sevalla", // 2025-08-18
        "learn-databases-and-sql-from-harvard-university", // 2025-10-09
        HOW_TO_BUILD_A_TO_DO_LIST_MCP_SERVER_USING_TYPESCRIPT, // 2025-10-23
        // END: 2025postgresql
        HOW_TO_BUILD_AN_AI_POWERED_RAG_SEARCH_APPLICATION_WITH_NEXTJS_SUPABASE_AND_OPENAI, // 2026-01-28
        "fdw-pushdown", // 2026-02-19
        HOW_TO_BUILD_MCP_SERVERS_FOR_YOUR_INTERNAL_DATA, // 2026-03-05
        "how-to-implement-the-outbox-pattern-in-go-and-postgresql", // 2026-03-20
        "build-a-bank-ledger-in-go-with-postgresql-using-the-double-entry-accounting-principle", // 2026-03-26
        "an-introduction-to-database-system-design", // 2026-03-26
        "learn-sql-course-for-beginners-in-spanish", // 2026-03-26
        "what-are-database-triggers-practical-intro-with-postgresql-examples", // 2026-03-28
        FULL_STACK_SAAS_TANSTACK_START_ELYSIA_NEON, // 2026-04-03
        "how-database-indexes-work-a-practical-guide-with-postgresql-examples", // 2026-04-17
        "how-to-use-postgresql-as-a-cache-queue-and-search-engine", // 2026-04-21
        "how-to-build-a-multi-tenant-saas-platform-with-next-js-express-and-prisma", // 2026-04-29
        SAAS_PAYMENT_FLOW_STRIPE_WEBHOOKS_EMAIL, // 2026-05-09
        "how-to-build-a-self-hosted-whatsapp-bot-with-n8n-and-waha", // 2026-05-11
        "how-to-build-a-postgresql-backed-job-queue-in-go", // 2026-06-10
        "how-to-schedule-jobs-in-postgresql-with-pg-cron", // 2026-06-18
        "how-to-build-rag-chatbot-nodejs-gemini-pgvector", // 2026-07-16
        "how-to-build-a-multi-tenant-saas-api-with-nodejs-rbac-and-audit-logging", // 2026-07-21
        "how-to-fix-the-dual-write-problem-in-node-js-with-the-outbox-pattern", // 2026-08-06
        "timescaledb-course-postgresql-for-time-series-data", // 2026-09-24
        "build-a-hybrid-search-engine-in-postgresql-bm25-vector-retrieval", // 2026-10-21
        "how-to-build-passkey-authentication-with-webauthn-next-js-and-nestjs", // 2026-10-28
        "how-to-automate-docker-image-creation-for-postgres-using-shell", // 2026-11-04
        "build-job-search-engine-postgresql-pgvector", // 2026-12-09
        // END: 2026postgresql
        // END: postgresql
      ]], [
      "mongodb", [
        "building-a-simple-crud-application-with-express-and-mongodb-63f80f3eb1cd", // 2016-01-26
        // END: 2016mongodb
        // END: 2017mongodb
        // END: 2018mongodb
        // END: 2019mongodb
        // END: 2020mongodb
        // END: 2021mongodb
        "how-to-start-using-mongodb", // 2022-07-26
        // END: 2022mongodb
        // END: 2023mongodb
        "php-arrays-how-to-rebuild-the-football-team-cards-with-php-and-mongodb", // 2024-06-18
        USING_ENTITY_FRAMEWORK_CORE_WITH_MONGODB, // 2024-07-29
        "how-to-add-jwt-based-authentication-in-nest-js", // 2024-07-31
        "get-mongodb-url-to-connect-to-a-nodejs-application", // 2024-08-13
        "integration-tests-using-testcontainers", // 2024-08-14
        "learn-the-mern-stack-by-building-a-store", // 2024-09-04
        "use-the-farm-stack-to-develop-full-stack-apps", // 2024-09-18
        "build-a-full-stack-book-store-app-using-react-node-mongodb", // 2024-10-16
        "api-crud-course-in-spanish-learn-nodejs-express-mongodb-and-authentication", // 2024-11-05
        "handle-mongodb-migrations-with-ts-migrate-mongoose", // 2024-11-27
        // END: 2024mongodb
        "how-to-write-tests-using-the-nodejs-test-runner-and-mongodb-memory-server", // 2025-02-14
        HOW_TO_BUILD_A_REPLIT_CLONE_WITH_SOCKETIO_MONACO_EDITOR_AND_COPILOTKIT, // 2025-02-21
        "build-an-ai-chat-application-with-the-mern-stack", // 2025-02-27
        "how-to-build-a-mern-stack-to-do-app", // 2025-03-05
        "code-a-full-stack-instagram-clone-with-laravel-and-mongodb", // 2025-04-02
        "learn-the-mern-stack-in-2025", // 2025-06-10
        HOW_TO_BUILD_PRODUCTION_READY_FULL_STACK_APPS_WITH_THE_MERN_STACK, // 2025-07-07
        HOW_TO_BUILD_A_TELEHEALTH_APP_USING_STREAM_VIDEO_AND_CHAT_SDK_IN_REACT, // 2025-07-19
        "how-to-use-mongodb-with-go", // 2025-07-31
        "building-an-ai-powered-e-commerce-chat-assistant-with-mongodb", // 2025-08-20
        "build-secure-web-applications-with-php-symfony-and-mongodb", // 2025-09-11
        "build-a-full-stack-movie-streaming-app-with-go-react-mongodb-openai", // 2025-10-02
        "the-json-web-token-handbook-learn-to-use-jwts-for-web-authentication", // 2025-10-09
        "intro-to-backend-web-development-nodejs-express-mongodb", // 2025-11-18
        HOW_TO_USE_TO_DOCKER_WITH_NODEJS_HANDBOOK, // 2025-11-19
        // END: 2025mongodb
        "how-to-deploy-mern-stack-notes-app-aws", // 2026-01-17
        "build-a-production-ready-pipeline-with-docker-cicd-and-hostinger", // 2026-02-12
        "build-professional-web-scrapers-that-actually-work", // 2026-05-30
        "how-to-build-a-flashcard-study-app-with-next-js-and-mongodb", // 2026-08-27
        "how-to-build-a-scholarship-research-mcp-server-with-node-js-express-and-mongodb", // 2026-09-05
        HOW_TO_BUILD_A_PRODUCTION_READY_AUTHENTICATION_AUTHORIZATION_SYSTEM_WITH_ANGULAR_AND_NESTJS, // 2026-11-30
        // END: 2026mongodb
        // END: mongodb
      ]], [
      "sqlite", [
        // END: 2019sqlite
        "how-to-create-an-analytics-dashboard-in-django-app", // 2020-02-12
        // END: 2020sqlite
        // END: 2021sqlite
        // END: 2022sqlite
        // END: 2023sqlite
        "how-to-work-with-sql-databases-in-go", // 2024-09-24
        WORK_WITH_SQLITE_IN_PYTHON_HANDBOOK, // 2024-10-02
        "learn-databases-in-depth", // 2024-10-10
        // END: 2024sqlite
        "how-to-export-your-database-in-django", // 2025-04-22
        "a-brief-introduction-to-sqlite", // 2025-09-19
        "learn-databases-and-sql-from-harvard-university", // 2025-10-09
        // END: 2025sqlite
        HOW_TO_BUILD_A_BASIC_DISCORD_BOT_WITH_PYTHON, // 2026-08-15
        "learn-agentic-coding-with-codex-ai-coding-agents", // 2026-11-11
        "schema-drift-vs-semantic-drift-in-data-pipelines", // 2026-11-13
        "how-to-use-sqlalchemy-orm-to-work-with-databases-in-python", // 2026-12-03
        // END: 2026sqlite
        // END: sqlite
      ]], [
      "mssql", [
        // END: 2024mssql
        // END: 2025mssql
        HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
        "optimize-enterprise-app-performance-with-t-sql-query-tuning-and-indexing-strategies", // 2026-07-21
        // END: 2026mssql
        // END: mssql
      ]], [
      "redis", [
        "build-a-real-time-multiplayer-tic-tac-toe-game-using-websockets-and-microservices", // 2024-11-16
        "build-rate-limiting-system-using-redis-and-lua", // 2024-11-20
        "build-a-scalable-url-shortener-with-distributed-caching-using-redis", // 2024-11-20
        "build-a-flexible-api-with-feature-flags-using-open-source-tools", // 2024-11-20
        // END: 2024redis
        "how-in-memory-caching-works-in-redis", // 2025-07-17
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "build-a-rate-limiter-with-redis-and-python", // 2025-10-04
        "how-to-persist-state-in-time-series-models-with-docker-and-redis", // 2025-10-09
        // END: 2025redis
        "how-to-scale-laravel-applications-for-high-traffic-production-systems", // 2026-06-12
        "how-to-build-a-deployment-checklist-that-actually-prevents-production-incidents", // 2026-09-10
        HOW_TO_BUILD_A_PRODUCTION_READY_AUTHENTICATION_AUTHORIZATION_SYSTEM_WITH_ANGULAR_AND_NESTJS, // 2026-11-30
        SOCKET_IO_HANDBOOK_BUILD_SCALABLE_REAL_TIME_SYSTEMS_WITH_NODE_JS, // 2026-12-19
        // END: 2026redis
        // END: redis
      ]], [
      "graphql", [
        "integrate-wordpress-with-nextjs", // 2024-10-02
        // END: 2024graphql
        "learn-api-fundamentals-and-architecture", // 2025-03-22
        "how-to-orchestrate-aws-lambda-with-graphql-and-apollo-connectors", // 2025-03-26
        "how-to-build-a-graphql-api-in-django", // 2025-04-16
        "an-animated-introduction-to-web-development-from-back-to-front", // 2025-06-26
        // END: 2025graphql
        HOW_TO_USE_GRAPHQL_IN_FLUTTER_A_HANDBOOK_FOR_DEVELOPERS, // 2026-04-06
        // END: 2026graphql
        // END: graphql
      ]], [
      "cockroach", [
        // END: 2024cockroach
        DEPLOY_YOUR_OWN_COCKROACH_DB_INSTANCE_ON_KUBERNETES_FULL_BOOK_FOR_DEVS, // 2025-11-26
        // END: 2025cockroach
        // END: cockroach
      ]], [
      "spark", [
        "pyspark-for-beginners", // 2024-06-26
        // END: 2024spark
        "how-to-read-and-write-deeply-partitioned-files-using-apache-spark", // 2025-09-01
        // END: 2025spark
        HOW_TO_OPTIMIZE_PYSPARK_JOBS_HANDBOOK, // 2026-02-06
        "how-to-build-an-open-source-data-lake-for-batch-ingestion", // 2026-04-16
        "how-to-standardize-healthcare-data-using-omop-cdm-and-pyspark", // 2026-12-02
        // END: 2026spark
        // END: spark
      ]], [
      "hive", [
        "how-to-build-an-open-source-data-lake-for-batch-ingestion", // 2026-04-16
        // END: 2026hive
        // END: hive
      ]], [
      "databricks", [
        "prepare-for-the-databricks-data-engineer-associate-certification-exam-and-pass", // 2025-09-19
        // END: 2025databricks
        "learn-mlops-with-mlflow-and-databricks", // 2026-03-05
        UNDERSTANDING_DATA_MANAGEMENT_WITH_A_REAL_WORLD_USE_CASE_BOOK, // 2026-08-26
        // END: 2026databricks
        // END: databricks
      ]], [
      "r", [
        "how-to-run-r-programs-directly-in-jupyter-notebook-locally", // 2024-10-03
        "how-to-build-a-weather-app-with-r-shiny", // 2024-12-10
        // END: 2024r
        "how-to-create-a-deepseek-r1-api-in-r-with-plumber", // 2025-02-21
        "web-scraping-with-rselenium-chrome-driver-and-rvest", // 2025-03-17
        BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R, // 2025-04-15
        "learn-r-programming-from-harvard-university", // 2025-12-03
        // END: 2025r
        "how-to-create-scatterplots-and-model-data-in-r", // 2026-01-05
        "how-to-create-boxplots-and-model-data-in-r", // 2026-01-16
        // END: 2026r
        // END: r
      ]], [
      "xcode", [
        "apple-code-signing-handbook", // 2025-06-11
        "how-to-submit-an-app-to-the-ios-app-store", // 2025-09-08
        // END: 2025xcode
        // END: xcode
      ]], [
      "vscode", [
        "diagrams-as-code-with-mermaid-github-and-vs-code", // 2023-09-07
        // END: 2023vscode
        "how-to-deploy-node-js-app-on-azure", // 2024-07-17
        // END: 2024vscode
        "how-to-connect-your-aws-ec2-instance-to-vs-code", // 2025-03-26
        "how-to-use-your-raspberry-pi-headlessly-with-vs-code-and-ssh", // 2025-05-27
        // END: 2025vscode
        "claude-code-full-course", // 2026-08-05
        // END: 2026vscode
        // END: vscode
      ]], [
      "xls", [
        "excel-vs-google-sheets-tables", // 2024-07-03
        "excel-for-data-visualization", // 2024-08-27
        "microsoft-excel-keyboard-shortcuts", // 2024-10-16
        // END: 2024xls
        // END: 2025xls
        // END: xls
      ]], [
      "ms365", [
        "pass-the-microsoft-365-certified-fundamentals-ms-900-exam", // 2024-09-26
        // END: 2024ms365
        // END: 2025ms365
        // END: ms365
      ]], [
      "google-drive", [
        "excel-vs-google-sheets-tables", // 2024-07-03
        "merge-multiple-google-docs-with-apps-script-or-google-docs-api", // 2024-10-30
        "learn-google-sheets-course-for-beginners", // 2024-12-04
        // END: 2024google-drive
        "how-to-build-a-google-sheet-ai-agent", // 2025-09-26
        // END: 2025google-drive
        "reclaim-your-time-master-automation-with-zapier", // 2026-04-21
        "ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent", // 2026-12-04
        // END: 2026google-drive
        // END: google-drive
      ]], [
      "davinci", [
        "master-video-editing-with-davinci-resolve", // 2024-08-20
        // END: 2024davinci
        // END: 2025davinci
        // END: davinci
      ]], [
      "flstudio", [
        "learn-music-production-with-fl-studio", // 2026-01-07
        // END: 2025flstudio
        // END: flstudio
      ]], [
      "chrome", [
        "how-to-build-an-advice-generator-chrome-extension-with-manifest-v3", // 2025-08-26
        "how-to-build-a-chrome-extension-using-javascript-and-manifest-v3", // 2025-10-29
        // END: 2025chrome
        "how-to-create-a-table-of-contents-for-your-article", // 2026-03-12
        "how-to-override-api-responses-and-headers-in-chrome-devtools", // 2026-03-27
        HOW_TO_DEVELOP_CHROME_EXTENSIONS_USING_PLASMO_HANDBOOK, // 2026-05-12
        HOW_TO_BUILD_AN_AI_POWERED_LOCAL_FIRST_CHROME_EXTENSION, // 2026-06-20
        "how-to-turn-performance-audits-into-ai-fix-prompts-with-a-devtools-extension", // 2026-06-23
        "how-to-stop-your-ai-coding-agent-from-writing-outdated-code-with-modern-web-guidance", // 2026-06-25
        "how-the-chrome-dino-game-works", // 2026-08-14
        "how-to-build-a-translator-with-chrome-s-built-in-ai", // 2026-11-17
        // END: 2026chrome
        // END: chrome
      ]], [
      "postman", [
        "how-to-use-postman-scripts", // 2025-09-08
        "intro-to-backend-web-development-nodejs-express-mongodb", // 2025-11-18
        // END: 2025postman
        // END: 2026postman
        // END: postman
      ]], [
      "notion", [
        // END: 2025notion
        "lean-notion-in-12-hours", // 2026-02-25
        "learn-notion-workers", // 2026-06-23
        // END: 2026notion
        // END: notion
      ]], [
      "obsedian", [
        // END: 2025obsedian
        "automate-your-sales-pipeline-with-claude-and-obsidian", // 2026-04-03
        // END: 2026obsedian
        // END: obsedian
      ]], [
      "system-design", [
        "develop-a-reusable-ecommerce-platform", // 2020-12-31
        // END: 2020system-design
        "an-introduction-to-software-architecture-patterns", // 2022-07-27
        // END: 2022system-design
        "rendering-patterns", // 2023-03-07
        // END: 2023system-design
        "minimum-viable-product-between-an-idea-and-the-product", // 2024-05-24
        "how-to-use-viewing-patterns-in-your-website-design", // 2024-06-12
        "auto-scaling-and-load-balancing", // 2024-06-17
        "best-practices-for-accessibility-in-web-development", // 2024-06-20
        "breakpoints-for-responsive-web-design", // 2024-06-24
        "learn-system-design-principles", // 2024-07-25
        "what-is-a-component-library-when-to-build-your-own", // 2024-08-13
        "how-to-effectively-manage-unique-identifiers-at-scale", // 2024-08-20
        "how-to-create-software-architecture-diagrams-using-the-c4-model", // 2024-08-21
        "design-first-vs-logic-first-approach", // 2024-08-29
        "how-to-design-and-develop-web-apis-essential-guidelines.md", // 2024-10-07
        "essential-secure-design-principles-for-developers", // 2024-10-10
        "how-cdns-improve-performance-in-front-end-projects", // 2024-10-15
        "how-to-perform-a-web-accessibility-audit", // 2024-10-19
        "how-to-maintain-soc-2-compliance", // 2024-10-16
        "understanding-modern-development-frameworks-guide-for-devs", // 2024-11-20
        "how-to-write-user-stories-for-beginners", // 2024-12-17
        // END: 2024system-design
        "cold-start-problem-in-recommender-systems", // 2025-02-26
        "learn-software-design-basics", // 2025-03-08
        "learn-api-fundamentals-and-architecture", // 2025-03-22
        "observability-in-cloud-native-applications", // 2025-03-26
        "how-ux-and-marketing-are-saying-the-same-things-differently", // 2025-04-25
        "how-to-write-good-api-docs", // 2025-05-03
        "how-microfrontends-work-iframes-to-module-federation", // 2025-05-30
        "how-to-boost-conversions-with-ux-focused-microcopy", // 2025-07-29
        HOW_TO_DESIGN_STRUCTURED_DATABASE_SYSTEMS_USING_SQL_FULL_BOOK, // 2025-08-14
        "learn-key-system-design-principles-behind-high-traffic-platforms-like-gaming-and-job-discovery", // 2025-08-21
        HOW_TO_BUILD_A_MACHINE_LEARNING_SYSTEM_ON_SERVERLESS_ARCHITECTURE, // 2025-08-27
        "how-to-design-accessible-browser-extensions", // 2025-09-10
        "extend-crud-operations-to-align-with-business-workflows", // 2025-09-11
        "why-front-end-developers-should-understand-uiux-design", // 2025-09-12
        "system-architecture-documentation-best-practices-and-tools", // 2025-11-12
        SYSTEM_DESIGN_PATTERNS_IN_ANDROID_BLUETOOTH_FULL_HANDBOOK, // 2025-11-14
        "a-game-developers-guide-to-understanding-screen-resolution", // 2025-11-19
        "how-embedded-analytics-makes-your-app-more-valuable", // 2025-12-09
        // END: 2025system-design
        "learn-relational-database-design", // 2026-01-28
        "automate-form-ux-audits-handbook", // 2026-03-20
        "an-introduction-to-database-system-design", // 2026-03-26
        "learn-software-system-design", // 2026-04-16
        "how-to-apply-academic-theories-to-human-centered-web-design-handbook", // 2026-05-09
        "how-captchas-affect-accessibility-problems-and-alternatives", // 2026-05-28
        "how-to-design-apis-for-ai-agents", // 2026-05-29
        "how-to-build-an-ai-support-agent-that-knows-when-not-to-answer-tickets", // 2026-06-01
        "how-to-optimize-enterprise-knowledge-graphs-for-scalable-digital-product-platforms", // 2026-06-09
        "how-large-scale-platforms-handle-millions-of-daily-transactions", // 2026-06-13
        "from-manufacturing-to-microservices-universal-lessons-about-reliability", // 2026-07-20
        "the-visitor-design-pattern-and-its-clean-operations-across-complex-object-structures", // 2026-08-07
        "how-to-build-more-accessible-websites-with-wcag-2-2", // 2026-08-19
        "chain-of-responsibility-design-pattern-decoupling-complex-business-rules", // 2026-08-22
        THE_SANITIZERS_HANDBOOK, // 2026-08-22
        "understanding-the-cap-theorem-consistency-availability-and-partition-tolerance-in-system-design", // 2026-09-02
        "accessibility-in-jetpack-compose-comprehensive-tutorial", // 2026-09-02
        "feature-modularization-in-flutter-combine-clean-architecture-and-domain-driven-design", // 2026-09-02
        "the-builder-design-pattern-a-better-approach-to-complex-object-construction", // 2026-09-03
        THE_DESIGN_PATTERNS_HANDBOOK_LEARN_POPULAR_DESIGN_PATTERNS_WITH_C_CODE_EXAMPLES, // 2026-09-08
        "how-to-implement-lego-architecture-in-flutter-handbook", // 2026-09-12
        "how-to-design-gifting-features-people-actually-use-evidence-from-58-apps", // 2026-09-14
        "how-to-use-nestjs-observe-an-observability-handbook-for-devs", // 2026-10-05
        "learn-how-to-design-software-systems-like-a-senior-engineer-in-our-new-course", // 2026-10-16
        "how-rate-limiting-works-token-bucket-leaky-bucket-and-sliding-window-explained", // 2026-12-16
        // END: 2026system-design
        // END: system-design
      ]], [
      "pm", [
        "what-is-trunk-based-development", // 2024-06-18
        // END: pm
      ]], [
      "ai", [
        "deep-learning-course-math-and-applications", // 2024-05-08
        "a-non-technical-introduction-to-generative-ai", // 2024-06-18
        "generative-ai-handbook", // 2024-06-21
        "create-an-ml-model-with-azure-machine-learning-designer", // 2024-06-25
        "build-a-rag-chatbot-agent-cloud-google-sheets", // 2024-06-26
        "knowledge-distillation-in-deep-learning-models", // 2024-07-09
        "how-to-build-a-quantum-ai-model", // 2024-07-24
        "how-to-build-an-interpretable-ai-deep-learning-model", // 2024-07-24
        "generative-models-for-data-augmentation", // 2024-07-26
        "prompt-engineering-basics", // 2024-07-29
        "how-to-build-an-ai-model-for-predicting-data-with-python", // 2024-08-08
        "how-to-future-proof-your-software-engineering-career-for-the-age-of-agi", // 2024-08-23
        "ai-chatbot-with-spring-react-docker", // 2024-09-23
        "tools-for-code-reuse", // 2024-09-25
        "end-to-end-machine-learning-course-project", // 2024-09-26
        "prepare-to-pass-the-aws-certified-ai-practitioner-certification", // 2024-10-10
        "understanding-modern-development-frameworks-guide-for-devs", // 2024-11-20
        "build-smarter-spring-boot-applications-with-spring-ai", // 2024-12-20
        // END: 2024ai
        NEXT_GEN_HEALTHCARE_WITH_AI_EPIGENETICS_AND_BIOENGINEERING, // 2025-02-05
        "shadow-ai-hidden-risks-and-challenges", // 2025-02-18G
        "data-loading-with-python-and-ai", // 2025-04-18
        "essential-machine-learning-concepts-animated", // 2025-04-23
        "learn-how-to-build-security-into-ai", // 2025-07-17
        "how-to-use-ai-effectively-in-your-dev-projects", // 2025-07-24
        AI_IN_FINANCE_HANDBOOK, // 2025-08-02
        "what-wordpress-development-looks-like-in-the-age-of-ai", // 2025-08-13
        "how-ai-is-changing-the-way-we-code", // 2025-08-15
        "how-to-enhance-images-with-neural-networks",  // 2025-09-04
        "machine-learning-vs-deep-learning-vs-generative-ai", // 2025-10-03
        "how-do-ai-agents-work", // 2025-10-24
        "how-to-prepare-for-technical-job-interviews-based-on-my-experience-landing-a-job", // 2025-12-25
        // END: 2025ai
        THE_MATH_BEHIND_ARTIFICIAL_INTELLIGENCE_BOOK, // 2026-01-07
        "neural-networks-explained-using-y-ax-b", // 2026-01-08
        "how-to-not-be-overwhelmed-by-ai", // 2026-01-09
        "ai-literacy-for-everybody", // 2026-03-27
        AI_IN_HEALTHCARE_HANDBOOK_INTELLIGENT_CARE_FROM_LAB_TO_CLINIC, // 2026-03-27
        "how-the-mixture-of-experts-architecture-works-in-ai-models", // 2026-04-08
        "shadow-ai-explained-why-employees-are-using-ai-behind-your-back", // 2026-04-17
        "why-chrome-os-is-the-ai-os", // 2026-04-18
        "the-new-definition-of-software-engineering-in-the-age-of-ai", // 2026-04-21
        "how-ai-changed-the-economics-of-writing-clean-code", // 2026-04-28
        "what-to-do-when-your-customer-is-an-ai-agent", // 2026-05-29
        "build-a-synthetic-dataset-for-ai-de-identification", // 2026-06-20
        "that-s-embarrassing-why-frontier-ai-still-makes-things-up-and-what-to-do-about-it", // 2026-07-21
        "how-to-test-conversational-ai-practical-guide-for-qa-engineers", // 2026-08-24
        "how-to-stop-letting-ai-agents-fake-their-own-tests", // 2026-08-27
        "how-ai-chips-are-made", // 2026-09-04
        "how-ai-is-breaking-traditional-patch-management", // 2026-09-05
        "how-ai-is-changing-malware-detection", // 2026-09-12
        "healthcare-ai-won-t-work-until-you-fix-your-data", // 2026-10-01
        "ai-email-deliverability-explained", // 2026-10-05
        "the-anatomy-of-an-ai-data-center", // 2026-10-16
        "ai-search-visibility", // 2026-10-30
        "ai-network-firewalls-for-enterprise-security-architecture", // 2026-11-24
        // END: 2026ai
        // END: ai
      ]], [
      "llm", [
        "automated-unit-testing-with-testgen-llm-and-cover-agent", // 2024-06-02
        "retrieval-augmented-generation-rag-handbook", // 2024-06-11
        "building-intelligent-apps-with-mistral-ai", // 2024-06-18
        "learn-rag-fundamentals-and-advanced-techniques", // 2024-08-01
        "a-beginners-guide-to-large-language-models", // 2024-08-15
        HOW_AI_AGENTS_CAN_SUPERCHARGE_LANGUAGE_MODELS_HANDBOOK, // 2024-09-10
        "how-to-start-building-projects-with-llms", // 2024-09-30
        "large-language-models-for-developers-and-businesses", // 2024-10-11
        "llm-powered-apps-langchain-vs-llamaindex-vs-nim", // 2024-10-22
        "learn-generative-ai-for-developers", // 2024-11-01
        "learn-the-foundations-of-machine-learning-and-artificial-intelligence", // 2024-11-08
        // END: 2024llm
        "learn-generative-ai-in-23-hours", // 2025-01-09
        "what-is-semantic-matching-find-words-in-a-document-using-nlp", // 2025-01-10
        "understanding-deep-learning-research-tutorial-theory-code-and-math", // 2025-01-16
        "how-to-use-langbase-memory-agents", // 2025-01-18
        "build-a-semantic-book-recommender-using-an-llm-and-python", // 2025-01-28
        "ai-engineering-roadmap", // 2025-02-07
        "learn-linear-algebra-for-machine-learning", // 2025-02-27
        "learn-machine-learning-concepts-plus-generative-ai", // 2025-03-06
        "how-to-write-effective-prompts-for-ai-agents-using-langbase", // 2025-03-20
        "host-llms-locally-in-docker-on-azure", // 2025-03-27
        "train-your-own-llm", // 2025-04-11
        "build-autonomous-agents-using-prompt-chaining-with-ai-primitives", // 2025-04-22
        "free-genai-65-hour-bootcamp", // 2025-05-09
        "make-it-operations-more-efficient-with-aiops", // 2025-05-10
        "build-your-own-vit-model-from-scratch", // 2025-05-28
        "the-agentic-ai-handbook", // 2025-05-28
        THE_OPEN_SOURCE_LLM_AGENT_HANDBOOK, // 2025-06-03
        "learn-the-evolution-of-the-transformer-architecture-used-in-llms", // 2025-06-26
        "how-to-vibe-code-with-help-from-n8n", // 2025-07-09
        "how-ai-agents-remember-things-vector-stores-in-llm-memory", // 2025-07-17
        "implement-vgg-from-scratch-with-pytorch-deep-learning-theory", // 2025-07-22
        "extract-insights-from-text-using-named-entity-recognition", // 2025-08-01
        "deep-reinforcement-learning-in-natural-language-understanding", // 2025-08-16
        "how-to-fine-tune-large-language-models", // 2025-09-04
        "how-transformer-models-work-for-language-processing", // 2025-09-13
        "how-does-cosine-similarity-work", // 2025-09-18
        "build-a-multimodal-translator-for-accessible-education", // 2025-09-18
        "code-an-llm-from-scratch-theory-to-rlhf", // 2025-09-23
        "build-an-enterprise-grade-ai-project", // 2025-09-25
        "how-llms-work-under-the-hood", // 2025-10-02
        "the-history-of-deep-learning-vision-architectures", // 2025-10-09
        "react-project-tutorial-build-an-ai-code-explainer", // 2025-10-09
        "machine-learning-tutorial-how-to-program-without-creating-your-own-algorithms", // 2025-10-10
        "integrate-ai-into-your-terminal-using-opencode", // 2025-10-10
        "pass-the-google-generative-ai-leader-certification-exam", // 2025-10-13
        "how-to-build-a-voice-ai-agent-using-open-source-tools", // 2025-10-22
        "private-voice-assistant-using-open-source-tools", // 2025-11-06
        "choose-the-right-llm-for-your-projects-benchmarking-guide", // 2025-11-08
        "how-to-compress-your-prompts-and-reduce-llm-costs", // 2025-11-19
        HOW_TO_USE_NLP_TECHNIQUES_AND_TOOLS_IN_YOUR_PROJECTS_FULL_HANDBOOK, // 2025-11-22
        "become-an-ai-researcher", // 2025-12-05
        "how-to-test-and-improve-ai-applications-with-an-evaluation-flywheel", // 2025-12-22
        "build-a-support-agent-with-vercel-ai-sdk", // 2025-12-24
        // END: 2025llm
        "how-to-build-an-embeddable-ai-chatbot-widget-with-cloudflare-workers", // 2026-01-06
        "qwen-vs-gpt-vs-gemini-which-should-you-use", // 2026-01-09
        "how-to-choose-the-best-gpu-for-your-ai-workloads", // 2026-01-16
        "how-to-build-ai-agents-that-remember-user-preferences-without-breaking-context", // 2026-02-12
        "how-to-build-a-real-time-public-speaking-and-presentation-coach", // 2026-02-12
        "lean-notion-in-12-hours", // 2026-02-25
        "how-to-guide-ai-with-rules-and-tests", // 2026-02-25
        "serverless-rag-pipeline-on-aws", // 2026-02-25
        "pass-the-nvidia-certified-associate-ai-infrastructure-and-operations-certification-exam", // 2026-03-05
        "deploy-ai-generated-code-using-paas", // 2026-03-06
        "learn-how-to-fine-tune-llms-in-12-hours", // 2026-03-12
        "how-to-build-an-autonomous-ai-agent-with-n8n-and-decapod", // 2026-03-12
        "build-end-to-end-llm-observability-in-fastapi-with-opentelemetry", // 2026-03-14
        "how-to-test-a-complex-full-stack-app-manual-vs-ai-assisted-testing", // 2026-03-17
        BUILD_END_TO_END_ML_PLATFORM_LOCALLY_FROM_EXPERIMENT_TRACKING_TO_CICD, // 2026-03-18// END: 2026github
        "how-to-use-mlflow-to-manage-your-machine-learning-lifecycle", // 2026-03-24
        "how-to-build-a-voice-powered-ai-application-with-the-web-speech-api", // 2026-03-27
        "how-to-build-reliable-ai-systems", // 2026-04-10
        THE_AI_GOVERNANCE_HANDBOOK_BUILD_RESPONSIBLE_AI_SYSTEMS, // 2026-04-14
        "how-to-build-a-self-learning-rag-system-with-knowledge-reflection", // 2026-04-25
        HOW_TO_BUILD_YOUR_OWN_LANGUAGE_SPECIFIC_LLM_HANDBOOK, // 2026-04-25
        "product-experimentation-with-propensity-scores-causal-inference-for-llm-based-features-in-python", // 2026-05-01
        "gen-ai-product-experimentation-with-regression-discontinuity-design", // 2026-05-08
        "product-experimentation-with-synthetic-control-causal-inference-for-global-llm-rollouts-in-python", // 2026-05-12
        "build-ai-image-de-identification-for-clinical-research", // 2026-05-23
        "cluster-randomization-for-llm-based-tools-in-python", // 2026-05-23
        "how-to-design-apis-for-ai-agents", // 2026-05-29
        "stop-trusting-ai-code-blindly-a-react-code-refactoring-case-study", // 2026-06-04
        "how-to-run-an-llm-locally-on-your-mobile-phone-with-qvac-and-expo", // 2026-06-04
        "technical-design-decisions-educational-app-llms", // 2026-06-04
        "how-to-preprocess-medical-images-for-machine-learning", // 2026-06-05
        "how-to-build-a-production-architecture-for-small-language-model-fleets", // 2026-06-18
        "how-to-handle-small-context-window-limits-in-rag-systems", // 2026-06-18
        "how-to-build-an-offline-ai-image-generator-in-node-js-with-qvac-and-socket-io", // 2026-06-1
        "how-to-turn-performance-audits-into-ai-fix-prompts-with-a-devtools-extension", // 2026-06-23
        "what-to-do-when-reflection-won-t-fix-your-ai-agent-s-output", // 2026-06-23
        "learn-notion-workers", // 2026-06-23
        "how-to-build-a-durable-autoscaling-ai-agent-with-temporal-composio-keda-and-kubernetes", // 2026-06-24
        "how-to-teach-a-small-llm-to-suggest-k12-creative-project-ideas", // 2026-06-24
        "how-to-build-production-grade-ai-guardrails-for-enterprise-applications-a-practical-guide", // 2026-06-25
        "scaling-your-ai-models-with-micro-ddp", // 2026-06-26
        "top-ai-productivity-tools-for-developers-and-professionals", // 2026-07-04
        "the-hidden-engineering-behind-ai-products-what-devs-should-know", // 2026-07-07
        "uplift-modeling-for-personalized-ai-rollouts-in-python", // 2026-07-10
        "how-to-integrate-ai-agents-in-net-environments-for-faster-development", // 2026-07-13
        "cnns-rnns-and-transformers-explained-a-mental-model-for-key-deep-learning-concepts", // 2026-07-14
        "ai-paper-review-deep-unsupervised-learning-using-nonequilibrium-thermodynamics", // 2026-07-16
        "how-neural-machine-translation-works-build-your-own-translation-app-with-react-native-and-qvac", // 2026-07-18
        "how-to-use-apple-s-foundation-models-in-a-web-app-with-a-macos-companion", // 2026-07-21
        "relaxation-and-its-role-in-vision-the-1977-phd-thesis-that-helped-shape-modern-ai-research", // 2026-07-22
        "how-to-evaluate-ai-code-quality-a-practical-guide-for-engineers", // 2026-07-23
        "how-to-train-a-tumor-segmentation-model-on-ultrasound-data-with-monai", // 2026-07-23
        "what-is-hyde-how-to-improve-rag-with-hypothetical-documents", // 2026-07-23
        "how-to-run-an-ai-extractability-audit", // 2026-07-23
        "counterfactual-meta-learners-for-llm-prompt-decisions", // 2026-07-24
        "prompt-vs-loop-engineering-a-guide-for-developers", // 2026-07-29
        "instrumental-variables-for-llm-routing-in-python", // 2026-07-29
        "what-is-agentic-ai-from-chatbot-to-co-worker", // 2026-08-01
        "how-to-customize-an-llm-for-ai-agents-using-sft-and-qlora", // 2026-08-07
        HOW_TO_TEST_AI_FEATURES_IN_FLUTTER_FULL_HANDBOOK, // 2026-08-08
        "flutter-frontend-systems-design-how-to-think-like-a-senior-engineer-in-the-ai-age", // 2026-08-10
        "doubly-robust-estimation-for-llm-product-experiments", // 2026-08-11
        "python-for-mechanical-engineering", // 2026-08-13
        "building-agents-with-pydantic-ai", // 2026-08-14
        "modernize-legacy-applications-with-ai", // 2026-08-14
        HOW_TO_BUILD_A_BASIC_DISCORD_BOT_WITH_PYTHON, // 2026-08-15
        "learn-system-design-for-ai-agents-build-a-production-ready-multi-agent-pr-reviewer", // 2026-08-20
        "understand-a-legacy-codebase-with-ai", // 2026-08-22
        "the-paper-that-created-modern-ai-the-story-behind-the-transformer", // 2026-08-27
        "build-ai-agents-apis-and-full-stack-apps-with-meta-muse-code-muse-spark", // 2026-08-2
        "how-to-get-reliable-structured-data-out-of-an-llm", // 2026-08-28
        "from-mixtral-to-kimi-k3-how-mixture-of-experts-models-evolved", // 2026-08-28
        "characterization-tests-before-refactoring-legacy-code", // 2026-08-31
        "learn-the-ai-sdlc-the-complete-guide-to-building-agent-skills", // 2026-08-31
        "how-ai-receptionists-work-the-architecture-behind-ai-phone-agents", // 2026-09-05
        "refactor-legacy-application-before-migration", // 2026-09-08
        "how-to-use-lovable-responsibly", // 2026-09-11
        "differential-testing-legacy-migration", // 2026-09-15
        "hands-on-evolution-of-deep-learning-geoffrey-hinton-s-ai-legacy", // 2026-09-18
        "migrate-legacy-monolith-incrementally", // 2026-09-18
        "how-ai-coding-assistants-can-help-you-debug-without-writing-the-code-for-you", // 2026-09-19
        "how-to-govern-ai-generated-infrastructure-with-policy-as-code-and-opa-full-handbook", // 2026-09-29
        "separate-operational-intent-from-executor", // 2026-10-04
        "how-to-break-the-ai-coding-agent-fix-loop", // 2026-10-05
        "build-and-train-a-25m-parameter-llm-from-scratch-on-your-cpu", // 2026-10-08
        AGENTIC_AI_RELIABILITY_BOOK_BUILD_A_TESTING_HARNESS, // 2026-10-17
        "how-to-build-a-website-user-interface-faster-using-ai-prompts", // 2026-10-19
        "detect-operational-drift-before-incident", // 2026-10-19
        "how-neural-networks-work-why-straight-lines-aren-t-enough", // 2026-10-21
        "what-is-model-distillation-a-guide-for-developers", // 2026-10-22
        "learn-vector-databases-for-beginners-embeddings-similarity-search-chromadb", // 2026-11-04
        "learn-agentic-coding-with-codex-ai-coding-agents", // 2026-11-11
        "how-to-build-a-translator-with-chrome-s-built-in-ai", // 2026-11-17
        "build-nlp-pipeline-python-therapy-notes", // 2026-11-17
        "how-to-standardize-mlops-reporting-and-evaluation-using-an-open-source-python-package", // 2026-11-2
        "pass-the-microsoft-azure-ai-fundamentals-ai-901-certification-exam", // 2026-11-25
        "the-math-behind-using-lora-to-fine-tune-llms", // 2026-12-03
        "ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent", // 2026-12-04
        "how-to-build-an-llm-traffic-aware-ai-inference-platform-on-kubernetes-with-prefix-cache-aware-routing-and-openrouter-fallback", // 2026-12-05
        "how-to-debug-scroll-driven-animations-with-chrome-devtools-ai-assistance", // 2206-12-09
        "how-to-manage-context-for-long-running-ai-agents", // 2026-12-09
        "build-ai-agents-from-scratch-with-javascript", // 2026-12-10
        "weight-space-programming-explained", // 2026-12-12
        // END: 2026llm
        // END: llm
      ]], [
      "openai", [
        "how-to-use-gpt-to-analyze-large-datasets", // 2024-08-28
        "master-multimodal-data-analysis-with-llms-and-python", // 2024-09-04
        "make-llms-better-at-math-with-ai-agents", // 2024-12-19
        // END: 2024openai
        AI_IN_AGRICULTURE_BOOK, // 2025-01-15
        "build-an-ai-chat-application-with-the-mern-stack", // 2025-02-27
        "how-to-build-rag-ai-agents-with-typescript", // 2025-04-16
        "build-ai-accessibility-tools-with-python", // 2025-09-01
        "build-smart-expense-tracker-with-python-and-llms", // 2025-09-09
        "prompt-engineering-cheat-sheet-for-gpt-5", // 2025-09-12
        "build-a-full-stack-movie-streaming-app-with-go-react-mongodb-openai", // 2025-10-02
        "how-to-build-an-ai-driven-search-experience-using-meilisearch", // 2025-11-27
        // END: 2025openai
        "qwen-vs-gpt-vs-gemini-which-should-you-use", // 2026-01-09
        "build-and-deploy-blog-to-audio-openai", // 2026-01-14
        HOW_TO_BUILD_AN_AI_POWERED_RAG_SEARCH_APPLICATION_WITH_NEXTJS_SUPABASE_AND_OPENAI, // 2026-01-28
        "build-and-deploy-multi-agent-ai-with-python-and-docker", // 2026-02-24
        "learn-python-and-build-autonomous-agents", // 2026-02-27
        "protect-sensitive-data-with-local-llms", // 2026-03-05
        "build-rag-app-faiss-fastapi", // 2026-03-17
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        "gpt-5-4-vs-glm-5-is-open-source-finally-matching-proprietary-ai", // 2026-04-14
        "openai-codex-essentials-ai-assisted-agentic-development-course", // 2026-04-16
        "how-to-use-context-hub-chub-to-build-a-companion-relevance-engine", // 2026-04-18
        "build-automatic-knowledge-graph-php-json-ld", // 2026-04-22
        "ai-paper-review-improving-language-understanding-by-generative-pre-training-gpt-1", // 2026-05-07
        "the-rise-of-ai-agents-how-software-is-learning-to-act", // 2026-05-09
        THE_CODEX_HANDBOOK_A_PRACTICAL_GUIDE_TO_OPENAI_S_CODING_PLATFORM, // 2026-05-09
        "ai-paper-review-language-models-are-unsupervised-multitask-learners-gpt-2", // 2026-05-12
        "ai-paper-review-language-models-are-few-shot-learners-gpt-3", // 2026-05-19
        "ai-paper-review-gpt-4-technical-report", // 2026-05-28
        "ai-paper-review-training-language-models-to-follow-instructions-with-human-feedback-instructgpt", // 2026-06-04
        "ai-paper-review-chain-of-thought-prompting-elicits-reasoning-in-large-language-models", // 2026-06-16
        "build-a-self-healing-ci-cd-pipeline-with-ai", // 2026-06-15
        "codex-vs-claude-code-which-ai-coding-assistant-to-choose", // 2026-07-02
        "ai-paper-review-self-consistency-improves-chain-of-thought-reasoning-in-language-models", // 2026-07-09
        "build-ai-applications-that-switch-models-automatically", // 2026-07-29
        AI_EVALUATION_ENGINEERING_BUILD_A_PRODUCTION_GRADE_LLM_EVALUATION_PLATFORM_HANDBOOK, // 2026-08-11
        "how-to-scale-llm-inference-for-ai-agents-using-vllm", // 2026-08-18
        BUILD_AN_AI_ANALYSIS_AGENT, // 2026-09-02
        HOW_TO_USE_SKILLS_IN_AGENTIC_FLUTTER_DEVELOPMENT_A_HANDBOOK_FOR_DEVS, // 2026-09-03
        "agentic-ai-engineering-in-practice-how-to-build-with-claude-code-codex-and-gemini", // 2026-09-05
        "openai-codex-crash-course", // 2026-09-11
        "build-a-self-evaluating-ai-system-automated-testing-and-evaluation-pipelines-for-llm-apps", // 2026-09-12
        "build-and-publish-a-full-stack-mobile-app-with-ai", // 2026-10-02
        "build-your-own-ai-app-builder-with-next-js-aws-and-sandboxes", // 2026-10-02
        "how-to-make-your-coding-agent-check-its-work-in-the-browser", // 2026-10-20
        "how-to-build-an-ai-agent-harness-from-scratch-in-typescript", // 2026-10-20 
        // END: 2026openai
        // END: openai
      ]], [
      "gemini", [
        "learn-to-use-the-gemini-ai-multimodal-model", // 2024-08-22
        "build-a-video-subtitle-generator-using-the-gemini-api", // 2024-12-11
        // END: 2024gemini
        "how-to-create-an-ai-powered-bot", // 2025-04-24
        BUILD_AN_AI_POWERED_COOKING_ASSISTANT_WITH_FLUTTER_AND_GEMINI, // 2025-05-28
        "how-to-build-a-medical-chatbot-with-flutter-and-gemini", // 2025-06-14
        HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS, // 2025-09-03
        "build-an-ai-coding-agent-in-python", // 2025-09-03
        "how-to-build-an-ai-study-planner-agent-using-gemini-in-python", // 2025-09-06
        "how-to-build-a-google-sheet-ai-agent", // 2025-09-26
        BUILD_AN_AI_CODING_AGENT_WITH_PYTHON_AND_GEMINI, // 2025-10-03
        HOW_I_BUILT_A_MAKATON_AI_COMPANION_USING_GEMINI_NANO_AND_THE_GEMINI_API, // 2025-11-08
        "how-to-reduce-latency-in-your-generative-ai-apps-with-gemini-and-cloud-run", // 2025-12-10
        "how-to-build-a-real-time-ai-gym-coach-with-vision-agents", // 2025-12-20
        // END: 2025gemini
        "qwen-vs-gpt-vs-gemini-which-should-you-use", // 2026-01-09
        "how-to-build-an-ai-social-media-post-scheduler-using-gemini-and-late-api-in-nextjs", // 2026-01-31
        "how-to-add-multi-language-support-in-flutter-manual-and-ai-automated-translations-for-flutter-apps", // 2026-01-31
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        HOW_TO_BUILD_PRODUCTION_READY_AI_FEATURES_WITH_FLUTTER_HANDBOOK_FOR_DEVS, // 2026-05-12
        "build-ai-apps-in-the-browser-with-tensorflow-js-and-webgpu", // 2026-05-27
        "rag-explained-simply-with-a-real-project", // 2026-05-29
        "how-to-stop-your-ai-coding-agent-from-writing-outdated-code-with-modern-web-guidance", // 2026-06-25
        "how-to-build-an-ai-feature-with-gemini-a-practical-guide-to-prompt-engineering-for-developers", // 2026-07-23
        "how-to-build-ai-agent-function-calling-nodejs-gemini", // 2026-07-25
        "build-ai-applications-that-switch-models-automatically", // 2026-07-29
        "how-to-build-a-production-ready-ai-agent-for-0-month-using-php-cpanel-and-gemini-flash", // 2026-08-14
        "agentic-ai-engineering-in-practice-how-to-build-with-claude-code-codex-and-gemini", // 2026-09-05
        "how-to-build-an-ai-chatbot-with-gemini-and-vercel-serverless-functions", // 2026-09-08
        "why-you-should-never-embed-your-gemini-api-key-in-client-code-and-how-firebase-ai-logic-fixes-it", // 2026-09-20
        "build-with-gemini-4-argon-fast-track-api-crash-course", // 2026-10-30
        "deploy-genkit-apps-on-cloudflare-workers", // 2026-12-04
        // END: 2026gemini
        // END: gemini
      ]], [
      "antigravity", [
        "build-an-ai-powered-flutter-app-with-google-antigravity", // 2026-01-08
        // END: 2025antigravity
        "learn-how-ai-agents-are-changing-development-by-building-a-flutter-app", // 2026-03-12
        "make-your-antigravity-agent-skills-configurable-without-forking-them", // 2026-07-29
        "learn-the-ai-sdlc-the-complete-guide-to-building-agent-skills", // 2026-08-31
        HOW_TO_USE_SKILLS_IN_AGENTIC_FLUTTER_DEVELOPMENT_A_HANDBOOK_FOR_DEVS, // 2026-09-03
        "how-to-build-an-agentic-home-network-security-system", // 2026-12-09
        // END: 2026antigravity
        // END: antigravity
      ]], [
      "llama", [
        "how-to-build-a-rag-pipeline-with-llamaindex", // 2024-08-30
        "local-ai-development-with-ollama-course", // 2024-11-27
        "how-to-run-open-source-llms-on-your-own-computer-using-ollama", // 2024-12-21
        // END: 2024llama
        "code-your-own-llama-4-llm-from-scratch", // 2025-04-25
        // END: 2025llama
        // END: llama
      ]], [
      "muse", [
        "build-ai-agents-apis-and-full-stack-apps-with-meta-muse-code-muse-spark", // 2026-08-2
        // END: 2026muse
        // END: muse
      ]], [
      "claude", [
        "how-to-generate-financial-press-reviews-using-ai", // 2024-08-20
        "learn-to-use-claude-ai", // 2024-10-23
        HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS, // 2025-09-03
        // END: 2024claude
        "figma-mcp-vs-kombai-frontend-clone-comparison", // 2025-12-09
        "how-to-build-an-mcp-server-with-python-docker-and-claude-code", // 2026-03-11
        // END: 2025claude
        "how-to-use-claude-code-and-marp-to-think-through-presentations", // 2026-03-20
        "docker-container-doctor-how-i-built-an-ai-agent-that-monitors-and-fixes-my-containers", // 2026-03-24
        "how-to-stop-letting-ai-agents-guess-your-requirements", // 2026-03-24
        "how-to-apply-gan-architecture-to-multi-agent-code-generation", // 2026-03-26
        CLAUDE_CODE_HANDBOOK, // 2026-03-26
        "claude-code-essentials-exampro", // 2026-03-26
        "what-happened-when-i-replaced-copilot-with-claude-code-for-2-weeks", // 2026-03-28
        "how-to-build-your-own-claude-code-skill", // 2026-03-28
        "how-to-build-a-local-seo-audit-agent-with-browser-use-and-claude-api", // 2026-03-31
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        "ai-tools-for-developers", // 2026-04-02
        "automate-your-sales-pipeline-with-claude-and-obsidian", // 2026-04-03
        "how-to-build-a-cost-efficient-ai-agent-with-tiered-model-routing", // 2026-04-09
        "how-to-build-a-secure-ai-pr-reviewer-with-claude-github-actions-and-javascript", // 2026-04-11
        "how-to-keep-human-experts-visible-in-your-ai-assisted-codebase", // 2026-04-14
        "multi-agent-ai-swarms-tracing", // 2026-04-24
        "how-to-measure-your-ai-citation-rate-across-chatgpt-perplexity-and-claude", // 2026-04-30
        "how-to-unblock-ai-pr-review-bottleneck-handbook", // 2026-05-05
        "claude-code-for-beginners", // 2026-05-14
        "build-autonomous-agent-in-python-using-claude", // 2026-05-15
        HOW_TO_BUILD_SOFTWARE_FACTORY_WITH_CLAUDE_CODE, // 2026-05-22
        "how-to-connect-your-ai-coding-agent-to-a-browser-on-macos", // 2026-05-26
        "how-to-build-a-production-safe-agent-loop-from-exit-conditions-to-audit-trails", // 2026-06-16
        HOW_TO_BUILD_AN_AI_POWERED_LOCAL_FIRST_CHROME_EXTENSION, // 2026-06-20
        "how-to-use-claude-code-to-build-flutter-apps-faster-best-practices", // 2026-06-29
        "codex-vs-claude-code-which-ai-coding-assistant-to-choose", // 2026-07-02
        "export-a-claude-conversation-as-pdf-complete-guide", // 2026-07-06
        "claude-certified-architect-foundations-prep-for-anthropic-s-new-certification-exam", // 2026-07-23
        "the-new-agency-stack-how-dev-shops-use-claude-cursor-and-copilot-in-production", // 2026-07-25
        "claude-code-full-course", // 2026-08-05
        "build-a-privacy-first-medical-image-de-identification-agent", // 2026-08-06
        "how-to-manage-context-files-in-your-codebase-and-get-better-agent-output", // 2026-08-17
        "stop-building-ai-slop-build-high-end-web-apps-with-ai", // 2026-08-27
        "learn-the-ai-sdlc-the-complete-guide-to-building-agent-skills", // 2026-08-31
        HOW_TO_USE_SKILLS_IN_AGENTIC_FLUTTER_DEVELOPMENT_A_HANDBOOK_FOR_DEVS, // 2026-09-03
        "agentic-ai-engineering-in-practice-how-to-build-with-claude-code-codex-and-gemini", // 2026-09-05
        "how-to-build-a-scholarship-research-mcp-server-with-node-js-express-and-mongodb", // 2026-09-05
        "what-is-an-agent-harness", // 2026-09-12
        "how-to-build-an-ai-chat-app-interface-with-the-ai-sdk", // 2026-09-12
        "unlock-the-power-of-ai-agents-with-the-new-claude-certified-developer-foundations-course", // 2026-09-24
        "how-to-build-a-reliable-ai-assistant-with-the-claude-api", // 2026-09-29
        "build-your-own-ai-app-builder-with-next-js-aws-and-sandboxes", // 2026-10-02
        "claude-code-in-a-docker-sandbox", // 2026-10-06
        "how-to-make-your-coding-agent-check-its-work-in-the-browser", // 2026-10-20
        "build-ios-android-apps-with-claude-code-expo-and-parallel-ai-agents", // 2026-12-05
        "how-to-build-an-agentic-home-network-security-system", // 2026-12-09
        // END: 2026claude
        // END: claude
      ]], [
      "github-copilot", [
        HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS, // 2025-09-03
        // END: 2025github-copilot
        "what-happened-when-i-replaced-copilot-with-claude-code-for-2-weeks", // 2026-03-28
        "ai-tools-for-developers", // 2026-04-02
        "how-to-build-an-agentic-terminal-workflow-with-github-copilot-cli-and-mcp-servers", // 2026-04-29
        "how-to-manage-context-files-in-your-codebase-and-get-better-agent-output", // 2026-08-17
        "learn-the-ai-sdlc-the-complete-guide-to-building-agent-skills", // 2026-08-31
        // END: 2026github-copilot
        // END: github-copilot
      ]], [
      "langchain", [
        "how-to-use-langchain-and-gpt-to-analyze-multiple-documents", // 2024-11-07
        "build-your-own-rag-chatbot-with-javascript", // 2024-11-08
        // END: 2024langchain
        "langchain-alternatives-for-building-ai-and-agentic-workflows", // 2025-01-31
        "build-a-local-ai", // 2025-05-07
        "how-to-use-langchain-and-langgraph-a-beginners-guide-to-ai-workflows", // 2025-11-06
        "how-to-solve-5-common-rag-failures-with-knowledge-graphs", // 2025-11-14
        "how-to-keep-llm-outputs-predictable-using-pydantic-validation", // 2025-11-14
        "how-to-build-production-grade-generative-ai-applications", // 2025-12-09
        // END: 2025langchain
        "how-to-build-agentic-ai-workflows", // 2026-01-07
        "build-ai-agent-with-langchain-fastapi-and-sevalla", // 2026-01-09
        "how-to-evaluate-and-select-the-right-llm-for-your-genai-application", // 2026-01-24
        "how-to-chat-with-your-pdf-using-retrieval-augmented-generation", // 2026-01-27
        "how-to-build-and-deploy-a-loganalyzer-agent-using-langchain", // 2026-02-05
        "how-to-develop-ai-agents-using-langgraph-a-practical-guide", // 2026-02-19
        "protect-sensitive-data-with-local-llms", // 2026-03-05
        "how-to-build-optimal-ai-agents-that-actually-work-a-handbook-for-devs", // 2026-05-12
        "production-rag-with-langchain-vector-databases", // 2026-05-28
        "rag-explained-simply-with-a-real-project", // 2026-05-29
        "how-contextual-embeddings-and-hybrid-search-fix-retrieval-failures", // 2026-05-30
        "build-your-own-ai-agent", // 2026-06-02
        "mastra-vs-langchain-building-an-ai-agent-pipeline-and-analyzing-the-data", // 2026-06-13
        "build-a-private-rag-qa-ai-agent-for-your-documents-using-langchain", // 2026-07-03
        "how-to-build-your-own-local-ai-agent-with-tool-calling-and-memory", // 2026-07-08
        "build-an-mcp-server-with-fastmcp-for-local-ai-agent", // 2026-07-09
        "how-to-build-and-schedule-local-ai-assistants-for-daily-tasks", // 2026-07-14
        "how-to-evaluate-ai-agents-with-an-llm-as-a-judge-harness-in-python", // 2026-07-18
        "how-to-serve-a-multi-user-ai-agent-with-fastapi-and-streamlit", // 2026-07-21
        "how-to-trace-and-monitor-ai-agents-with-langsmith", // 2026-07-23
        "how-to-use-prompt-engineering-and-context-engineering-for-ai-agents", // 2026-07-25
        AI_EVALUATION_ENGINEERING_BUILD_A_PRODUCTION_GRADE_LLM_EVALUATION_PLATFORM_HANDBOOK, // 2026-08-11
        BUILD_A_MULTI_AGENT_TRADING_RESEARCH_SYSTEM_WITH_LANGCHAIN_DEEP_AGENTS_HANDBOOK, // 2026-08-15
        "how-to-build-an-ai-agent-with-encryption-and-cryptographic-authorization", // 2026-12-15
        // END: 2026langchain
        // END: langchain
      ]], [
      "ollama", [
        BUILD_A_LOCAL_RAG_APP_WITH_OLLAMA_AND_CHROMADB_IN_R, // 2025-04-15
        "build-a-local-ai", // 2025-05-07
        "how-to-run-an-open-source-llm-on-your-personal-computer-run-ollama-locally", // 2025-11-12
        "how-to-cut-ai-costs-without-losing-capability-the-rise-of-small-llms", // 2025-11-13
        // END: 2025ollama
        "run-an-llm-locally-to-interact-with-your-documents", // 2026-01-10
        "run-and-customize-llms-locally-with-ollama", // 2026-03-03
        "protect-sensitive-data-with-local-llms", // 2026-03-05
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        "how-to-run-open-source-llms-locally-and-in-the-cloud", // 2026-05-07
        "build-a-personal-ai-web-research-agent-with-ollama-and-qwen", // 2026-06-27
        "how-to-build-your-own-local-ai-agent-with-tool-calling-and-memory", // 2026-07-08
        "build-your-own-healthcare-ai-assistant-with-medgemma-ollama-and-open-webui", // 2026-07-09
        "how-to-build-and-schedule-local-ai-assistants-for-daily-tasks", // 2026-07-14
        "how-to-build-your-first-multi-agent-ai-system-in-python-and-langgraph", // 2026-07-15
        "how-to-evaluate-ai-agents-with-an-llm-as-a-judge-harness-in-python", // 2026-07-18
        "how-to-serve-a-multi-user-ai-agent-with-fastapi-and-streamlit", // 2026-07-21
        "how-to-use-prompt-engineering-and-context-engineering-for-ai-agents", // 2026-07-25
        // END: 2026ollama
        // END: ollama
      ]], [
      "langbase", [
        "build-a-serverless-ai-agent-for-generating-cold-emails", // 2025-02-19
        "build-autonomous-agents-using-prompt-chaining-with-ai-primitives", // 2025-04-22
        "how-to-create-serverless-ai-agents-with-langbase-docs-mcp-server-in-minutes", // 2025-05-07
        "build-ai-agents-with-langbase", // 2025-12-11
        // END: 2025langbase
        // END: langbase
      ]], [
      "langgraph", [
        "building-an-ai-powered-e-commerce-chat-assistant-with-mongodb", // 2025-08-20
        // END: 2025langgraph
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        "how-to-build-your-first-multi-agent-ai-system-in-python-and-langgraph", // 2026-07-15
        "agentic-ai-using-langgraph-build-ai-agents-automate-workflows", // 2026-07-30
        // END: 2026langgraph
        // END: langgraph
      ]], [
      "deepseek", [
        "how-to-use-deepseek-r1", // 2025-01-28
        "secure-ways-to-access-deepseek-using-third-party-apps", // 2025-02-21
        "how-to-create-a-deepseek-r1-api-in-r-with-plumber", // 2025-02-21
        "build-an-ai-chat-application-with-the-mern-stack", // 2025-02-27
        "understand-and-code-deepseek-v3", // 2025-04-02
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        "what-is-an-agent-harness", // 2026-09-12
        // END: 2025deepseek
        // END: deepseek
      ]], [
      "groq", [
        BUILD_A_TEAM_OF_AI_AGENTS_FOR_YOUR_WEBSITE_FOR_FREE, // 2025-04-01
        // END: 2025groq
        "build-an-ai-powered-research-automation-system-with-n8n-groq-and-academic-apis", // 2026-03-17
        "from-llms-to-langchain-understanding-how-modern-ai-applications-actually-work", // 2026-06-24
        "how-to-build-rag-chatbot-nodejs-gemini-pgvector", // 2026-07-16
        // END: 2026groq
        // END: groq
      ]], [
      "qwen", [
        "code-and-train-qwen3-from-scratch", // 2025-08-19
        // END: 2025qwen
        "qwen-vs-gpt-vs-gemini-which-should-you-use", // 2026-01-09
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        "build-a-personal-ai-web-research-agent-with-ollama-and-qwen", // 2026-06-27
        // END: 2026qwen
        // END: qwen
      ]], [
      "cerebras", [
        "how-to-build-advanced-ai-agents", // 2025-09-22
        // END: 2025cerebras
        // END: cerebras
      ]], [
      "vit", [
        "build-a-vision-transformer-from-scratch", // 2025-02-27
        // END: 2025vit
        // END: vit
      ]], [
      "bedrock", [
        "learn-enterprise-ai-embeddings-rag-and-multimodal-agents-using-amazon-nova-and-bedrock", // 2025-08-01
        "deploy-an-ai-agent-with-amazon-bedrock", // 2025-10-15
        "how-to-build-an-ai-powered-rag-chatbot", // 2025-12-04
        HOW_TO_BUILD_AI_POWERED_FLUTTER_APPLICATIONS_WITH_GENKIT_DART_HANDBOOK_FOR_DEVS, // 2026-04-01
        // END: 2025bedrock
        // END: bedrock
      ]], [
      "openclaw", [
        // END: 2024openclaw
        // END: 2025openclaw
        "openclaw-full-tutorial-for-beginners", // 2026-02-06
        "how-to-deploy-your-own-24x7-ai-agent-using-openclaw", // 2026-03-17
        "ai-tools-for-developers", // 2026-04-02
        "how-to-build-and-secure-a-personal-ai-agent-with-openclaw", // 2026-04-07
        "openclaw-a2a-plugin-architecture-guide", // 2026-04-08
        "build-an-ai-agent-in-telegram-with-vercel-cursor-composio", // 2026-06-26
        // END: 2026openclaw
        // END: openclaw
      ]], [
      "manus", [
        "learn-to-build-automated-workflows-with-manus-ai", // 2026-05-20
        // END: 2026manus
        // END: manus
      ]], [
      "huggingface", [
        // END: 2025huggingface
        "deploying-ai-models-with-hugging-face", // 2026-03-26
        // END: 2026huggingface
        // END: huggingface
      ]], [
      "mcp", [
        HOW_TO_BUILD_A_CUSTOM_MCP_SERVER_WITH_TYPESCRIPT_A_HANDBOOK_FOR_DEVELOPERS, // 2025-06-26
        "how-to-fix-the-python-enoent-error-when-setting-up-mcp-servers-a-complete-guide", // 2025-08-09
        HOW_TO_BECOME_AN_EXPERT_IN_AI_ASSISTED_CODING_A_HANDBOOK_FOR_DEVELOPERS, // 2025-09-03
        "create-a-landing-page-with-bootstrap-5-and-context7-mcp-ai", // 2025-10-07
        "learn-mcp-essentials-and-how-to-create-secure-agent-interfaces-with-fastmcp", // 2025-10-15
        HOW_TO_BUILD_A_TO_DO_LIST_MCP_SERVER_USING_TYPESCRIPT, // 2025-10-23
        "how-to-use-the-model-context-protocol-mcp-with-flutter-and-dart", // 2025-10-25
        "how-the-model-context-protocol-works", // 2025-10-25
        "mcp-vs-apis-whats-the-real-difference", // 2025-10-30
        "how-to-build-your-own-mcp-server-with-python", // 2025-10-31
        "how-to-build-your-first-mcp-server-using-fastmcp", // 2025-12-04
        "figma-mcp-vs-kombai-frontend-clone-comparison", // 2025-12-09
        "how-does-an-mcp-work-under-the-hood", // 2025-12-17
        // END: 2025mcp
        "learn-rag-and-mcp-fundamentals", // 2026-01-22
        HOW_TO_BUILD_MCP_SERVERS_FOR_YOUR_INTERNAL_DATA, // 2026-03-05
        "how-to-build-an-mcp-server-with-python-docker-and-claude-code", // 2026-03-11
        "build-a-production-rag-system-with-cloudflare-workers-handbook", // 2026-03-19
        "how-to-use-mcp-to-build-a-personal-financial-assistant", // 2026-03-26
        "how-to-build-ai-agents-that-can-control-cloud-infrastructure", // 2026-04-01
        "how-to-build-an-agentic-terminal-workflow-with-github-copilot-cli-and-mcp-servers", // 2026-04-29
        HOW_TO_BUILD_A_MULTI_AGENT_AI_SYSTEM_WITH_LANGGRAPH_MCP_AND_A2A_FULL_BOOK, // 2026-04-30
        HOW_TO_BUILD_A_MARKET_RESEARCH_COPILOT_WITH_MCP_AND_PYTHON_HANDBOOK, // 2026-05-07
        "build-autonomous-agent-in-python-using-claude", // 2026-05-15
        "how-to-connect-your-ai-coding-agent-to-a-browser-on-macos", // 2026-05-26
        "a-developers-guide-to-webmcp", // 2026-05-29
        "how-to-build-an-animated-badge-component-with-shadcn-ui", // 2026-06-25
        "how-mcp-is-changing-wordpress-development", // 2026-07-09
        HOW_TO_BUILD_YOUR_OWN_MCP_SERVER_AND_PUBLISH_YOUR_CHATGPT_APP, // 2026-07-10
        "harness-engineering-ai-native-company", // 2026-07-16
        "claude-certified-architect-foundations-prep-for-anthropic-s-new-certification-exam", // 2026-07-23
        "claude-code-full-course", // 2026-08-05
        "build-a-privacy-first-medical-image-de-identification-agent", // 2026-08-06
        "how-to-build-a-scholarship-research-mcp-server-with-node-js-express-and-mongodb", // 2026-09-05
        "secure-your-ai-agents-free-model-context-protocol-mcp-security-course", // 2026-10-30
        "learn-agentic-coding-with-codex-ai-coding-agents", // 2026-11-11
        "how-to-build-an-agentic-home-network-security-system", // 2026-12-09
        // END: 2026mcp
        // END: mcp
      ]], [
      "jev", [
        "build-an-ai-resume-screening-tool-with-next-js-supabase-and-typesafe-jev", // 2026-09-29
        "build-an-ai-support-system-that-automatically-routes-bugs-to-github", // 2026-10-02
        "high-speed-decision-pipelines-jev-and-prefill-only-inference-from-scratch", // 2026-10-30
        // END: 2026jev
        // END: jev
      ]], [
      "firecrawl", [
        "how-to-turn-websites-into-llm-ready-data-using-firecrawl", // 2025-10-23
        // END: 2025firecraw
        // END: firecraw
      ]], [
      "zapier", [
        "reclaim-your-time-master-automation-with-zapier", // 2026-04-21
        // END: 2026zapier
        // END: zapier
      ]], [
      "chem", [
        "general-chemistry-college-course", // 2025-06-04
        // END: 2025chem
        // END: chem
      ]], [
      "math", [
        "learn-college-calculus-in-free-course", // 2020-08-27
        "learn-calculus-2-in-this-free-7-hour-course", // 2020-09-14
        // END: 2020math
        // END: 2021math
        // END: 2022math
        // END: 2023math
        "linear-algebra-crash-course-mathematics-for-machine-learning-and-generative-ai", // 2024-05-28
        "how-do-numerical-conversions-work", // 2024-05-30
        "linear-algebra-roadmap", // 2024-06-04
        "how-the-black-scholes-equation-works-python-examples", // 2024-06-17
        // END: 2024math
        "understanding-deep-learning-research-tutorial-theory-code-and-math", // 2025-01-16
        "learn-linear-algebra-for-machine-learning", // 2025-02-27
        THE_CRYPTOGRAPHY_HANDBOOK_RSA_ALGORITHM, // 2025-04-03
        "learn-college-calculus-and-implement-with-python", // 2025-04-30
        "the-architecture-of-mathematics-and-how-developers-can-use-it-in-code", // 2025-05-24
        "how-does-cosine-similarity-work", // 2025-09-18
        "learn-discrete-mathematics", // 2025-11-13
        // END: 2025math
        THE_MATH_BEHIND_ARTIFICIAL_INTELLIGENCE_BOOK, // 2026-01-07
        "neural-networks-explained-using-y-ax-b", // 2026-01-08
        "data-science-insights-why-the-mean-lies-when-handling-messy-retail-data", // 2026-05-06
        "how-neural-networks-work-why-straight-lines-aren-t-enough", // 2026-10-21
        "the-math-behind-using-lora-to-fine-tune-llms", // 2026-12-03
        "weight-space-programming-explained", // 2026-12-12
        // END: 2026math
        // END: math
      ]], [
      "fnce", [
        "fundamentals-of-finance-economics-for-businesses", // 2023-09-12
        // END: 2023fnce
        "what-is-a-kalman-filter-with-python-code-examples", // 2024-08-07
        "how-to-generate-financial-press-reviews-using-ai", // 2024-08-20
        // END: 2024fnce
        AI_IN_FINANCE_HANDBOOK, // 2025-08-02
        // END: 2025fnce
        "financial-storytelling-using-data-visualization", // 2026-03-12
        "how-to-analyze-insider-transactions-with-python-a-ceo-buying-case-study", // 2026-07-15
        "how-to-detect-financial-fraud-patterns-with-knowledge-graphs-a-production-guide", // 2026-10-30
        // END: 2026fnce
        // END: fnce
      ]], [
      "mrkt", [
        "how-to-get-your-side-project-seen-and-gain-paying-users", // 2026-08-11
        // END: 2026mrkt
        // END: mrkt
      ]], [
      "coen", [
        "why-end-to-end-testing-is-important-for-your-team", // 2017-12-04
        // END: 2017
        "web-servers-explained-by-running-a-microbrewery", // 2018-04-26
        // END: 2018
        "sorting-algorithms-explained-with-examples-in-python-java-and-c", // 2019-12-05
        "search-algorithms-explained-with-examples-in-java-python-and-c", // 2019-12-14
        // END: 2019
        "compiled-versus-interpreted-languages", // 2020-01-11
        "introduction-to-computer-programming-and-computer-science-course", // 2020-04-22
        "learn-all-about-data-structures-used-in-computer-science", // 2020-09-09
        "what-is-tcp-ip-layers-and-protocols-explained", // 2020-12-01
        "learn-dynamic-programing-to-solve-coding-challenges", // 2020-12-04
        "osi-model-networking-layers-explained-in-plain-english", // 2020-12-22
        // END: 2020
        "algorithms-and-data-structures-free-treehouse-course", // 2021-03-19
        "understanding-sorting-algorithms", // 2021-06-18
        "learn-algorithms-and-data-structures-in-python", // 2021-09-18
        "python-tuple-vs-list-what-is-the-difference", // 2021-09-21
        // END: 2021
        "computer-networking-how-applications-talk-over-the-internet", // 2022-01-19
        "queue-data-structure-definition-and-java-example-code", // 2022-03-04
        "data-structures-in-javascript-with-examples", // 2022-05-17
        "crud-operations-explained", // 2022-06-16
        "the-most-popular-coding-challenge-websites", // 2022-06-16
        "binary-search-in-python-with-examples", // 2022-07-19
        "introduction-to-linked-lists-in-python", // 2022-09-23
        "stack-data-structure-solve-coding-challenges", // 2022-10-07
        // END: 2022coen
        "learn-about-operating-systems-in-depth", // 2024-08-06
        "what-is-a-floating-point-arithmetic-problem", // 2024-10-24
        // END: 2024coen
        "how-to-make-learning-to-code-easier-by-focusing-on-the-fundamentals", // 2025-01-03
        "free-courses-top-cs-universities", // 2025-01-28
        "cto-vs-cpo-roles-and-responsibilities-of-chief-technical-officer-and-chief-product-officer", // 2025-04-17
        SCALE_TESTOPS_FOR_GLOBAL_SOFTWARE_DEVELOPMENT_TEAMS, // 2025-04-18
        HOW_IPV4_WORKS_A_HANDBOOK_FOR_DEVELOPERS, // 2025-05-01
        "what-is-technical-debt-and-how-do-you-manage-it", // 2025-05-10
        "how-web-services-work-with-examples", // 2025-05-14
        "how-dns-works-the-internets-address-book", // 2025-05-15
        LEETCODE_DSA_CONCEPTS_HANDBOOK, // 2025-05-30
        "a-beginners-guide-to-graphs", // 2025-06-03
        HOW_TO_CODE_LINKED_LISTS_WITH_TYPESCRIPT_HANDBOOK, // 2025-06-03
        THE_LOGIC_PHILOSOPHY_AND_SCIENCE_OF_SOFTWARE_TESTING_HANDBOOK_FOR_DEVELOPERS, // 2025-06-18
        THE_DATA_COMMUNICATION_AND_NETWORKING_HANDBOOK, // 2025-06-19
        "how-to-write-documentation-that-increases-sign-ups", // 2025-06-20
        "how-to-build-a-sustainable-open-source-contribution-routine", // 2025-07-17
        "how-to-document-governing-procedures-for-open-source-communities", // 2025-07-17
        "data-structure-and-algorithm-patterns-for-leetcode-interviews", // 2025-07-22
        "a-beginner-developers-guide-to-scrum", // 2025-07-24
        "how-to-use-ai-effectively-in-your-dev-projects", // 2025-07-24
        "how-to-boost-conversions-with-ux-focused-microcopy", // 2025-07-29
        "what-is-unicode-the-secret-language-behind-every-text-you-see", // 2025-07-31
        "improve-your-technical-writing-skills-to-advance-your-career", // 2025-08-01
        "algorithm-analysis-deep-dive", // 2025-08-01
        "how-to-choose-the-best-programming-languages-libraries-and-patterns", // 2025-08-11
        "master-technical-interviews-by-learning-data-structures-and-algorithms", // 2025-10-22
        "clawing-out-of-underperformance", // 2025-10-31
        "the-state-of-bluetooth-whats-new-whats-possible-and-how-to-use-it", // 2025-11-08
        // END: 2025coen
        "learn-dynamic-programming-through-dynamic-visuals", // 2026-01-22
        "build-pipeline-parallelism-from-scratch", // 2026-01-28
        "how-to-prioritize-as-a-product-manager", // 2026-01-30
        "how-tcp-turns-round-trip-time-and-jitter-into-packet-loss", // 2026-02-05
        "harvard-cs50-2026-free-computer-science-university-course", // 2026-02-06
        "computer-networking-fundamentals", // 2026-02-19
        PRODUCT_LED_RESEARCH_A_PRACTICAL_GUIDE_FOR_RANDD_LEADERS_FULL_BOOK, // 2026-02-19
        "how-to-use-documentation-as-a-marketing-tool", // 2026-02-21
        "storyteller-a-medium-for-guiding-others-through-code", // 2026-02-28
        "disaster-recovery-testing", // 2026-03-02
        "open-source-career-handbook", // 2026-03-04
        "how-bluetooth-devices-self-organize-and-communicate", // 2026-04-08
        "us-residential-proxy-why-local-ip-accuracy-matters-for-serp-ads-pricing", // 2026-04-15
        "why-many-beginner-self-taught-developers-struggle-and-what-to-do-about-it", // 2026-04-21
        "the-new-definition-of-software-engineering-in-the-age-of-ai", // 2026-04-21
        "understanding-proxies-and-reverse-proxies-your-gateway-to-secure-networking", // 2026-04-22
        "from-symptoms-to-root-cause-how-to-use-the-5-whys-technique", // 2026-04-24
        "how-ai-changed-the-economics-of-writing-clean-code", // 2026-04-28
        "tools-digital-nomads-need-in-2026", // 2026-05-16
        "how-to-avoid-rebuilding-infrastructure-for-every-new-project", // 2026-05-22
        "how-wearable-iot-enables-real-time-fall-detection-and-alerts", // 2026-05-30
        "open-source-tools-every-stem-student-should-know-about", // 2026-06-09
        "pure-headless-vs-hybrid-headless-cms-for-enterprise-content-management", // 2026-06-20
        "why-computers-can-t-count-money", // 2026-06-26
        "how-an-lms-software-helps-technical-teams-upskill-faster", // 2026-07-10
        "understanding-dijkstra-s-algorithm", // 2026-07-16
        "how-clients-and-servers-communicate-handbook-http-rest-websockets-graphql-grpc-protobuf", // 2026-07-24
        "the-internet-s-longest-running-joke-a-field-guide-to-the-april-fools-rfcs", // 2026-07-29
        "what-does-a-modern-qa-engineer-do", // 2026-08-05
        "learn-data-structures-and-algorithms-visually", // 2026-08-20
        "how-to-test-conversational-ai-practical-guide-for-qa-engineers", // 2026-08-24
        "what-devs-should-know-about-tracking-product-data", // 2026-09-01
        "the-7-essential-parts-of-your-online-presence", // 2026-09-16
        "migrate-legacy-monolith-incrementally", // 2026-09-18
        "how-to-level-up-your-portfolio-in-the-ai-era-from-technical-writer-to-developer-educator", // 2026-09-27
        "ai-email-deliverability-explained", // 2026-10-05
        "freelance-developer-design-studios", // 2026-11-04
        "learn-data-structures-and-algorithms-in-python-with-visualizations", // 2026-11-19
        "how-to-write-an-api-migration-guide", // 2026-11-21
        "introducing-contributor-cohorts", // 2026-12-17
        // END: 2026coen
        // END: coen
      ]], [
      "career", [
        "how-to-write-a-resume-that-works", // 2020-08-04
        // END: 2020career
        // END: 2021career
        // END: 2022career
        "linkedin-profile-optimization", // 2023-10-03
        // END: 2023career
        HOW_TO_CREATE_A_GREAT_PERSONAL_PORTFOLIO_PAGE_A_STEP_BY_STEP_GUIDE, // 2024-03-23
        "skills-you-need-to-become-a-backend-developer-roadmap", // 2024-09-03
        "how-to-be-a-productive-developer", // 2024-09-13
        "become-an-open-source-master", // 2024-11-05
        "what-to-do-if-you-dont-get-into-outreachy", // 2024-12-19
        "how-to-become-a-web-developer-beginners-guide", // 2024-12-23
        // END: 2024career
        THE_AI_ENGINEERING_HANDBOOK_HOW_TO_START_A_CAREER_AND_EXCEL_AS_AN_AI_ENGINEER, // 2025-01-16
        "how-to-run-an-effective-daily-scrum", // 2025-01-18
        "how-to-run-a-great-sprint-review-actionable-insights", // 2025-01-30
        "how-to-run-a-sprint-retrospective-start-stop-continue-method", // 2025-03-13
        BECOME_A_FULL_STACK_DEVELOPER_AND_GET_A_JOB, // 2025-03-13
        "how-to-write-a-good-conference-talk-proposal", // 2025-04-22
        "how-to-get-your-first-saas-customers", // 2025-05-01
        "prepare-for-your-ios-interview", // 2025-05-09
        "start-a-career-in-technical-writing-through-open-source", // 2025-06-21
        "how-to-build-a-sustainable-open-source-contribution-routine", // 2025-07-17
        "how-to-document-governing-procedures-for-open-source-communities", // 2025-07-17
        "data-structure-and-algorithm-patterns-for-leetcode-interviews", // 2025-07-22
        "improve-your-technical-writing-skills-to-advance-your-career", // 2025-08-01
        "key-metrics-that-can-make-or-break-your-startup", // 2025-08-08
        "how-to-prepare-for-technical-job-interviews-based-on-my-experience-landing-a-job", // 2025-12-25
        // END: 2025career
        THE_ULTIMATE_WEB_DEVELOPER_JOB_SEARCH_HANDBOOK, // 2026-02-26
        "open-source-career-handbook", // 2026-03-04
        "how-to-prep-for-technical-interviews-guide-for-web-devs", // 2026-04-14
        "how-to-make-your-github-profile-stand-out", // 2026-04-18
        "why-many-beginner-self-taught-developers-struggle-and-what-to-do-about-it", // 2026-04-21
        "the-new-definition-of-software-engineering-in-the-age-of-ai", // 2026-04-21
        "how-to-land-your-first-cloud-or-devops-role-what-hiring-managers-actually-look-for", // 2026-04-30
        "the-lithography-handbook-machines-markets-and-the-next-wave-of-semiconductor-startups", // 2026-05-07
        "the-real-infrastructure-behind-remote-work-it-s-not-just-wi-fi", // 2026-05-07
        "tools-digital-nomads-need-in-2026", // 2026-05-16
        "the-7-essential-parts-of-your-online-presence", // 2026-09-16
        "freelance-developer-design-studios", // 2026-11-04
        // END: 2026career
        // END: career
      ]], [
      "hw", [
        "how-to-get-a-memory-map-of-your-system-using-bios-interrupts", // 2024-09-23
        "how-to-use-switch-case-in-arduino-control-leds", // 2024-10-08
        // END: 2024hw
        "how-does-bluetooth-le-secure-pairing-work", // 2025-09-14
        // END: 2025hw
        "the-evolution-of-nvidia-blackwell-gpu-memory-architecture", // 2026-04-21
        "itcm-vs-dtcm-vs-ddr-embedded-memory-types-explained-handbook", // 2026-05-07
        QURT_THE_REAL_TIME_OS_INSIDE_YOUR_PHONE_S_PROCESSOR_FULL_HANDBOOK, // 2026-05-07
        HOW_TO_USE_SCONS_TO_BUILD_SOFTWARE_PROJECTS_FULL_HANDBOOK, // 2026-05-08
        "tech-giants-wearable-data-race", // 2026-05-30
        "how-wearables-track-the-menstrual-cycle-the-sensors-the-algorithms-and-the-accuracy-gap", // 2026-06-19
        "sleep-tracking-bluetooth-signals-and-emf-in-wearables", // 2026-06-24
        "why-different-wearables-report-different-heart-rates", // 2026-06-30
        "hrv-data-is-everywhere-here-s-what-it-actually-means", // 2026-07-21
        "master-3d-printing-additive-manufacturing", // 2026-07-29
        "why-your-quantum-circuit-works-in-a-simulator-but-fails-on-real-hardware-full-handbook", // 2026-08-04
        "how-gps-works-in-wearables-and-why-it-kills-your-battery", // 2026-08-05
        "how-smartwatch-ecg-works", // 2026-08-07
        "why-2d-trapped-ion-quantum-computers-could-be-easier-to-scale-than-1d-architectures", // 2026-08-07
        "why-your-wearable-needs-weeks-of-data-before-it-becomes-useful", // 2026-08-15
        "how-sensors-collect-process-and-track-data-in-wearables", // 2026-08-22
        "how-quantum-connectivity-shapes-what-your-quantum-computer-can-actually-compute", // 2026-09-03
        "how-ai-chips-are-made", // 2026-09-04
        "apple-watch-health-age-whats-it-actually-measuring", // 2026-09-12
        "apple-watch-vo2-max-test-cardiorespiratory-fitness", // 2026-09-12
        "are-screenless-wearables-better-for-health-tracking", // 2026-10-01
        "the-anatomy-of-an-ai-data-center", // 2026-10-16
        "how-wearables-can-adapt-when-pregnancy-changes-a-user-s-regular-baseline", // 2026-10-21
        "how-noise-cancelling-headphones-work", // 2026-10-26
        "how-wearables-can-turn-your-body-into-a-dashboard", // 2026-11-26
        // END: 2026hw
        // END: hw
      ]], [
      "raspberry-pi", [
        "how-to-set-up-zigbee2mqtt-with-docker", // 2024-11-20
        // END: 2024raspberry-pi
        "set-up-a-home-vpn-using-tailscale-on-a-raspberry-pi", // 2025-03-29
        "how-to-use-your-raspberry-pi-headlessly-with-vs-code-and-ssh", // 2025-05-27
        // END: 2025raspberry-pi
        // END: raspberry-pi
      ]], [
      "arduino", [
        "learn-arduino-in-spanish-course-for-beginners", // 2024-12-05
        // END: 2024arduino
        "how-to-use-a-resistive-soil-moisture-sensor", // 2025-07-10
        "use-arduinos-for-computer-vision", // 2205-08-27
        // END: 2025arduino
        // END: arduino
      ]], [
      "stm", [
        "connect-read-process-sensor-data-on-microcontrollers-for-beginners", // 2025-03-15
        LEARN_EMBEDDED_SYSTEMS_FIRMWARE_BASICS_HANDBOOK_FOR_DEVS, // 2025-06-24
        "embedded-swift-a-modern-approach-to-low-level-programming", // 2025-08-02
        // END: 2025stm
        // END: stm
      ]], [
      "zephyr", [
        // END: 2025zephyr
        HOW_TO_BUILD_BLUETOOTH_APPLICATIONS_WITH_ZEPHYR_OS_A_HANDBOOK_FOR_DEVS, // 2026-06-02
        // END: 2026zephyr
        // END: zephyr
      ]], [
      "api", [
        "building-a-simple-crud-application-with-express-and-mongodb-63f80f3eb1cd", // 2016-01-26
        // END: 2016api
        "rest-api-tutorial-rest-client-rest-service-and-api-calls-explained-with-code-examples", // 2020-04-23
        "fetch-api-cheatsheet", // 2020-11-17
        // END: 2020api
        "what-is-an-api-and-how-to-test-it", // 2021-02-06
        // END: 2021api
        "how-apis-work", // 2022-12-05
        // END: 2022api
        // END: api
      ]], [
      "all", [
        Y2026,
        Y2025,
        Y2024,
        Y2023,
        Y2022,
        Y2021,
        Y2020,
        Y2019,
        Y2018,
        Y2017,
        Y2016,
      ]]
  ]),
}