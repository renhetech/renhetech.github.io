import type { Lang } from '../lib/preferences';

export interface ProjectItem {
  id: string;
  repoSlug: string | null;
  status: 'in_development' | 'planned';
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  formFactor: Record<Lang, string>;
  summary: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  focusTags: string[];
}

export interface CapabilityItem {
  code: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  deliverables: Record<Lang, string[]>;
}

export interface StandardItem {
  code: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export interface MilestoneItem {
  date: string;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export interface CareerRole {
  id: string;
  department: Record<Lang, string>;
  title: Record<Lang, string>;
  type: Record<Lang, string>;
  location: Record<Lang, string>;
  summary: Record<Lang, string>;
  responsibilities: Record<Lang, string[]>;
  requirements: Record<Lang, string[]>;
  bonus: Record<Lang, string[]>;
  mailSubject: Record<Lang, string>;
}

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
  link?: { label: string; href: string };
}

/**
 * Strictly filtered public corporate metadata.
 * See docs/adr/0001-public-disclosure-boundary.md.
 */
export const COMPANY = {
  legalNameZh: '东阳韧核科技有限公司',
  legalNameEn: 'Dongyang Renhe Technology Co., Ltd.',
  shortNameZh: '韧核科技',
  shortNameEn: 'RENHETECH',
  uscc: '91330783MAKW5WD853',
  foundedDate: '2026-12-23',
  postalCode: '322100',
  addressZh: '浙江省金华市东阳市城东街道冯楼1号东阳技校产发大楼5楼-005工位',
  addressEn:
    'Room 005, 5th Floor, Industry Development Building, Dongyang Technical School, No. 1 Fenglou, Chengdong Subdistrict, Dongyang, Jinhua, Zhejiang, China',
  workEmail: 'jiangwangjun@renhe123.cn',
  githubUrl: 'https://github.com/renhetech',
  githubHandle: 'github.com/renhetech',
  canonicalUrl: 'https://renhe123.cn',
  reservedDomain: 'renhe123.cn',
  icpFiledDomain: 'rh888.cn',
  aliasDomains: ['rh88.cn'],
  icpNumber: '',
  locationShort: {
    zh: '浙江 · 东阳',
    en: 'Dongyang, CN',
  },
  businessScope: {
    zh: '软件开发与信息技术服务',
    en: 'Software Development & Information Technology Services',
  },
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    code: '01',
    title: {
      zh: '原生与跨平台应用研发',
      en: 'Native & Cross-Platform Applications',
    },
    summary: {
      zh: '面向桌面端与移动端设计并实现低延迟、低资源占用的效率工具与业务软件，注重系统原生交互体验与长期稳定性。',
      en: 'Designing and engineering responsive desktop and mobile software with low overhead, respectful system integration, and long-term reliability.',
    },
    deliverables: {
      zh: ['Windows / macOS 桌面应用', 'iOS / Android 移动客户端', '本地优先数据同步'],
      en: ['Windows & macOS desktop apps', 'iOS & Android mobile clients', 'Local-first storage & sync'],
    },
  },
  {
    code: '02',
    title: {
      zh: '工程工具链与自动化',
      en: 'Developer Tooling & Automation',
    },
    summary: {
      zh: '聚焦研发与运维日常效率瓶颈，构建清晰的命令行工具、构建脚本、诊断组件与结构化数据处理库。',
      en: 'Removing friction from engineering workflows through crisp command-line utilities, build automation, diagnostics, and data libraries.',
    },
    deliverables: {
      zh: ['CLI 效率与诊断工具', 'CI/CD 与发布流水线组件', '模块化基础库与 SDK'],
      en: ['CLI & diagnostics utilities', 'CI/CD release tooling', 'Modular core libraries & SDKs'],
    },
  },
  {
    code: '03',
    title: {
      zh: 'Web 与边缘信息服务',
      en: 'Web & Edge Information Services',
    },
    summary: {
      zh: '采用轻量级静态架构与全球边缘网络部署方案，打造快速、安全、易维护的企业门户、文档站与内部工具系统。',
      en: 'Fast, resilient web portals, documentation systems, and edge-deployed services built for security, clarity, and low operational overhead.',
    },
    deliverables: {
      zh: ['高性能静态与交互式 Web', 'Cloudflare / GitHub 双端部署', '结构化文档与 API 门户'],
      en: ['High-speed web applications', 'Dual GitHub & Cloudflare delivery', 'Structured docs & portals'],
    },
  },
  {
    code: '04',
    title: {
      zh: '技术支持与持续演进',
      en: 'Technical Support & Lifecycle Care',
    },
    summary: {
      zh: '以清晰的文档、规范的版本发布与直接的邮件响应机制保障软件生命周期，持续进行安全修复与性能优化。',
      en: 'Backing every delivery with clear documentation, disciplined release management, security patches, and direct engineering support.',
    },
    deliverables: {
      zh: ['版本演进与回归保障', '安全更新与缺陷排查', '一对一技术支持通道'],
      en: ['Version lifecycle & regression checks', 'Security updates & triage', 'Direct email engineering support'],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'core-utilities',
    repoSlug: null,
    status: 'in_development',
    category: { zh: '跨平台应用', en: 'Cross-Platform' },
    formFactor: { zh: '桌面端 / 移动端', en: 'Desktop & Mobile' },
    title: {
      zh: '桌面与移动端效率软件',
      en: 'Desktop & Mobile Productivity Software',
    },
    summary: {
      zh: '面向个人创作者与工程师的轻量化原生工具软件，强调本地优先存储、瞬时启动、克制界面与长期可用性。',
      en: 'Focused native productivity software built for instant startup, local-first data ownership, restrained interfaces, and lasting stability.',
    },
    highlights: {
      zh: ['离线可用、数据由用户掌控', '适配系统白天 / 黑夜与语言偏好', '独立源码仓库将在验证完成后公开'],
      en: ['Offline-first with user-owned data', 'Native light/dark and locale adaptation', 'Standalone repository published after QA'],
    },
    focusTags: ['Native', 'Local-First', 'Performance'],
  },
  {
    id: 'dev-tooling',
    repoSlug: null,
    status: 'in_development',
    category: { zh: '工程工具链', en: 'Tooling' },
    formFactor: { zh: 'CLI / 基础库', en: 'CLI & Libraries' },
    title: {
      zh: '自动化与命令行研发工具',
      en: 'Automation & CLI Engineering Tools',
    },
    summary: {
      zh: '围绕项目构建、环境诊断、文档生成与结构化数据校验的命令行实用程序，设计简洁、可组合且易于脚本集成。',
      en: 'Composable command-line utilities for project scaffolding, diagnostics, documentation, and structured validation—built for scripts and CI.',
    },
    highlights: {
      zh: ['零冗余依赖，快速冷启动', '清晰的退出码与结构化输出', '按功能模块拆分为独立仓库'],
      en: ['Minimal dependencies & fast startup', 'Clean exit codes and predictable output', 'Modular standalone GitHub repositories'],
    },
    focusTags: ['CLI', 'TypeScript', 'Rust'],
  },
  {
    id: 'web-services',
    repoSlug: null,
    status: 'planned',
    category: { zh: '信息服务', en: 'Web Services' },
    formFactor: { zh: 'Web / 边缘部署', en: 'Web & Edge' },
    title: {
      zh: '轻量级 Web 与边缘服务组件',
      en: 'Lightweight Web & Edge Components',
    },
    summary: {
      zh: '服务于中小团队与开源项目的文档框架、门户模板与无状态边缘工具，帮助团队以极低运维成本交付专业站点。',
      en: 'Documentation templates, portal foundations, and stateless edge utilities that help small teams ship dependable web presence cleanly.',
    },
    highlights: {
      zh: ['静态优先与边缘缓存分发', '无第三方广告与行为追踪', '规划纳入后续开源发布周期'],
      en: ['Static-first edge distribution', 'Zero third-party ads or tracking', 'Scheduled for future open-source cycle'],
    },
    focusTags: ['Web', 'Cloudflare', 'Open Source'],
  },
];

export const STANDARDS: StandardItem[] = [
  {
    code: '01',
    title: { zh: '性能与简洁优先', en: 'Performance by Restraint' },
    desc: {
      zh: '不堆叠无意义的动效与依赖。每一项功能与抽象都必须为可衡量的体验或可靠性带来价值。',
      en: 'Every dependency and abstraction must earn its keep through measurable clarity, speed, or reliability.',
    },
  },
  {
    code: '02',
    title: { zh: '隐私边界清晰', en: 'Clear Privacy Boundaries' },
    desc: {
      zh: '坚持最小权限与本地优先原则，不默认埋点追踪用户行为，将数据的知情权与控制权交还给用户。',
      en: 'Least-privilege and local-first by default—no hidden behavioral tracking, keeping control with the user.',
    },
  },
  {
    code: '03',
    title: { zh: '可复现的工程交付', en: 'Reproducible Delivery' },
    desc: {
      zh: '推行类型检查、自动化构建、清晰变更记录与语义化版本管理，让每一次迭代都可回溯、可验证。',
      en: 'Strict typing, automated builds, readable changelogs, and semantic versioning so every release is verifiable.',
    },
  },
  {
    code: '04',
    title: { zh: '长期维护思维', en: 'Long-Term Maintainability' },
    desc: {
      zh: '以「一年后依然易于读懂和修改」为代码评审基线，兼顾代码整洁度、边界处理与清晰文档。',
      en: 'We write code meant to be read and evolved a year from now—clean boundaries, careful edge cases, clear docs.',
    },
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    date: '2026-12-23',
    tag: { zh: '设立', en: 'Founded' },
    title: {
      zh: '东阳韧核科技有限公司正式成立',
      en: 'Dongyang Renhe Technology Co., Ltd. Incorporated',
    },
    desc: {
      zh: '完成法人主体设立，落户浙江省金华市东阳市，确立软件开发与信息技术服务主营方向。',
      en: 'Formally registered in Dongyang, Zhejiang, China, focusing on software development and information technology services.',
    },
  },
  {
    date: '2026-12-29',
    tag: { zh: '基础建设', en: 'Launch' },
    title: {
      zh: '官方网站与 GitHub 主页启动',
      en: 'Official Website & GitHub Presence Initialized',
    },
    desc: {
      zh: '建立双语官方网站与 GitHub 仓库入口，完善企业核验与公开透明的信息规范。',
      en: 'Launched our bilingual corporate portal and GitHub home with clear disclosure and engineering standards.',
    },
  },
  {
    date: '2027 Q1',
    tag: { zh: '进行中', en: 'Upcoming' },
    title: {
      zh: '首批自研软件与工具仓库陆续开放',
      en: 'First Wave of Software Repositories',
    },
    desc: {
      zh: '跨平台效率应用与命令行工具链正处于研发与内部验证阶段，稳定后将陆续公开源码仓库与发布说明。',
      en: 'Cross-platform productivity apps and CLI engineering tools are under active development and will be published progressively.',
    },
  },
];

export const CAREERS: CareerRole[] = [
  {
    id: 'fullstack-native',
    department: { zh: '软件研发', en: 'Engineering' },
    title: {
      zh: '全栈 / 跨平台客户端工程师',
      en: 'Full-Stack / Cross-Platform Engineer',
    },
    type: { zh: '全职 / 合作', en: 'Full-Time / Contract' },
    location: { zh: '远程优先 · 浙江东阳', en: 'Remote-First · Dongyang, CN' },
    summary: {
      zh: '深度参与自研效率软件与桌面 / 移动端产品从架构设计、核心实现到性能调优的完整生命周期。',
      en: 'Own end-to-end architecture, implementation, and performance tuning across our native and cross-platform productivity software.',
    },
    responsibilities: {
      zh: [
        '负责桌面端、移动端或 Web 核心功能的设计、编码与自动化验证；',
        '持续关注冷启动耗时、内存占用与动画流畅度，打磨扎实的用户体验；',
        '参与技术选型、模块边界设计与代码评审，沉淀可复用的工程实践；',
        '配合发版流程编写简洁清晰的用户与开发者文档。',
      ],
      en: [
        'Design, implement, and verify core features across desktop, mobile, and web applications;',
        'Measure and optimize startup latency, memory footprint, and interaction responsiveness;',
        'Drive technical architecture, clean module boundaries, and pragmatic code reviews;',
        'Maintain clear technical specifications and release documentation.',
      ],
    },
    requirements: {
      zh: [
        '具备扎实的 TypeScript / React 或原生客户端（Swift / Kotlin / Rust / Tauri / Flutter 之一）项目经验；',
        '对状态管理、本地数据存储、网络边界与异常处理有严谨习惯；',
        '具备良好的异步书面沟通能力，能够独立拆解问题并高质量交付；',
        '对软件审美、细节打磨与隐私保护有真诚追求。',
      ],
      en: [
        'Strong hands-on experience in TypeScript/React or native/cross-platform stacks (Swift, Kotlin, Rust, Tauri, or Flutter);',
        'Disciplined approach to state management, local storage, networking edge cases, and error handling;',
        'Clear written async communication and strong ownership from specification to release;',
        'Genuine care for software craft, responsiveness, and user privacy.',
      ],
    },
    bonus: {
      zh: ['有个人开源项目、上架应用或独立工具开发经历', '熟悉 Cloudflare Workers / Pages 或 CI/CD 自动化'],
      en: ['Published open-source projects, shipped apps, or independent developer tools', 'Familiarity with Cloudflare Workers/Pages or CI/CD automation'],
    },
    mailSubject: {
      zh: '应聘：全栈 / 跨平台客户端工程师 - [你的名字]',
      en: 'Application: Full-Stack / Cross-Platform Engineer - [Your Name]',
    },
  },
  {
    id: 'systems-tooling',
    department: { zh: '工具链', en: 'Tooling' },
    title: {
      zh: '系统与研发工具工程师（Rust / TypeScript）',
      en: 'Systems & Tooling Engineer (Rust / TypeScript)',
    },
    type: { zh: '全职 / 兼职顾问', en: 'Full-Time / Part-Time' },
    location: { zh: '远程协作', en: 'Remote' },
    summary: {
      zh: '负责命令行工具、构建流水线、诊断组件与跨平台核心库的设计与实现，提升产品可靠性与交付效率。',
      en: 'Build fast command-line tools, build automation, diagnostics, and shared core libraries that elevate software reliability and speed.',
    },
    responsibilities: {
      zh: [
        '开发跨平台 CLI 工具及自动化脚本，确保在 Windows、macOS、Linux 上行为一致；',
        '优化仓库构建、测试、打包与双端静态/二进制发布流程；',
        '编写高性能数据处理与配置校验模块，完善边界测试与错误提示；',
        '协助建立公开仓库的贡献指南、版本策略与安全检查基线。',
      ],
      en: [
        'Build cross-platform CLI utilities with consistent behavior across Windows, macOS, and Linux;',
        'Streamline build, testing, packaging, and multi-target release pipelines;',
        'Develop reliable data parsing and validation libraries with helpful diagnostics;',
        'Help establish contributor guides, versioning policy, and security checks for public repos.',
      ],
    },
    requirements: {
      zh: [
        '熟悉 Rust、Go 或 TypeScript（Node.js）至少一门语言，注重性能与可维护性；',
        '熟悉 Git 工作流、GitHub Actions 及主流包管理与构建工具；',
        '有跨平台路径、编码、权限及终端交互细节处理经验；',
        '喜欢把复杂繁琐流程收敛为简单可靠的命令行接口。',
      ],
      en: [
        'Proficiency in Rust, Go, or TypeScript (Node.js) with strong focus on performance and clarity;',
        'Solid experience with Git workflows, GitHub Actions, and modern build toolchains;',
        'Attention to cross-platform filesystem, encoding, permission, and terminal nuances;',
        'A knack for turning complex procedures into simple, predictable interfaces.',
      ],
    },
    bonus: {
      zh: ['有开发者工具、编译器/解析器或静态分析工具经验', '乐于撰写简洁准确的中英文技术文档'],
      en: ['Background in developer tools, parsers, or static analysis', 'Comfortable writing concise bilingual technical documentation'],
    },
    mailSubject: {
      zh: '应聘：系统与研发工具工程师 - [你的名字]',
      en: 'Application: Systems & Tooling Engineer - [Your Name]',
    },
  },
  {
    id: 'product-designer',
    department: { zh: '设计与体验', en: 'Design' },
    title: {
      zh: '产品与界面设计师',
      en: 'Product & Interface Designer',
    },
    type: { zh: '项目制 / 兼职合作', en: 'Project / Part-Time' },
    location: { zh: '远程协作', en: 'Remote' },
    summary: {
      zh: '塑造韧核科技的品牌视觉与软件界面语言，追求清晰的信息层级、克制的视觉表达与精致的细节质感。',
      en: 'Shape RenheTech’s visual language and software interfaces—prioritizing hierarchy, restraint, accessibility, and tactile polish.',
    },
    responsibilities: {
      zh: [
        '参与软件产品交互流程梳理、线框原型及高保真 UI 设计；',
        '维护跨平台与 Web 端统一的设计规范（排版、色彩、白天/黑夜主题、图标）；',
        '与工程师紧密协作，跟进还原度、响应式适配与微交互手感；',
        '为官网与开源仓库提供克制、专业、辨识度高的视觉物料。',
      ],
      en: [
        'Craft interaction flows, wireframes, and high-fidelity UI across desktop, mobile, and web;',
        'Maintain cohesive design tokens for typography, spacing, icons, and light/dark parity;',
        'Partner closely with engineers on implementation fidelity and responsive ergonomics;',
        'Design restrained, recognizable visuals for web presence and open-source releases.',
      ],
    },
    requirements: {
      zh: [
        '拥有优秀的作品集，能体现扎实的信息架构与网格排版功底；',
        '熟练使用 Figma，理解组件化设计与开发交付协作流程；',
        '理解浅色与深色模式下的对比度、可访问性与中文/英文混排细节；',
        '偏好简洁实用、拒绝过度装饰的现代软件设计风格。',
      ],
      en: [
        'A sharp portfolio demonstrating information hierarchy, grid discipline, and visual restraint;',
        'Fluency in Figma and component-driven design handoff;',
        'Strong eye for light/dark contrast, accessibility, and bilingual CJK/Latin typography;',
        'Appreciation for calm, utilitarian modern software aesthetics.',
      ],
    },
    bonus: {
      zh: ['具备基础 HTML / CSS / Tailwind 前端实现能力', '有桌面工具或开发者产品设计经验'],
      en: ['Working familiarity with HTML, CSS, or Tailwind', 'Experience designing developer tools or desktop utilities'],
    },
    mailSubject: {
      zh: '应聘：产品与界面设计师 - [你的名字]',
      en: 'Application: Product & Interface Designer - [Your Name]',
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    q: {
      zh: '韧核科技（RenheTech）是一家什么公司？',
      en: 'Who is RenheTech (Dongyang Renhe Technology Co., Ltd.)?',
    },
    a: {
      zh: '东阳韧核科技有限公司（Dongyang Renhe Technology Co., Ltd.）是一家依法设立于浙江省金华市东阳市的软件企业，主营业务为软件开发与信息技术服务，专注于打造务实、克制、高性能且可信赖的软件产品与工程工具。',
      en: 'Dongyang Renhe Technology Co., Ltd. (RenheTech) is a registered software company based in Dongyang, Zhejiang, China. We focus on software development and information technology services, delivering pragmatic, restrained, high-performance tools.',
    },
  },
  {
    q: {
      zh: '现在可以在哪里下载软件或查看源代码？',
      en: 'Where can I find your software releases or source code?',
    },
    a: {
      zh: '我们所有的后续软件项目与开源仓库都将统一托管在 GitHub 主页下。当前首批软件仍处于积极研发与验证阶段，官网不会放置未就绪的占位下载链接；项目达到发布标准后，入口会自动更新。',
      en: 'Upcoming software repositories will be hosted on our GitHub profile. Our initial wave of projects is currently in active development—we intentionally avoid placeholder downloads and will publish real repository links once ready.',
    },
    link: {
      label: COMPANY.githubHandle,
      href: COMPANY.githubUrl,
    },
  },
  {
    q: {
      zh: '如何联系商务合作或技术支持？',
      en: 'How do I reach you for technical support or partnerships?',
    },
    a: {
      zh: '请直接发送邮件至我们的官方工作邮箱 jiangwangjun@renhe123.cn。无论是软件技术支持还是业务咨询，通常会在 1–3 个工作日内回复。',
      en: 'Email our official work address at jiangwangjun@renhe123.cn. Whether it is technical support or a business inquiry, we typically respond within 1–3 business days.',
    },
  },
  {
    q: {
      zh: '如何应聘人才招聘页面列出的岗位？',
      en: 'How do I apply for an open role listed on the Careers section?',
    },
    a: {
      zh: '将您的简历、代表作品集或 GitHub 主页链接发送至 jiangwangjun@renhe123.cn，并注明岗位名称与偏好的合作方式（全职 / 兼职 / 项目制）。不需要冗长的求职模板，几句直白的自我介绍和真实做过的项目最能打动我们。',
      en: 'Send your CV, portfolio, or GitHub profile to jiangwangjun@renhe123.cn with the role title and preferred arrangement. Skip formal cover-letter templates—a short note and links to work you are proud of go the furthest.',
    },
  },
  {
    q: {
      zh: '本官方网站会收集访客隐私数据吗？',
      en: 'Does this website collect any personal visitor data?',
    },
    a: {
      zh: '不会。本网站为纯静态站点，没有用户追踪脚本、广告代码或隐藏表单；仅在您手动切换语言或白天/黑夜模式时，于浏览器本地（localStorage）保存相应偏好，数据不会上传至任何服务器。',
      en: 'No. This is a pure static site with zero analytics trackers, ads, or hidden forms. Only your manually selected language and theme preferences are stored locally in your browser via localStorage.',
    },
  },
];

export const COPY = {
  zh: {
    brand: COMPANY.shortNameZh,
    metaFounded: '设立 2026',
    metaLocation: '浙江 · 东阳',
    nav: [
      { id: 'overview', label: '概览' },
      { id: 'capabilities', label: '能力' },
      { id: 'software', label: '项目' },
      { id: 'about', label: '历程' },
      { id: 'careers', label: '招聘' },
    ],
    hero: {
      headline: '务实、克制、高性能、可信赖的软件交付',
      subheadline:
        '韧核科技专注于软件开发与信息技术服务。我们告别浮躁与臃肿，打造真正耐用、安静而迅捷的数字工具。',
      primaryCta: '浏览 GitHub 主页',
      secondaryCta: '联系与合作',
    },
    manifesto: {
      headline: '在这个越来越喧嚣的软件时代，"干净好用的工具"竟成了稀缺品。',
      lead: '我们每天打开十几个应用，却常常被本不该属于它们的打扰耗尽精力——于是韧核科技决定逆流而上，把软件变回原本该有的样子。',
      painTitle: '当下商业软件的通病',
      painItems: [
        {
          title: '臃肿与迟缓',
          desc: '做一个简单任务，却要背负几百兆的安装包、层层嵌套的菜单和永远退不干净的后台驻留。',
        },
        {
          title: '打扰与劫持',
          desc: '开屏广告、诱导弹窗、无休止的通知红点与暗箱订阅，正在偷走原本属于思考的注意力。',
        },
        {
          title: '失控与消耗',
          desc: '为了短期 KPI 频繁推翻交互、过度索取权限与隐私，让用户不得不反复为软件本身买单。',
        },
      ],
      promiseTitle: '韧核科技的回答',
      promiseItems: [
        {
          label: '务实',
          desc: '每一行代码只为解决真实问题而生，不堆砌炫技功能，不让用户替多余的复杂度付出时间成本。',
        },
        {
          label: '克制',
          desc: '无弹窗、无暗黑套路、无无关打扰。把安静还给屏幕，让界面只留下此刻真正重要的信息。',
        },
        {
          label: '高性能',
          desc: '毫秒级响应、轻量资源占用、顺滑自然的交互节奏——快到你几乎察觉不到工具的存在。',
        },
        {
          label: '可信赖',
          desc: '边界清晰的隐私承诺、可复现的工程质量与长期维护心态，数据始终牢牢掌握在你自己手中。',
        },
      ],
      visionQuote:
        '好的软件应该像一把打磨趁手的木工刨、一盏不刺眼的台灯——打开即用，用完即退，陪你度过许多年，安静而笃定地托住每一次创造。',
      visionSub: '这就是我们正在逐行写下的未来：让效率回归平静，让技术真正服务于人。',
    },
    capabilities: {
      title: '核心业务与能力',
      subtitle: '围绕真实软件工程需求，提供端到端的研发、工具化与持续维护能力。',
    },
    software: {
      title: '软件项目与仓库目录',
      subtitle: '所有项目源码完成后将陆续公开至 GitHub 主页。',
      statusInDev: '开发中',
      statusPlanned: '规划中',
      repoPending: '仓库待公开',
      viewGithub: '前往 GitHub 查看',
    },
    standards: {
      title: '工程标准与承诺',
      subtitle: '比起华丽口号，我们更在意软件在真实环境中的速度、边界与长期可维护性。',
    },
    about: {
      title: '关于韧核科技与历程',
      story: [
        '东阳韧核科技有限公司成立于 2026 年底，是一家聚焦工程实用性与长期价值的软件公司。我们相信优秀的软件应当安静、迅速、尊重用户的时间与隐私，在日复一日的使用中经得起考验。',
        '无论是桌面与移动客户端、命令行研发工具，还是轻量化 Web 服务，我们都坚持小步迭代、清晰文档与自动化交付，致力于为用户与合作伙伴提供可信赖的技术产品。',
      ],
      milestonesTitle: '公司历程',
      entityTitle: '企业登记信息',
      entityFields: [
        { label: '企业名称（中文）', value: COMPANY.legalNameZh },
        { label: '企业名称（英文）', value: COMPANY.legalNameEn },
        { label: '统一社会信用代码', value: COMPANY.uscc, mono: true },
        { label: '成立日期', value: COMPANY.foundedDate, mono: true },
        { label: '主营业务', value: COMPANY.businessScope.zh },
        { label: '办公地址（中文）', value: COMPANY.addressZh },
        { label: '办公地址（英文）', value: COMPANY.addressEn },
        { label: '邮政编码', value: COMPANY.postalCode, mono: true },
        { label: '工作邮箱', value: COMPANY.workEmail, mono: true, href: `mailto:${COMPANY.workEmail}` },
      ],
    },
    careers: {
      title: '人才招聘',
      subtitle:
        '我们正在寻找重视工程品质、具备独立思考与自驱力的同行者。没有冗长的层级与无意义的会议，以成果和清晰的书面沟通为协作基础。',
      cultureHighlights: [
        { title: '远程优先', desc: '关注交付质量而非工位打卡，支持灵活异步协作。' },
        { title: '高工程标准', desc: '重视性能、可测试性与长期可读性，拒绝为了赶进度堆砌技术债。' },
        { title: '直接透明', desc: '直接与核心研发对话，决策链条短，贡献与成长清晰可见。' },
      ],
      respLabel: '岗位职责',
      reqLabel: '基本要求',
      bonusLabel: '加分项',
      applyBtn: '邮件投递',
      openNote: '暂无完全匹配的岗位？也欢迎附上你的作品集或 GitHub 链接主动联系我们。',
      generalApply: '发送自荐邮件',
      generalSubject: '自荐 / 合作交流 - [你的名字]',
    },
    faq: {
      title: '常见问题',
      subtitle: '关于公司主体、软件发布、企业核验与招聘流程的常见说明。',
    },
    contact: {
      title: '联系与技术支持',
      desc: '如需商务合作、软件技术支持、招聘投递或企业主体核验，欢迎直接发送邮件联系我们。',
      responseHint: '通常在 1–3 个工作日内回复',
    },
    footer: {
      tagline: '务实、克制、高性能、可信赖的软件交付。',
      cols: {
        compliance: '合规与代码',
        contact: '联系方式',
      },
      privacy: '隐私声明',
      support: '技术支持',
      githubLabel: '代码托管',
      copyright: '© 2026 东阳韧核科技有限公司（RENHETECH）',
      usccLabel: '统一社会信用代码',
    },
    legal: {
      close: '关闭',
      privacyTitle: '隐私声明（Privacy Policy）',
      privacyBody: [
        '东阳韧核科技有限公司（Dongyang Renhe Technology Co., Ltd.）运营的本官方网站为纯静态信息展示页面，不设置用户账户体系，不使用第三方广告或行为追踪脚本，也不收集、存储或上传任何访客个人身份信息。',
        '为了改善阅读体验，页面仅在您的浏览器本地存储（localStorage）中保存您手动选择的「语言偏好（中文 / English）」与「主题模式（白天 / 黑夜）」。这些数据不会离开您的设备，您可随时通过浏览器设置清除。',
        '如您通过电子邮箱主动联系我们，我们仅会在处理您所咨询的企业核验、招聘、合作或技术支持事项的必要范围内使用相关通信内容。',
      ],
      supportTitle: '技术支持与联系',
      supportBody: [
        '如需咨询软件产品、报告问题或进行商务沟通，请直接发送邮件至我们的官方工作邮箱：',
        '我们通常会在收到邮件后的 1–3 个工作日内回复。',
      ],
      supportEntityLabel: '法定主体',
      supportEmailLabel: '官方邮箱',
      supportAddressLabel: '办公地址',
    },
    themeToggle: {
      toDark: '切换至黑夜模式',
      toLight: '切换至白天模式',
    },
    langToggle: {
      label: 'EN',
      aria: 'Switch language to English',
    },
  },
  en: {
    brand: COMPANY.shortNameEn,
    metaFounded: 'Est. 2026',
    metaLocation: 'Dongyang, CN',
    nav: [
      { id: 'overview', label: 'Overview' },
      { id: 'capabilities', label: 'Capabilities' },
      { id: 'software', label: 'Projects' },
      { id: 'about', label: 'Milestones' },
      { id: 'careers', label: 'Careers' },
    ],
    hero: {
      headline: 'Pragmatic, restrained, high-performance, dependable software delivery.',
      subheadline:
        'RenheTech focuses on software development and IT services—leaving bloat and noise behind to craft calm, fast, enduring tools.',
      primaryCta: 'Visit GitHub',
      secondaryCta: 'Contact Us',
    },
    manifesto: {
      headline: 'In a noisy software era, a calm and fast tool has become unexpectedly rare.',
      lead: 'We open dozens of apps every day, yet spend half our energy fighting distractions that should never have existed. RenheTech is built to bring software back to what it was meant to be.',
      painTitle: 'What went wrong with modern software',
      painItems: [
        {
          title: 'Bloat & sluggishness',
          desc: 'Hundreds of megabytes, labyrinthine menus, and lingering background processes just to finish one straightforward task.',
        },
        {
          title: 'Noise & attention theft',
          desc: 'Launch ads, dark-pattern popups, endless notification badges, and forced upsells steadily erode deep focus.',
        },
        {
          title: 'Churn & broken trust',
          desc: 'Over-broad permissions, opaque telemetry, and constant redesigns chase short-term metrics instead of lasting reliability.',
        },
      ],
      promiseTitle: 'The RenheTech standard',
      promiseItems: [
        {
          label: 'Pragmatic',
          desc: 'Every feature earns its place by solving a real problem—never forcing you to pay in time for unnecessary complexity.',
        },
        {
          label: 'Restrained',
          desc: 'No popups, no manipulative nudges, no visual clutter. Just a quiet workspace holding what matters right now.',
        },
        {
          label: 'High-Performance',
          desc: 'Instant response, lean resource footprint, and fluid ergonomics—fast enough that the tool fades into the background.',
        },
        {
          label: 'Dependable',
          desc: 'Clear privacy boundaries, reproducible engineering, and long-term maintenance so your data stays firmly yours.',
        },
      ],
      visionQuote:
        'Great software should feel like a well-balanced hand plane or a warm desk lamp—instant to pick up, quiet while you work, built to serve your craft faithfully for years.',
      visionSub: 'That is the future we are building line by line: calm efficiency, respectful technology, made for people.',
    },
    capabilities: {
      title: 'Capabilities & Services',
      subtitle: 'Focused end-to-end engineering, developer tooling, and dependable software lifecycle support.',
    },
    software: {
      title: 'Software & Repository Directory',
      subtitle: 'Source repositories will be published progressively on GitHub.',
      statusInDev: 'In Development',
      statusPlanned: 'Planned',
      repoPending: 'Repo pending',
      viewGithub: 'Open GitHub Profile',
    },
    standards: {
      title: 'How We Build',
      subtitle: 'Beyond slogans, we care about speed, clean privacy boundaries, and code that stays readable over time.',
    },
    about: {
      title: 'About & Milestones',
      story: [
        'Incorporated in late 2026 in Dongyang, Zhejiang, Dongyang Renhe Technology Co., Ltd. is a software company centered on engineering pragmatism and lasting utility. We believe dependable software should be calm, fast, and respectful of user time and privacy.',
        'Across native desktop/mobile apps, command-line tooling, and lightweight web services, we favor small verified releases, clear documentation, and maintainable architecture.',
      ],
      milestonesTitle: 'Milestones',
      entityTitle: 'Corporate Registration',
      entityFields: [
        { label: 'Legal Name (Chinese)', value: COMPANY.legalNameZh },
        { label: 'Legal Name (English)', value: COMPANY.legalNameEn },
        { label: 'Unified Social Credit Code', value: COMPANY.uscc, mono: true },
        { label: 'Date of Incorporation', value: COMPANY.foundedDate, mono: true },
        { label: 'Primary Business', value: COMPANY.businessScope.en },
        { label: 'Office Address (Chinese)', value: COMPANY.addressZh },
        { label: 'Office Address (English)', value: COMPANY.addressEn },
        { label: 'Postal Code', value: COMPANY.postalCode, mono: true },
        { label: 'Work Email', value: COMPANY.workEmail, mono: true, href: `mailto:${COMPANY.workEmail}` },
      ],
    },
    careers: {
      title: 'Join RenheTech',
      subtitle:
        'We welcome engineers and designers who value software craft, clarity, and autonomy. No bloated hierarchy or endless meetings—just thoughtful written collaboration and solid shipping.',
      cultureHighlights: [
        { title: 'Remote-First', desc: 'Outcome-driven async collaboration without unnecessary attendance theater.' },
        { title: 'High Craft Bar', desc: 'Performance, maintainability, and clean edge-case handling come before shortcuts.' },
        { title: 'Direct & Transparent', desc: 'Short decision loops, clear ownership, and honest engineering feedback.' },
      ],
      respLabel: 'Responsibilities',
      reqLabel: 'Requirements',
      bonusLabel: 'Nice to Have',
      applyBtn: 'Apply via Email',
      openNote: 'Do not see an exact match? Send your portfolio or GitHub profile—we are always glad to meet thoughtful builders.',
      generalApply: 'Send Open Application',
      generalSubject: 'Open Application / Collaboration - [Your Name]',
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Quick answers about our company, upcoming releases, entity verification, and hiring.',
    },
    contact: {
      title: 'Contact & Technical Support',
      desc: 'For partnerships, technical support, job applications, or corporate verification, reach us directly via email.',
      responseHint: 'Typical reply within 1–3 business days',
    },
    footer: {
      tagline: 'Pragmatic, restrained, high-performance, dependable software delivery.',
      cols: {
        compliance: 'Compliance & Code',
        contact: 'Contact',
      },
      privacy: 'Privacy Policy',
      support: 'Support',
      githubLabel: 'Source Code',
      copyright: '© 2026 Dongyang Renhe Technology Co., Ltd. (RENHETECH)',
      usccLabel: 'USCC',
    },
    legal: {
      close: 'Close',
      privacyTitle: 'Privacy Policy',
      privacyBody: [
        'This official website operated by Dongyang Renhe Technology Co., Ltd. (RenheTech) is a static informational site. It does not offer user accounts, does not use third-party advertising or behavioral tracking scripts, and does not collect, store, or transmit personal visitor data.',
        'For reading convenience, only your chosen language preference (English / 中文) and theme mode (Light / Dark) are saved locally in your browser via localStorage. That data never leaves your device and may be cleared at any time in your browser settings.',
        'If you contact us by email, we use the message solely to respond to your verification, recruiting, business, or technical support request.',
      ],
      supportTitle: 'Technical Support',
      supportBody: [
        'For software inquiries, bug reports, or partnership discussions, please email our official work address:',
        'We typically respond within 1–3 business days.',
      ],
      supportEntityLabel: 'Legal Entity',
      supportEmailLabel: 'Work Email',
      supportAddressLabel: 'Office Address',
    },
    themeToggle: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    langToggle: {
      label: '中',
      aria: '切换语言为中文',
    },
  },
} as const;
