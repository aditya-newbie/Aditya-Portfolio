export interface Profile {
  name: string | null
  role: string
  location: string | null
  background: string
  status: string
  headline: string
  summary: string
  email: string | null
  githubUrl: string | null
  linkedinUrl: string | null
  resumeUrl: string | null
}

export interface ProjectMeta {
  label: string
  value: string
}

export interface ProjectHighlight {
  title: string
  detail: string
}

export interface Project {
  id: string
  title: string
  subtitle?: string
  category: string
  description: string
  technologies: string[]
  featured?: boolean
  meta: ProjectMeta[]
  highlights: ProjectHighlight[]
  /** Optional path to a real screenshot (e.g. imported asset or public path). */
  screenshot: string | null
  screenshotAlt?: string
  liveUrl: string | null
  repoUrl: string | null
}

export interface SkillGroup {
  id: string
  title: string
  subtitle: string
  tone: 'primary' | 'familiar' | 'exploring'
  skills: string[]
}

export type InterestIconKey = 'layers' | 'activity' | 'gauge' | 'server'

export interface LearningInterest {
  id: string
  title: string
  description: string
  tag: string
  icon: InterestIconKey
}

export interface Principle {
  id: string
  title: string
  description: string
}

export interface NavItem {
  id: string
  label: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'exploring', label: 'Exploring' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

/**
 * Single source of truth for personal details, projects, and links.
 */
export const PROFILE: Profile = {
  name: 'Aditya Gupta',
  role: 'Frontend Developer',
  location: 'Bihar, India',
  background: 'Self-taught',
  status: 'Open to internships & junior roles',
  headline: 'Frontend developer building with React & TypeScript.',
  summary:
    'Self-taught developer building React and TypeScript web applications with Tailwind CSS, Zustand, TanStack Query, IndexedDB, and interactive financial charting. Currently studying React internals and rendering behavior while expanding into backend development.',
  email: 'adityagupta3974@gmail.com',
  githubUrl: 'https://github.com/aditya-newbie',
  linkedinUrl: 'https://www.linkedin.com/in/aditya-gupta-b84a7044a/',
  resumeUrl: `${import.meta.env.BASE_URL}Aditya_Resume.pdf`,
}

export const PROFILE_SNAPSHOT: { label: string; value: string }[] = [
  { label: 'Name', value: 'Aditya Gupta' },
  { label: 'Location', value: 'Bihar, India' },
  { label: 'Primary', value: 'JS · TS · React · Tailwind' },
  { label: 'Main project', value: 'Cryptora' },
  { label: 'Exploring', value: 'React internals & backend' },
  { label: 'Availability', value: 'Internships & junior roles' },
]

export const PROJECTS: Project[] = [
  {
    id: 'cryptora',
    title: 'Cryptora',
    subtitle: 'Crypto Market Intelligence & Paper Trading Web App',
    category: 'Featured Project',
    description:
      'A client-side cryptocurrency analytics and paper trading web application built with React and TypeScript across dedicated Dashboard, Market, Asset Details, Trading, Portfolio, and Watchlist views.',
    technologies: [
      'React',
      'TypeScript',
      'React Router',
      'Tailwind CSS',
      'Zustand',
      'TanStack Query',
      'IndexedDB',
      'TradingView Lightweight Charts',
      'Recharts',
      'Day.js',
      'Sonner',
      'Vite',
    ],
    featured: true,
    meta: [
      { label: 'Type', value: 'Market intelligence & paper trading SPA' },
      { label: 'APIs', value: 'CoinGecko · GeckoTerminal' },
      { label: 'Storage', value: 'IndexedDB local schema' },
      { label: 'Scope', value: 'Main project' },
    ],
    highlights: [
      {
        title: 'Multi-View SPA Architecture',
        detail:
          'Built a client-side cryptocurrency analytics and paper trading web application using React, TypeScript, and React Router across dedicated views for Dashboard, Market, Asset Details, Trading, Portfolio, and Watchlist.',
      },
      {
        title: 'Interactive Financial Charting',
        detail:
          'Integrated TradingView Lightweight Charts for multi-pane candlestick and volume histograms alongside Recharts for asset analytics and portfolio performance visualization.',
      },
      {
        title: 'API Integration & Data Caching',
        detail:
          'Connected live market and DEX pool data from CoinGecko and GeckoTerminal REST APIs with TanStack Query (useQuery / queryOptions) and IndexedDB-backed caching.',
      },
      {
        title: 'Client-Side Paper Trading Engine',
        detail:
          'Designed a local IndexedDB schema (users, holdings, transaction, and portfolio performance stores) supporting bidirectional fiat-to-token conversions, weighted average purchase price tracking, and discriminated-union trade records (buy, sell, swap).',
      },
      {
        title: 'Persistent Theming & Compact UI',
        detail:
          'Implemented a light/dark theme engine using Zustand synced to Tailwind CSS custom properties and chart/toast consumers (TradingView, Recharts, Sonner), paired with compact single-row asset headers to maximize chart visibility.',
      },
    ],
    screenshot: `${import.meta.env.BASE_URL}cryptora_collage_album.png`,
    screenshotAlt:
      'Collage of four Cryptora screens showing Portfolio, Dashboard overview, Market asset detail, and Trading views',
    liveUrl: null,
    repoUrl: 'https://github.com/aditya-newbie/Cryptora',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core web languages used across my projects.',
    tone: 'primary',
    skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Primary UI framework, client-side routing, and styling.',
    tone: 'primary',
    skills: ['React', 'React Router', 'Tailwind CSS'],
  },
  {
    id: 'state-data',
    title: 'State & Data',
    subtitle: 'Client state, server caching, browser storage, and APIs.',
    tone: 'familiar',
    skills: ['Zustand', 'TanStack Query', 'IndexedDB', 'REST APIs Consumption'],
  },
  {
    id: 'libraries',
    title: 'Libraries',
    subtitle: 'Financial charting, analytics visualizations, dates, and toasts.',
    tone: 'familiar',
    skills: ['TradingView Lightweight Charts', 'Recharts', 'Day.js', 'Sonner'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, repository workflow, and build tooling.',
    tone: 'familiar',
    skills: ['Git', 'GitHub', 'Vite'],
  },
  {
    id: 'exploring',
    title: 'Currently Exploring',
    subtitle: 'Areas I am actively studying to build deeper judgment.',
    tone: 'exploring',
    skills: [
      'React Internals',
      'Rendering Behavior',
      'Optimization',
      'Backend Development',
    ],
  },
]

export const LEARNING_INTERESTS: LearningInterest[] = [
  {
    id: 'react-internals',
    title: 'React Internals',
    description:
      'Exploring how React structures component trees, schedules work, and reconciles updates between renders.',
    tag: 'Core model',
    icon: 'layers',
  },
  {
    id: 'rendering-behavior',
    title: 'Rendering Behavior',
    description:
      'Studying what triggers re-renders, how state placement influences updates, and how React commits changes to the DOM.',
    tag: 'Mental model',
    icon: 'activity',
  },
  {
    id: 'optimization',
    title: 'Performance & Optimization',
    description:
      'Learning how to spot unnecessary work, measure behavior before optimizing, and keep interfaces responsive.',
    tag: 'Engineering craft',
    icon: 'gauge',
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description:
      'Expanding beyond the client to better understand server logic, data persistence, and how frontend and backend layers connect.',
    tag: 'Expanding scope',
    icon: 'server',
  },
]

export const PRINCIPLES: Principle[] = [
  {
    id: 'clarity',
    title: 'Readable over clever',
    description:
      'Small, straightforward components with clear types that are easy to revisit and maintain.',
  },
  {
    id: 'fundamentals',
    title: 'Understand the fundamentals',
    description:
      'Taking time to learn how the platform and framework behave instead of copying abstractions blindly.',
  },
  {
    id: 'accessibility',
    title: 'Semantic & accessible by default',
    description:
      'Proper HTML landmarks, keyboard focus states, legible contrast, and responsive layouts.',
  },
  {
    id: 'restraint',
    title: 'Proportional architecture',
    description:
      'Avoiding unnecessary dependencies and keeping structure matched to the size of the project.',
  },
]
