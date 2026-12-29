/**
 * site.config.ts
 * Single source of truth. Every asset path, every word of copy, every project,
 * every tunable, all of it lives in this one file.
 *
 * ─── WHAT IS IN HERE, IN ORDER ───────────────────────────────────────────────
 *
 *   ASSETS            logos, icons, defaults
 *   BRAND             name, tagline, contact
 *   MUSIC PLAYER      track, metadata, drawer peek behaviour
 *   LEADERSHIP        team page people (drives whether the Team nav link shows)
 *   ACCOUNT DELETION  Apps Script endpoint
 *   NAVIGATION        top nav links
 *   HOME PAGE         hero copy
 *   HOME SECTIONS     the panels below the hero
 *   PROJECTS PAGE     headings and section labels
 *   BACKGROUND LOGO   decorative logo placement
 *   TECH BADGES       badge colours and logos
 *   PROJECT TYPES     status, visibility, platform
 *   PRIVACY TYPES     shape of a project's privacy block
 *   PROJECT SHAPE     the ProjectConfig interface
 *   PROJECTS          every project
 *   STATUS PAGES      auth and email confirmation screens
 *   SHAPE TIMELINE    hero particle morph schedule
 *   VISUALIZER        music player boom windows
 *   VOICE ORB         swatches, motion, keyboard bindings
 *   FEATURE FLAGS     on and off switches
 *
 * Everything is reachable through the barrel:
 *   import { homeSections, ORB_SWATCHES, shapeTimeline } from '@/config'
 *
 * The one import at the top is TYPE ONLY. It is erased at compile time, so
 * there is no runtime dependency on the particle system and no import cycle.
 */

import { ShapeName } from "../particles"



// ─────────────────────────────────────────────────────────────────────────────
// ASSETS   all paths relative to /public
// ─────────────────────────────────────────────────────────────────────────────

export const assets = {
  // Brand logos
  logoAnimated: '/logos/light.svg',        // animated brand logo (nav / about)
  logoStatic: '/logos/stlabslogo.svg',   // static fallback
  logoMark: '/logos/stlabs-mark.svg',  // icon only mark

  // Resolve / loading screen
  resolveGif: '/logos/light.svg',

  // Tech / partner logos (custom, not shields.io)
  phaserLogo: '/logos/phaser.png',
  csharpLogo: '/logos/csharp.png',

  // Fallbacks used whenever a project has no cover or icon of its own
  defaultCover: '/defaults/cover.png',     // 1280x720 recommended, 16:9
  defaultIcon: '/defaults/icon.png',      // 256x256 square

  // Per project app icons. Add a key here, then point a project's
  // appIconPath at it, for example: appIconPath: assets.icons.projectKin
  icons: {
    ClasherST: '/icons/clasherst.png',
    projectBlinkoAdmin: '/icons/blinko-admin.png',
    projectVault: '/icons/project-vault.png',
    projectKin: '/icons/project-kin.png',
    projectFunnyCalculator: '/icons/projectFunnyCalculator.png',
    projectRawIntel: '',
  },
} as const

// ─────────────────────────────────────────────────────────────────────────────
// BRAND
// ─────────────────────────────────────────────────────────────────────────────

export const brand = {
  name: 'Stateless Labs',
  shortName: 'STLABS',
  tagline: 'Execution on Creative Ideas',
  description: 'A studio for the ideas that refuse to leave you alone. Bring the rough version, leave with something real.',
  email: 'info@stateless-labs.com',
  privacyEmail: 'info@stateless-labs.com',
  url: 'https://stateless-labs.com',
} as const

// ─────────────────────────────────────────────────────────────────────────────
// MUSIC PLAYER
// ─────────────────────────────────────────────────────────────────────────────

export const musicConfig = {
  // Drop your audio file in /public/music/ and update src:
  src: '/music/Going Quantum x Psychic Type - Rare [Monstercat Release].mp3',

  // Metadata, update these to match your track:
  title: 'Rare',
  artist: 'Going Quantum x Psychic Type',
  album: 'Monstercat',

  // Album art, drop image in /public/music/ and update path.
  // Set to '' to use the animated vinyl SVG fallback.
  albumArt: '/music/albumart.jpg',

  // ── Drawer peek on load ────────────────────────────────────────────────────
  // The player slides open by itself shortly after the page settles so nobody
  // misses it, then slides away again. The first click, tap, or key press
  // cancels the retreat and hands control back to the visitor.
  autoPeek: true,
  autoPeekDelayMs: 900,    // wait this long after mount before opening
  autoPeekHoldMs: 3200,   // stay open this long before sliding away
} as const

// ─────────────────────────────────────────────────────────────────────────────
// LEADERSHIP / TEAM
// ─────────────────────────────────────────────────────────────────────────────
// Images go in /public/team/. The Team nav link only appears once this array
// has someone in it, so an empty roster never shows an empty page.
//
// Easter eggs: set alterEnabled true plus alterImage and alterGithub, then run
// showAlter('Name') in the browser console. The hidden chairperson is revealed
// with showRealHead().

export const leadership = Object.assign(
  [
    // {
    //   name:         'Your Name',
    //   role:         'Founder',
    //   title:        'Founder and Engineer',
    //   bio:          'Short bio here.',
    //   image:        '/team/you.jpg',
    //   linkedin:     'https://linkedin.com/in/yourhandle',
    //   accent:       '#00FFB2',
    //   region:       'London',
    //   alterEnabled: true,
    //   alterImage:   '/team/you-alt.jpg',
    //   alterName:    'Alt Name',
    //   alterTitle:   'Alt Title',
    //   alterBio:     'Alt bio.',
    //   alterGithub:  'https://github.com/yourhandle',
    // },
  ],
  {
    // trueChairPerson: {
    //   name:   'Hidden Name',
    //   role:   'True Chairperson',
    //   title:  'The one who knows',
    //   bio:    'Behind the curtain.',
    //   image:  '/team/chair.jpg',
    //   github: 'https://github.com/...',
    //   accent: '#FFB800',
    // },
  },
) as any

// ─────────────────────────────────────────────────────────────────────────────
// ACCOUNT DELETION
// ─────────────────────────────────────────────────────────────────────────────
// 1. Create a Google Apps Script web app using deletion-script.gs
// 2. Deploy it (Execute as: Me, Who has access: Anyone)
// 3. Paste the deployed URL below

export const deletionConfig = {
  scriptUrl: 'https://script.google.com/macros/s/AKfycbwamrZaND0uXaaVkEHr4meTsc6t6DE2M4Rm-WiIIhm7jXeflvAwekRcj_gRRFjGkG6gSw/exec',
} as const

// ─────────────────────────────────────────────────────────────────────────────
// STANDALONE DELETION PAGE
// ─────────────────────────────────────────────────────────────────────────────
// One address that covers every app, at /delete-account. The visitor picks the
// app from a dropdown instead of arriving on a per project URL.
//
// Both forms exist and both are useful. Per project pages, at
// /projects/<slug>/delete-account, are what you paste into a Play Store or App
// Store listing, because the store wants a URL specific to that app. This one
// is what you put in a footer, a support reply, or an email signature, where
// the person may not know or care which of your apps they are dealing with.
//
// Both POST to the same Apps Script endpoint in deletionConfig above and land
// in the same sheet, so there is one place to work through requests.

export interface StandaloneDeletionConfig {
  show: boolean
  /** Route for the page. Change it and the router follows. */
  path: string
  /** Adds a link to the top nav. Off by default, it is not a browsing page. */
  showInNav: boolean
  navLabel: string

  eyebrow: string
  heading: string
  subtext: string

  appLabel: string
  appPlaceholder: string
  identifierLabel: string
  identifierHint: string
  reasonLabel: string
  reasonPlaceholder: string
  confirmText: string
  submitLabel: string

  successHeading: string
  successBody: string
  /** Used in the warning notice and the success copy. */
  processingDays: number

  /**
   * Restrict the dropdown to these slugs. Omit and every project appears
   * except classified ones, whose existence is not advertised.
   */
  includeSlugs?: string[]
  /** Extra option for someone who cannot find their app in the list. */
  allowOther: boolean
  otherLabel: string
}

export const standaloneDeletion: StandaloneDeletionConfig = {
  show: true,
  path: '/delete-account',
  showInNav: false,
  navLabel: 'Delete account',

  eyebrow: 'Stateless Labs',
  heading: 'Delete your account',
  subtext: 'Pick the app, tell us how to find you, and the account and everything attached to it gets removed. No sign in required, and you do not have to explain yourself.',

  appLabel: 'Which app?',
  appPlaceholder: 'Choose an app',
  identifierLabel: 'Email address',
  identifierHint: 'Use the address you signed up with, otherwise the account cannot be matched.',
  reasonLabel: 'Reason for leaving',
  reasonPlaceholder: 'Optional. Genuinely useful if something went wrong.',
  confirmText: 'I understand this is permanent and that the data cannot be recovered afterwards.',
  submitLabel: 'Submit deletion request',

  successHeading: 'Request received',
  successBody: 'It is in the queue. The account and its data are removed within 30 days, and you get a confirmation at the address you gave.',
  processingDays: 30,

  allowOther: true,
  otherLabel: 'My app is not listed',
}


// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────────────────────────

export const nav = {
  links: [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    ...(leadership.length > 0 ? [{ label: 'Team', path: '/team' }] : []),
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// HOME PAGE   hero copy
// ─────────────────────────────────────────────────────────────────────────────
// headline supports \n for a manual line break.

export const homePage = {
  eyebrow: 'Creative Coding · Games · Internal Tooling · Fun Stuff',
  headline: 'Execution on\nCreative Ideas',
  subtext: 'You already have the idea. This is where it stops living in a notes app and turns into something people can open, use, and come back to. Everything ever shipped here is on this site, the wins and the lessons both.',
  ctaLabel: 'See the work',
  ctaPath: '/projects',
  about: 'Stateless Labs is a creative coding studio. The work begins with the part most people skip, which is getting clear on what you are actually trying to make happen and who it is for. After that it gets built properly: prototyped early, refined until it feels obvious to use, and handed over without mystery. There is a quieter side of the shop too, doing cybersecurity tooling and consulting, because software people can trust matters every bit as much as software people enjoy.',
}

// ─────────────────────────────────────────────────────────────────────────────
// HOME SECTIONS   the panels below the hero
// ─────────────────────────────────────────────────────────────────────────────
// Hide any whole section with show: false.
// `visual` picks the abstract panel art: 'grid' | 'stack' | 'signal'

export interface CapabilityItem {
  id: string
  name: string    // small accent label above the title
  title: string    // the headline of the card
  description: string    // one paragraph
  points: string[]  // up to 3 shown as chips
  visual: 'grid' | 'stack' | 'signal' | 'data' | 'shield'
  /** Gives the panel accent borders, a warmer numeral, and a standout label. */
  featured?: boolean
  /** Optional ribbon text shown on a featured panel. */
  featureLabel?: string
}

export interface ApproachPrinciple {
  title: string
  body: string
}

/**
 * A single project highlight. `metric` is animated by the CountUp component,
 * which counts the numeric part and leaves everything else alone, so "6",
 * "100%", "3.4x" and "Zero" all behave sensibly. `slug` is optional and only
 * used to pull the project name and icon in automatically.
 */
export interface HighlightItem {
  slug?: string
  metric: string
  unit?: string
  label: string
  blurb: string
  accent?: string
}

export interface HomeSections {
  capabilities: {
    show: boolean
    heading: string
    intro: string
    items: CapabilityItem[]
  }
  approach: {
    show: boolean
    heading: string
    intro: string
    principles: ApproachPrinciple[]
  }
  highlights: {
    show: boolean
    heading: string
    intro: string
    items: HighlightItem[]
  }
  work: {
    show: boolean
    heading: string
    intro: string
    featuredSlugs: string[]   // must match slug values in projects below
    ctaLabel: string
    ctaPath: string
  }
  contact: {
    show: boolean
    heading: string
    subheadline: string
    ctaLabel: string
    reassurance: string
  }
}

export const homeSections: HomeSections = {

  capabilities: {
    show: true,
    heading: 'Where most projects begin',
    intro: 'Almost everything starts as a rough idea and a hunch that it could work. These are the shapes that idea usually takes once we have talked it through.',
    items: [
      {
        id: 'applications',
        name: 'Applications',
        title: 'Apps people actually keep installed',
        description: 'From a sketch on the back of something to a build sitting on a real device in your hand. Flutter carries most of it, native where the extra effort genuinely pays for itself.',
        points: ['iOS and Android', 'Offline first', 'Store ready'],
        visual: 'stack',
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        title: 'Security treated as part of the build, not a box at the end',
        description: 'Threat modelling before the first schema, hardening while the thing is still soft enough to change, and tooling that keeps watching after launch. Auth flows, access rules enforced at the database rather than the client, dependency and secret auditing, and the unglamorous checks that stop a small mistake becoming a public one.',
        points: ['Threat modelling', 'Auth and access control', 'Audits and tooling'],
        visual: 'shield',
        featured: true,
        featureLabel: 'Core practice',
      },
      {
        id: 'data',
        name: 'Data analysis',
        title: 'Numbers that answer the question you actually asked',
        description: 'Pipelines, dashboards, and analysis that turn a pile of rows into something you can make a decision from. Honest about confidence, clear about what the data cannot tell you, and built so the answer survives the next quarter.',
        points: ['Pipelines and ETL', 'Dashboards', 'Reporting you trust'],
        visual: 'data',
      },
      {
        id: 'web',
        name: 'Web',
        title: 'Sites and tools that pull their weight',
        description: 'Product sites, internal dashboards, and the small strange tools nobody sells but plenty of teams quietly need. Quick to load, clear about what they do, easy to hand over when the time comes.',
        points: ['React and TypeScript', 'Custom design', 'Static or dynamic'],
        visual: 'grid',
      },
      {
        id: 'consulting',
        name: 'Consulting',
        title: 'A second opinion from someone who has shipped',
        description: 'Architecture reviews, stack calls, security posture checks, and untangling a codebase that outgrew its plan. Sometimes the most valuable hour is the one that talks you out of building something.',
        points: ['Code review', 'Security review', 'Technical direction'],
        visual: 'signal',
      },
    ],
  },

  highlights: {
    show: true,
    heading: 'What that looks like in practice',
    intro: 'Three decisions from three different projects, and what each one bought.',
    items: [
      {
        slug: 'blinko-admin',
        metric: '6',
        unit: 'platforms',
        label: 'One codebase, six targets',
        blurb: 'Android, iOS, macOS, Windows, Linux, and web from a single Flutter project. Role permissions live in Postgres row level security, so no client side check can be talked around.',
        accent: '#FF6B2B',
      },
      {
        slug: 'project-vault',
        metric: '0',
        unit: 'servers',
        label: 'Nothing leaves the device',
        blurb: 'Credentials and vault contents never touch infrastructure this studio operates. The safest place to store a secret turned out to be the one place nobody else can reach.',
        accent: '#00FFB2',
      },
      {
        slug: 'project-kin',
        metric: '100%',
        unit: 'of the feed',
        label: 'Ordered by time, not by pull',
        blurb: 'No engagement ranking, no infinite scroll, no notification bait. The hard part was proving the product still holds up once you remove the parts designed to trap people.',
        accent: '#F2E9DC',
      },
      {
        slug: 'clasher-st',
        metric: '100%',
        unit: 'server-verified',
        label: 'True Elo, zero manipulation',
        blurb: 'Built for competitive integrity. Match results and Elo ratings are calculated securely on the server. No pay-to-win mechanics, no bought accounts, and any attempt to manipulate the ladder results in a permanent ban.',
        accent: '#FF8C55', // Matching the ACCENT color used in your components
      }
    ],
  },

  approach: {
    show: true,
    heading: 'How your idea gets built',
    intro: 'No process theatre, and no discovery phase that bills for six weeks before anything exists. This is what actually happens between the first message and something you can open.',
    principles: [
      {
        title: 'Your problem comes before any stack',
        body: 'The interesting decisions are almost never about which framework. They are about what this needs to do, who it is for, and what it can safely refuse to do.',
      },
      {
        title: 'You get something clickable early',
        body: 'Opinions about a document go in circles. Opinions about a working screen get settled in an afternoon, so there is usually something real in your hands inside the first week.',
      },
      {
        title: 'Security is not a final step',
        body: 'Threat modelling happens while the design is still cheap to change, access rules get enforced at the database rather than the client, and the audit is not the first time anyone looks.',
      },
      {
        title: 'Considered beats generated',
        body: 'A lot of software now gets assembled from whatever the tooling suggested first. That is fine for a scaffold and thin as a product. Every decision here is one that can be explained out loud and defended.',
      },
      {
        title: 'One person, straight line to them',
        body: 'A solo studio means no account manager and no telephone game. It also means honest scoping. If your idea is bigger than one pair of hands, you hear that on day one rather than month three.',
      },
      {
        title: 'The keys are yours at the end',
        body: 'Repositories, accounts, credentials, and the notes explaining why things are the way they are. No hostage infrastructure, no bus factor of one. If you ever want to take it elsewhere, nothing here is designed to make that painful.',
      },
    ],
  },

  work: {
    show: true,
    heading: 'Some of what has come out of it',
    intro: 'The full record lives on the projects page, retired experiments included.',
    featuredSlugs: ['blinko-admin', 'project-vault', 'project-kin'],
    ctaLabel: 'See every project',
    ctaPath: '/projects',
  },

  contact: {
    show: true,
    heading: 'What are you trying to build?',
    subheadline: 'Send the rough version. Half formed is welcome, and so is the one that opens with "this is probably stupid, but". The good ones almost always do.',
    ctaLabel: 'Start the conversation',
    reassurance: 'No pitch deck needed. A paragraph and an honest deadline is plenty.',
  },

}

// ─────────────────────────────────────────────────────────────────────────────
// BUILD SEQUENCE   the scroll driven assembly animation
// ─────────────────────────────────────────────────────────────────────────────
// One artifact builds itself on screen as the visitor scrolls past. Each stage
// owns a slice of the scroll, expressed as `from` and `to` in progress units
// where 0 is the moment the section reaches the top of the screen and 1 is the
// moment it leaves. Stages must run in order and should cover 0 through 1
// without gaps, though overlaps are fine and usually look better.
//
// scrollLength is how tall the scroll track is, in vh. Bigger means the
// animation takes more scrolling to get through. Around 320 feels unhurried,
// 220 feels brisk.
//
// Retiming a stage here moves both the animation and the rail beside it. When
// you have a bespoke animation to drop in later, replace the Scene component
// inside BuildSequence.tsx and leave everything in this block alone.

export interface BuildStage {
  id: string
  label: string
  caption: string
  from: number   // 0 to 1
  to: number   // 0 to 1
  color: string
}

export const buildSequence = {
  show: true,
  heading: 'How something goes from idea to shipped',
  intro: 'Scroll through the whole arc. Nothing here is decoration, it is the order the work actually happens in, security included rather than bolted on at the end.',
  scrollLength: 320,   // vh on desktop
  scrollLengthMobile: 240,   // vh on small screens

  stages: [
    {
      id: 'scope',
      label: 'Scope',
      caption: 'Ideas, hard won experience, and expertise pour in. Work out what this needs to do, who it is for, and what it can safely refuse to do.',
      from: 0.00,
      to: 0.18,
      color: '#FF6B2B',
    },
    {
      id: 'build',
      label: 'Build',
      caption: 'Structure goes in early so there is something clickable to argue with inside the first week.',
      from: 0.18,
      to: 0.40,
      color: '#F2E9DC',
    },
    {
      id: 'data',
      label: 'Data',
      caption: 'Real numbers arrive. Pipelines, charts, and the analysis that tells you whether it is working.',
      from: 0.40,
      to: 0.58,
      color: '#00FFB2',
    },
    {
      id: 'secure',
      label: 'Harden',
      caption: 'The whole thing gets sealed from every side. Threat model, access rules at the database, dependency and secret audits, then locks that keep watching long after launch.',
      from: 0.58,
      to: 0.84,
      color: '#FF6B2B',
    },
    {
      id: 'ship',
      label: 'Ship',
      caption: 'Out the door and wired up to the people and businesses that use it. Monitored, and handed over without mystery.',
      from: 0.84,
      to: 1.00,
      color: '#00FFB2',
    },
  ] as BuildStage[],
}

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS PAGE
// ─────────────────────────────────────────────────────────────────────────────

export const projectsPage = {
  eyebrow: 'Stateless Labs',
  heading: 'Projects',
  subtext: 'Everything, in the open. Live products, quiet internal tools, and the experiments that got retired. No highlight reel, just the work.',
  activeSectionLabel: 'Active',
  inactiveSectionLabel: 'No longer active',
  inactiveNote: 'These had their run and earned their keep in lessons. Links and downloads are switched off, but they stay on the record.',
}

// ─────────────────────────────────────────────────────────────────────────────
// BACKGROUND LOGO
// ─────────────────────────────────────────────────────────────────────────────

export const bgLogoConfig = {
  size: 600,
  opacity: 0.40,
  rightOffset: '-80px',
  topOffset: '50%',
  translateY: '-50%',
  blur: '0px',
  zIndex: 0,
} as const

// ─────────────────────────────────────────────────────────────────────────────
// TECH BADGES
// ─────────────────────────────────────────────────────────────────────────────
// `logo` is a shields.io slug. `customLogo` overrides it with a local image,
// which is how Phaser and C# get their real marks.

export interface TechConfig {
  color: string
  logo?: string
  logoColor?: string
  customLogo?: string
}

export const techConfig: Record<string, TechConfig> = {
  Flutter: { color: '#02569B', logo: 'flutter' },
  Dart: { color: '#0175C2', logo: 'dart' },
  React: { color: '#20232a', logo: 'react', logoColor: '61DAFB' },
  Phaser: { color: 'rgb(54,16,98)', customLogo: assets.phaserLogo },
  JavaScript: { color: '#F7DF1E', logo: 'javascript', logoColor: '000000' },
  TypeScript: { color: '#3178C6', logo: 'typescript', logoColor: 'ffffff' },
  Android: { color: '#3DDC84', logo: 'android', logoColor: '000000' },
  Java: { color: '#ED8B00', logo: 'openjdk' },
  iOS: { color: '#000000', logo: 'apple' },
  Xcode: { color: '#1575F9', logo: 'xcode' },
  Unity: { color: '#100000', logo: 'unity' },
  'C#': { color: '#7B42BC', customLogo: assets.csharpLogo },
  'Unreal Engine': { color: '#313131', logo: 'unrealengine' },
  'C++': { color: '#00599C', logo: 'cplusplus' },
  Supabase: { color: '#3ECF8E', logo: 'supabase', logoColor: '000000' },
  'BLoC': { color: '#2a2a2a', logo: 'flutter' },
  'Clean Architecture': { color: '#1a1a1a' },
  IMAP: { color: '#1a1a1a' },
  Vite: { color: '#646CFF', logo: 'vite', logoColor: 'ffffff' },
  Figma: { color: '#1e1e1e', logo: 'figma', logoColor: 'ffffff' },
  'go_router': { color: '#02569B', logo: 'flutter' },
  'Node.js': { color: '#339933', logo: 'nodedotjs', logoColor: 'ffffff' },
  PostgreSQL: { color: '#336791', logo: 'postgresql', logoColor: 'ffffff' },
  Firebase: { color: '#FFCA28', logo: 'firebase', logoColor: '000000' },
  Python: { color: '#3776AB', logo: 'python', logoColor: 'ffffff' },
  Swift: { color: '#FA7343', logo: 'swift', logoColor: 'ffffff' },
  Kotlin: { color: '#7F52FF', logo: 'kotlin', logoColor: 'ffffff' },
  Go: { color: '#00ADD8', logo: 'go', logoColor: 'ffffff' },
  Rust: { color: '#000000', logo: 'rust', logoColor: 'ffffff' },
}

export const homeStackBadges: string[] = [
  'Flutter', 'Dart', 'React', 'TypeScript',
  'Android', 'iOS', 'Supabase', 'Unity', 'Unreal Engine',
]

// ─────────────────────────────────────────────────────────────────────────────
// PROJECT TYPES
// ─────────────────────────────────────────────────────────────────────────────
// status drives lifecycle grouping on the projects page.
//   Active group:   Live, Beta, In Development
//   Inactive group: Paused, Dead, Archived, Defunct, Abandoned, Discontinued
// Adding a new status means adding a colour for it in src/lib/status.ts too,
// otherwise the build will tell you about it.

export type ProjectStatus =
  | 'Live'
  | 'Beta'
  | 'In Development'
  | 'Paused'
  | 'Dead'
  | 'Archived'
  | 'Defunct'
  | 'Abandoned'
  | 'Discontinued'

// visibility is separate from status. It answers "who is allowed near this",
// not "is it alive". Internal, Internal Testing, and Restricted also suppress
// public store and download links on the card.

export type ProjectVisibility =
  | 'Public'            // default, no badge shown
  | 'Internal'          // built for an internal org
  | 'Internal Testing'  // active internal QA, not released
  | 'Private Beta'      // invite only
  | 'Restricted'        // access requires approval
  | 'Unlisted'          // exists but not promoted

export type Platform = 'Mobile' | 'Web' | 'Desktop' | 'Cross-platform' | 'Internal'


// ─────────────────────────────────────────────────────────────────────────────
// PRIVACY TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface PermissionEntry {
  name: string
  purpose: string
}

export interface PrivacyConfig {
  updated: string
  contact: string
  collectsData: boolean
  summaryOverride?: string
  androidPermission?: boolean
  permissions?: PermissionEntry[]
  dataCollected?: string[]
  internetAccess?: string
  localStorageNote?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// TERMS OF SERVICE
// ─────────────────────────────────────────────────────────────────────────────
// The terms page is generated from flags rather than pasted prose, so every app
// gets a consistent document and you only describe what is actually true of it.
// Leave `terms` off a project entirely and the page still renders using
// legalDefaults below, which is the right answer for a small offline tool.
//
// This is a starting point written in plain language, not legal advice. If real
// money, real user data, or real risk is involved, have a lawyer read it.

export interface TermsClause {
  title: string
  body: string[]
}

export interface TermsConfig {
  updated: string
  contact: string
  /** Replaces the generic opening paragraph. */
  summaryOverride?: string
  /** Minimum age in years. Omit or set 0 to drop the clause entirely. */
  minimumAge?: number
  /** Adds the account clause: your credentials, your responsibility. */
  hasAccounts?: boolean
  /** Adds the payments clause: charges, refunds, subscriptions. */
  hasPayments?: boolean
  /** Adds the user content clause: what you post, what licence we need. */
  hasUserContent?: boolean
  /** Jurisdiction, for example 'England and Wales'. Omit to drop the clause. */
  governingLaw?: string
  /** Fully custom clauses appended after the generated ones. */
  extraClauses?: TermsClause[]
}



// ─────────────────────────────────────────────────────────────────────────────
// COOKIES
// ─────────────────────────────────────────────────────────────────────────────
// Set usesCookies false and the page becomes a short honest statement that the
// app sets none, which is the case for most of these. Browser storage that is
// not a cookie still gets disclosed through localStorageUse, because visitors
// care about the behaviour, not the technical name for it.

export type CookieCategory = 'essential' | 'functional' | 'analytics' | 'advertising'

export interface CookieEntry {
  name: string
  provider: string
  purpose: string
  duration: string
  category: CookieCategory
}

export interface CookieConfig {
  updated: string
  contact: string
  usesCookies: boolean
  summaryOverride?: string
  cookies?: CookieEntry[]
  /** Local storage, session storage, IndexedDB. Not cookies, still disclosed. */
  localStorageUse?: string[]
  /** Anyone else who can set a cookie through this app. */
  thirdParties?: { name: string; purpose: string; policyUrl?: string }[]
}

// Official app store listings. These are the "install it properly" links.
export interface StoreLinks {
  googlePlay?: string
  appStore?: string
  web?: string
  github?: string
}

// Direct builds: anything you can open or download without going through a
// store. Web builds, itch pages, raw installers, source, test tracks. Every
// field is optional and only the ones you fill in get rendered, so a web only
// project just sets `web` and nothing else appears.
//
//   build: { web: 'https://play.example.com' }
//   build: { itch: '...', windows: '...', apk: '...' }
//   build: { other: [{ label: 'Dev diary', href: 'https://...' }] }
export interface BuildLinks {
  web?: string
  itch?: string
  apk?: string
  windows?: string
  macos?: string
  linux?: string
  github?: string
  testflight?: string
  /** Anything that does not fit the fields above. */
  other?: { label: string; href: string }[]
}


export interface ProjectConfig {
  slug: string
  name: string
  tagline: string
  year: string
  platform: Platform
  status: ProjectStatus
  visibility?: ProjectVisibility   // omit for public projects
  tech: string[]
  label: string
  about: string[]
  features?: string[]
  stackNotes?: string[]
  stores?: StoreLinks   // app store listings
  storeNote?: string
  build?: BuildLinks   // direct builds, web links, installers, source
  buildNote?: string
  legalNote?: string
  privacy: PrivacyConfig
  terms?: TermsConfig    // omit and the page uses legalDefaults
  cookies?: CookieConfig   // omit and the page says no cookies are set

  /**
   * Per project accent for the hosted status pages, so a confirmation screen
   * looks like the app that sent you there rather than like this site. Falls
   * back to the colour on the status page type when omitted.
   */
  theme?: { accent?: string; bg?: string }

  appIconPath?: string    // point at assets.icons.<key>
  hasAuthPages?: boolean
  hasEmailConfirmation?: boolean
  hasPasswordReset?: boolean

  // Media, paths under /public/screenshots/<slug>/
  coverImage?: string             // 16:9 hero thumbnail on the card
  screenshots?: string[]           // omit or leave empty for no carousel

  // Redacted card that opens a meme instead of a detail page
  classified?: boolean
  memeGif?: string

  // Enables /projects/<slug>/delete-account
  deletion?: {
    identifierLabel?: string       // default: 'Email address or username'
    extraNote?: string       // shown below the identifier field
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// LEGAL DEFAULTS
// ─────────────────────────────────────────────────────────────────────────────
// Fallbacks used by the terms and cookie pages when a project does not define
// its own block. Change these once and every project without an override
// follows. `updated` is the date you last reviewed this wording.

export const legalDefaults = {
  updated: 'August 1, 2026',
  contact: brand.email,
  governingLaw: 'US and EU',
  minimumAge: 13,

  /** Opening line of a terms page with no override. */
  termsSummary:
    'These are the terms you agree to by using this app. They are written to be read, not to be skipped, so they are short and in plain language.',

  /** Opening line of a cookie page for an app that sets none. */
  noCookiesSummary:
    'This app does not set cookies and does not use them to track you across the web.',
} as const

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────────────────────────────────────

export const projects: ProjectConfig[] = [


  {
    slug: 'blinko-admin',
    name: 'Blinko Analytics',
    tagline: 'Admin platform for digital business cards, company posts, and team access.',
    year: '2025',
    platform: 'Cross-platform',
    status: 'In Development',
    visibility: 'Internal',
    tech: ['Flutter', 'Dart', 'Supabase'],
    label: 'Mobile App · 2025',
    appIconPath: assets.icons.projectBlinkoAdmin,

    about: [
      'Blinko Analytics is an internal admin application built for the Blinko Analytics company. It gives every team member a digital business card they can present at events, and gives content roles the ability to publish company posts, all from a single Flutter codebase targeting Android, iOS, macOS, Windows, Linux, and web.',
      'The backend is Supabase: Postgres with row level security, file storage for images and QR codes, and Auth for email based sign in with confirmation flows. Role permissions are enforced at the database layer so no client side check can be bypassed.',
    ],

    features: [
      'Digital business cards with QR code, company logo, and selectable gradient background',
      'Landscape presentation mode for business events',
      'Circle avatar overlapping the card corner in presentation view',
      'Role based access: Owner, Admin, Chief, SM, Marketing Head, Editor',
      'Posts editor with Markdown, cover image upload, and draft or live toggle',
      'Multi platform file picker across Android, iOS, macOS, Windows, and web',
      'Email confirmation flow with hosted success, failed, and confirmation pages',
      'Localised in English and Vietnamese',
      'Responsive shell: bottom nav on mobile, rail on tablet, side drawer on desktop',
    ],

    stackNotes: [
      'Flutter 3, single codebase across six platforms',
      'Dart with flutter_bloc and Cubit for state management',
      'Supabase for Auth, Postgres, Storage, and RLS policies',
      'go_router for declarative routing with role based redirects',
      'flutter_localization for EN and VI',
      'file_picker and image_picker for cross platform uploads',
      'share_plus and screenshot for business card sharing',
    ],

    stores: { googlePlay: '#', appStore: '#' },
    storeNote: 'Internal distribution. Available on both major app stores.',
    legalNote: 'Personal data is stored securely via Supabase. No advertising SDKs or third party trackers are used. Users may request deletion of their account and all associated data at any time.',

    privacy: {
      updated: 'June 10, 2026',
      contact: 'privacy@blinko-analytics.com',
      collectsData: true,
      summaryOverride: 'This app collects only what you explicitly provide to build your digital business card and company posts. No tracking, no ads.',
      permissions: [
        { name: 'INTERNET (Android / iOS)', purpose: 'Required to connect to Supabase. The app cannot function without it.' },
        { name: 'READ_MEDIA_IMAGES (Android 13+)', purpose: 'Required to pick a profile photo, company logo, or QR image from your gallery. Only accessed when you tap the upload button.' },
        { name: 'READ_EXTERNAL_STORAGE (Android 12 and below)', purpose: 'Same purpose as above on older Android versions.' },
        { name: 'NSPhotoLibraryUsageDescription (iOS)', purpose: 'Required to pick images from your photo library.' },
        { name: 'NSPhotoLibraryAddUsageDescription (iOS)', purpose: 'Required to save a shared business card image to your camera roll.' },
      ],
      dataCollected: [
        'Email address and hashed password, for account creation and sign in',
        'Full name, job title, phone number, business email, displayed on your digital business card',
        'Company name, website, address, logo, and QR code image, shown on your card',
        'Profile photo, shown in the card presentation view',
        'Posts content and cover images, published to the company blog',
      ],
    },

    hasEmailConfirmation: true,
  },
  {
    slug: "bey-x-builder",
    name: "Bey X Builder",
    tagline: "A Beyblade X combo randomizer, gacha simulator, tournament ladder, and versus builder.",
    year: "2026",
    platform: "Web",
    status: "In Development",
    tech: ["Flutter", "Dart", "Web", "Supabase"],
    label: "Web App · 2026",
    appIconPath: "assets.icons.projectBeyXBuilder",

    about: [
      "A Flutter web app for Beyblade X fans that builds full combos (Blade + Ratchet + Bit) from three fair spinners, with weighted-gacha odds shown live and the fair-pick code visible as it runs. Each built combo gets a five-axis radar chart (Attack, Defense, Stamina, Dash, Burst Resistance) plus a per-part stat breakdown.",
      "Modes include a uniform Randomizer, a party-simulation Gacha that pops combos already pulled in the session, a server-verified Token mode, and a 1v1 Versus builder where each contender's parts are removed from the pool once confirmed. Also includes a single-elimination tournament ladder with save/resume and image export, and a random VS selector. Built with BLoC state management and Clean Architecture.",
      "No account required; progress is saved in the browser."
    ],

    features: [
      "Three-spinner combo builder (wheels or slot reels)",
      "Randomizer, Gacha (party pop), Token, and Versus modes",
      "Five-axis radar chart per combo with per-part stats",
      "Versus: confirm-to-lock parts, exclusive per contender",
      "Single-elimination tournament ladder with byes",
      "Save/resume tournaments and export the bracket as an image",
      "Live fair-pick code, tappable to open full detail on any device",
      "No account required; progress stored in your browser"
    ],

    stackNotes: [
      "Flutter web with BLoC/Cubit state management",
      "Clean Architecture per feature (domain / data / presentation)",
      "Supabase Edge Functions + Ed25519-signed receipts for Token mode",
      "Browser localStorage persistence with a global reset"
    ],

    build: { web: '/builds/bey-builder-x/index.html' },
    storeNote: "Public build, in active development.",
    legalNote: "No account required. Progress is stored only in your browser. Token mode (in development) will record IP and coarse location for server-verified spins.",

    privacy: {
      updated: "July 26, 2026",
      contact: "info@stateless-labs.com",
      collectsData: false,
      androidPermission: false
    }
  },

  {
    slug: "project-edmgmt-feat",
    name: "EdMgmt Assessment Tool",
    tagline: "An offline-first Flutter application for scoring students securely via a Google Sheets backend.",
    year: "2026",
    platform: "Web",
    status: "In Development",
    //  visibility: "Internal", // This triggers the hidden links logic
    tech: ["Flutter", "Dart", "Google Apps Script", "Google Sheets"],
    label: "Web App · 2026",
    appIconPath: "assets.icons.projectEdMgmt",

    about: [
      "A Flutter application built for test centres and teachers to rapidly grade students in real-time. It completely bypasses traditional databases in favour of using Google Sheets as a headless CMS, powered by a custom Google Apps Script API.",
      "Because test environments often have poor internet, the app is built completely offline-first. It caches the latest roster and rubric data locally, allowing examiners to score entire sessions offline and sync them when the connection is restored.",
      "The backend features a highly optimized Apps Script instance using a Versioned Cache pattern for sub-100ms response times, and tracks changes using cryptographic device signatures so edits are attributable without requiring user accounts."
    ],

    features: [
      "Direct read/write integration with Google Sheets",
      "Robust offline-first support for uninterrupted classroom grading",
      "Instant loading speeds using Apps Script CacheService",
      "Cryptographic device signatures for edit accountability",
      "Dynamic scoring rubrics synchronized from the spreadsheet",
      "On-device generation of print-ready PDF reports"
    ],

    stackNotes: [
      "Flutter (Web & Mobile) with BLoC state management",
      "Clean Architecture mapping strictly to spreadsheet schemas",
      "Google Apps Script (ES5 JavaScript) REST API backend",
      "Google Workspace Drive API for PDF report storage",
      "Local storage for aggressive read-caching"
    ],

    build: { web: '/builds/project-edmgmt-feat/index.html' },
    storeNote: "Internal examiner tool. Links are restricted to staff.",
    legalNote: "No centralized authentication required. Progress and cached rosters are stored exclusively in the browser's local storage. Tracks device identifiers for audit logging.",

    privacy: {
      updated: "September 30, 2026",
      contact: "privacy@example.com",
      collectsData: true,
      androidPermission: false
    }
  },
  {
    slug: "clasher-st",
    name: "Clasher ST",
    tagline: "A comprehensive tournament manager, bracket generator, and persistent ranking system for Beyblade X competitive play.",
    year: "2026",
    platform: "Web",
    status: "In Development",
    tech: ["Flutter", "Dart",],
    label: "Web App · 2026",
    appIconPath: "/icons/clasherst.png",
    coverImage: "/icons/clasherst.png",

    about: [
      "A Flutter web app designed specifically for Beyblade X organizers and communities to manage tournaments and track player rankings. Built to handle everything from casual local meetups to large-scale competitive events, it streamlines the friction of running physical tournaments.",
      "Modes include multiple tournament formats (Swiss, Single/Double Elimination, and Round Robin), live bracket generation with automated byes, and a persistent leaderboard system that calculates player rankings (Elo-based) over time. Built with BLoC state management and Clean Architecture to ensure rock-solid performance during live events.",
      "Organizers can run events from a single device, or allow players to view live brackets, upcoming matchups, and personal match histories directly from their own phones in real-time."
    ],

    features: [
      "Multiple bracket formats: Swiss, Single/Double Elimination, and Round Robin",
      "Automated seeding, matchmaking, and bye distribution",
      "Live interactive brackets that spectators and players can view in real-time",
      "Persistent player profiles with Elo-based ranking leaderboards",
      "Detailed match history logging and head-to-head statistics",
      "Save/resume functionality and one-click image export for social media",
      "Mobile-optimized dashboard designed for on-the-go tournament organizers"
    ],

    stackNotes: [
      "Flutter web frontend",
      "Real-time database syncing across devices",
      "Proprietary stack configuration for secure tournament and ranking logic"
    ],

    // To add store listings later, uncomment and populate this block:
    // stores: {
    //   googlePlay: "https://play.google.com/store/apps/details?id=...",
    //   appStore: "https://apps.apple.com/app/..."
    // },
    hasAuthPages: true,
    hasEmailConfirmation: true,
    hasPasswordReset: true,
    build: { web: '/builds/clasher-st/index.html' },
    storeNote: "Public build, in active development.",
    legalNote: "Accounts are required for organizers and ranked players. We collect basic profile data but zero data for targeted advertising. Account deletion requests are processed within 30 business days.",
    theme: {
      accent: '#84cc16' // So the confirmation page matches your email button color!
    },
    privacy: {
      updated: "August 17, 2026",
      contact: "info@stateless-labs.com",
      collectsData: true,
      androidPermission: false,
      summaryOverride: "We only collect the data necessary to run fair tournaments, secure your account, and maintain the global leaderboard. We do not collect, sell, or share any data for targeted advertising.",
      dataCollected: [
        "Email address",
        "Username",
        "Profile images",
        "Country of residence",
        "Core authentication and security logs"
      ]
    },

    terms: {
      updated: "September 11, 2026",
      contact: "info@stateless-labs.com",
      hasAccounts: true,
      extraClauses: [
        {
          title: "Acceptance of Terms and Legal Compliance",
          body: [
            "By accessing, registering for, or using this application, the user explicitly agrees to be bound by all conditions and terms outlined in this document.",
            "Regardless of the language in which these terms are presented, translated, or read, by accepting them, the user acknowledges that they have fully read, completely understood, and agreed to all terms and conditions herein.",
            "Users are strictly subject to, and must comply with, all local, state, and national laws in the jurisdiction from which they use the application. Any violation of applicable laws will result in an immediate and permanent ban.",
            "The application, its developers, and operators take absolutely no responsibility for the actions, conduct, or legal violations of its users."
          ]
        },
        {
          title: "Competitive Integrity and Account Rules",
          body: [
            "Any misconduct intended to manipulate the leaderboard will result in an immediate and permanent ban. This includes intentionally raising your Elo rating through faulty means, match fixing, or exploiting system mechanics.",
            "Charging real world money for leaderboard placement, as well as buying or selling accounts, is strictly prohibited. If an account is caught participating in these activities, it will be banned permanently. This rule applies equally to verified accounts."
          ]
        },
        {
          title: "App Purpose and Prize Distributions",
          body: [
            "This application is strictly provided as a tool for managing tournaments. No prizes, cash, or physical rewards are distributed directly through or by this application.",
            "If users or organizations choose to distribute independent prizes outside of the application, they are solely responsible for ensuring that such distributions strictly comply with all applicable local, state, and national laws in their respective jurisdictions."
          ]
        },
        {
          title: "Platform Neutrality and Inter-Organization Disputes",
          body: [
            "This platform operates as a neutral software provider. We do not mediate, arbitrate, or assume liability for disputes, rivalries, or conflicts between independent users, teams, or organizations.",
            "Weaponizing the platform’s reporting, support, or trading systems to maliciously attack or pressure rival organizations is strictly prohibited and will result in immediate bans and loss of verification for all offending parties."
          ]
        },
        {
          title: "Content Guidelines and Bannable Offenses",
          body: [
            "Users are strictly prohibited from uploading or displaying sexual, explicit, or highly objectionable imagery in showcases.",
            "The use of AI-generated images in showcases or as trade items is strictly forbidden. Violating these content guidelines will result in an immediate and permanent ban."
          ]
        },
        {
          title: "Trading Rules and Account Suspensions",
          body: [
            "Maintaining a fair trading environment is required. If an account receives 3 verified reports for failed trades, duplicate trades, or scamming, the account will be immediately suspended.",
            "Suspended users must go through a formal appeal process with support to have their trading privileges and account access reinstated."
          ]
        },
        {
          title: "Organization Conduct and Verification",
          body: [
            "Organizations are held to a higher standard. Organizations found guilty of malicious acts, including Elo manipulation or Battlepass abuse, will be banned and permanently stripped of their verification status.",
            "Battlepass abuse includes, but is not limited to, distributing loot box tickets, gambling mechanics, or any other form of illegitimate items as rewards within the Battlepass system."
          ]
        },
        {
          title: "Right to Terminate and Indemnification",
          body: [
            "We reserve the right to suspend, terminate, or refuse service to any user or organization at any time, for any reason, without prior notice or liability.",
            "By using this app, you agree to indemnify and hold harmless Stateless Labs from any claims, damages, or legal fees arising from your use of the platform, violation of these terms, or conflicts with third parties."
          ]
        },
        {
          title: "Global Limitation of Liability",
          body: [
            "The developers and operators of this application assume no responsibility or liability for user interactions, independent prize fulfillment, or user-generated content.",
            "While currently operating in the United States and Vietnam, this limitation of liability applies globally. Users access the application at their own risk, and we disclaim all warranties, express or implied, to the maximum extent permitted by law."
          ]
        }
      ]
    },

    cookies: {
      updated: "August 17, 2026",
      contact: "info@stateless-labs.com",
      usesCookies: false,
      summaryOverride: "This app does not use cookies for tracking or targeted advertising.",
      localStorageUse: [
        "We only use local browser storage to keep you logged in securely and to save temporary bracket data while you manage a tournament."
      ]
    },

    deletion: {
      identifierLabel: "Email address or username",
      extraNote: "Upon request, your account and all associated data (including images, profile details, and match history) will be permanently deleted within 30 business days."
    }
  },
  {
    slug: "edusync-platform",          // kept so existing links still work; change to "eduro" if you prefer
    name: "Eduro",
    tagline: "School and tutor management: organizations, teachers and students, timetables, IELTS scoring, report cards and parents, in one app.",
    year: "2026",
    platform: "Web",
    status: "In Development",
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    label: "Android & Web App · 2026",
    appIconPath: "/icons/edusync.png",
    coverImage: "/icons/edusync.png",

    about: [
      "Eduro is a Flutter app for language centres, schools and independent tutors. An organization signs up, is reviewed, and gets the tools it asked for; tutors can use the same tools on their own. Teachers and students can be kept on record before they ever make an account, and link their account later to see their own timetable.",
      "It covers the daily work of a school: people and timetables, courses and homework, lesson scoring and attendance, IELTS mock tests across all four skills, report cards with PDF templates, rooms and meetings, payroll per session, finances, a parent CRM and a promo studio for posters.",
      "Security is built in from the first step. When an organization is created, its owner makes an RSA-4096 ownership key on their own device, protected by a 24-word recovery phrase that is shown once and never leaves the device. Deleting the organization or handing it to a new owner needs that phrase. Every database call is checked against the person's role and the organization's permissions."
    ],

    features: [
      "Organizations with review and approval, per-organization feature grants and roles with fine-grained permissions",
      "Ownership keys: RSA-4096 key made on the device, 24-word recovery phrase shown once, needed to delete or transfer an organization",
      "Teachers and students on record (no account needed), invite links, and automatic linking by email when they sign up",
      "Weekly and one-off timetables for teachers and students, with a personal 'My schedule' view",
      "IELTS mock tests: Listening and Reading (raw score to band, Academic or General Training), Writing (Task 1 and 2 criteria) and Speaking (16 sub-criteria), with the overall band rounded the IELTS way",
      "Speaking tests handed to another examiner, who scores them from their own queue",
      "Report cards with a template designer, PDF export and share links for parents",
      "Courses with assignments and submissions, lesson scoring and attendance",
      "Applications: students and teachers find an organization and apply; the organization accepts or declines",
      "Rooms and bookings, meetings and events, team timetables",
      "Payroll per session, finance dashboards and a parent and lead CRM",
      "Promo studio: posters from templates with QR codes, shared straight to chat apps",
      "Reporting and moderation: report organizations, people, posts or app problems, with screenshots; reviewed by administrators",
      "Downloadable language packs; onboarding that asks what you need and tailors the home screen"
    ],

    stackNotes: [
      "Flutter (Android and web) with BLoC/Cubit state management and a feature-first clean architecture",
      "Supabase: PostgreSQL with row-level security and permission-checked database functions, Auth, Storage with signed links, Realtime and Edge Functions",
      "WebCrypto for on-device RSA-4096, AES-256-GCM and PBKDF2; signed requests verified by an Edge Function",
      "A separate administrator app, built from a shared core package"
    ],

    // To add store listings later, uncomment and fill in:
    // stores: {
    //   googlePlay: "https://play.google.com/store/apps/details?id=com.statelesslabs.eduro",
    // },
    hasAuthPages: true,
    hasEmailConfirmation: true,
    hasPasswordReset: true,
    build: { web: '/builds/eduro/index.html' },
    storeNote: "Public build, in active development.",
    legalNote: "Accounts are required to use the app. Organizations own the records they keep about their students and staff; Eduro hosts them on their behalf. We collect only what is needed to run the service and nothing for advertising. Ownership recovery phrases never leave your device and cannot be recovered by us.",
    theme: {
      accent: '#0ea5e9'
    },

    privacy: {
      updated: "December 8, 2026",
      contact: "privacy@stateless-labs.com",
      collectsData: true,
      androidPermission: true,           // notifications, and camera/photos only when you choose to attach a picture
      summaryOverride: "We collect the data needed to run schools and tutoring on Eduro: accounts, the records organizations keep about their people, timetables, assessments and the files you upload. Data is encrypted in transit and at rest by our hosting provider, and access is limited by role and permission. We do not sell data or use it for advertising. Organization recovery phrases are created and kept on your device; we never receive them.",
      dataCollected: [
        "Account: email address, name, username, profile picture",
        "Records kept by organizations: names, email addresses and phone numbers of students, teachers and parents (including people without an account)",
        "Timetables, attendance, lesson scores, IELTS and other assessment results, report cards, assignments and submissions",
        "Organization data: members, roles, applications, rooms, payroll and finance entries",
        "Files you upload: images, documents, video and design files",
        "Reports you send: the description, an optional screenshot, the page and platform",
        "Ownership keys: the public key, its fingerprint and the private key locked with your recovery phrase (the phrase itself is never sent)",
        "Security and service logs: sign-ins, moderation actions, notification delivery"
      ]
    },

    terms: {
      updated: "December 8, 2026",
      contact: "legal@stateless-labs.com",
      hasAccounts: true,
      extraClauses: [
        {
          title: "Acceptance of Terms and Legal Compliance",
          body: [
            "By registering for or using Eduro, you agree to these terms. Whatever language you read them in, accepting them means you have read, understood and agreed to all of them.",
            "You and the organizations you use Eduro with must follow the education and data protection laws that apply to you, such as the GDPR, FERPA, Vietnam's Decree 13/2023/ND-CP or Thailand's PDPA. Breaking these laws through Eduro can lead to suspension or a permanent ban.",
            "Eduro and its operators are not responsible for the conduct, decisions or legal violations of users or organizations."
          ]
        },
        {
          title: "Data Ownership",
          body: [
            "Organizations own the records they create in Eduro: their students, teachers, parents, timetables, assessments, report cards, payroll and finance entries. Eduro stores and processes these records on the organization's behalf and only to provide the service.",
            "You own what you create and upload yourself. You give us the limited permission needed to store, display, back up and send it to the people you share it with, and nothing more.",
            "An organization that adds people who do not have an account, or enters their email addresses, confirms that it has the right to do so under the law that applies to it, including any consent required from students, parents or staff.",
            "If a record carries your email address, you may link it to your account to see your own schedule and results. Organizations must only enter email addresses that belong to the person on record.",
            "We do not sell personal data, and we do not use it for advertising or to train advertising models."
          ]
        },
        {
          title: "Ownership Keys and Recovery Phrases",
          body: [
            "When an organization is created, its owner's device makes an RSA-4096 ownership key. The private key is locked with AES-256-GCM using a key derived from a 24-word recovery phrase (PBKDF2-SHA-256). We store only the public key, its fingerprint and the locked private key.",
            "The recovery phrase is shown once, when it is created. It is never sent to us and we cannot see, reset or recover it. You are responsible for writing it down and keeping it safe and private.",
            "Deleting an organization or transferring its ownership requires the recovery phrase. The request is signed on your device and verified on our servers. Anyone who has your phrase and your account can perform these actions, so never share it.",
            "If the phrase is lost, the owner cannot delete or transfer the organization themselves. Administrators may still act on a verified request from the owner, or where the law or these terms require it.",
            "Each organization also has an AES-256 data key, protected with its ownership key, reserved for encrypting sensitive data in future features. Until a feature says otherwise, organization data is protected by the measures described under Security, not by this key."
          ]
        },
        {
          title: "Security",
          body: [
            "Data travels over encrypted connections (TLS). Our hosting provider encrypts the database and stored files at rest. Every request is checked against the signed-in person's role and the organization's permissions, private files are served through short-lived signed links, and administrator actions are logged.",
            "No system is perfectly secure. You must keep your password and recovery phrase private, sign out of shared devices, and tell us at once about any suspected misuse of your account.",
            "Trying to get around permissions, access other people's or organizations' data, scrape the service, or probe it for weaknesses without our written permission is prohibited and leads to an immediate ban. Responsible disclosure of security issues to the contact address is welcome."
          ]
        },
        {
          title: "Reporting, Moderation and Enforcement",
          body: [
            "Anyone can report an organization, a person, a post, a course, a design, a meeting or a problem with the app. A report can include a screenshot. Screenshots are stored privately and seen only by the reporter and our administrators.",
            "Administrators review reports and may dismiss them, hide content, warn a user, suspend a user or an organization, or delete an organization. The reporter is told the outcome, and every action is recorded in a moderation log.",
            "Reports must be made in good faith. Making false or repeated reports to harass someone, or using reporting to attack students, parents or staff, is itself a reason for suspension. To prevent abuse, the number of reports a person can send is limited.",
            "Suspended users and organizations may appeal through the contact address. Where an organization is involved, we may also ask its administration for information."
          ]
        },
        {
          title: "Organization Approval and Responsibilities",
          body: [
            "Organizations are reviewed before they can use Eduro, and the features they asked for may be granted at approval. We may refuse, limit or withdraw approval at any time, for example if the information given is false.",
            "Organizations are responsible for who they give roles and permissions to, for the accuracy of the records and results they publish, and for handling their people's data lawfully. Mishandling personal data, selling contact lists or abusing administrative access leads to suspension and the loss of approval.",
            "Eduro is a software tool. It is not a school, does not grant qualifications, and is not responsible for the quality of teaching or for an organization's accreditation."
          ]
        },
        {
          title: "Assessments and IELTS Scores",
          body: [
            "IELTS band scores in Eduro are worked out from the scores teachers enter, using the published conversion tables and rounding rules. They are practice and mock results only, not official IELTS results.",
            "Eduro is not affiliated with or endorsed by the British Council, IDP or Cambridge University Press & Assessment. Teachers and organizations are responsible for the scores they enter and share."
          ]
        },
        {
          title: "Academic Integrity and Account Rules",
          body: [
            "Altering results without authority, forging submissions or report cards, or exploiting the app to get around deadlines leads to an immediate and permanent ban.",
            "Accounts are personal. Sharing your sign-in to let someone cheat or reach materials they should not see is prohibited, and the organization concerned may be told."
          ]
        },
        {
          title: "Content Guidelines",
          body: [
            "Do not upload or show sexual, explicit, hateful, discriminatory or violent content, or anything involving minors that is inappropriate, in posts, profiles, designs, courses or messages.",
            "Uploading malware, content you have no right to share, or illegal material leads to an immediate and permanent ban, and we may report it to the authorities."
          ]
        },
        {
          title: "Deleting Data",
          body: [
            "An organization's owner can permanently delete the organization with the recovery phrase. This removes its records, members, timetables, assessments and stored files, and it cannot be undone.",
            "You can ask us to delete your account. Records that an organization keeps about you belong to that organization, which may have to keep them by law. Ask the organization directly, and we will help where we can."
          ]
        },
        {
          title: "Right to Terminate and Indemnification",
          body: [
            "We may suspend, terminate or refuse service to any user or organization, for example after a security incident or a breach of these terms, without notice where the situation requires it.",
            "You agree to indemnify Stateless Labs against claims, damages and legal costs that arise from your use of Eduro, your breach of these terms or disputes between you and an organization, student, parent or teacher."
          ]
        },
        {
          title: "Limitation of Liability",
          body: [
            "Eduro is provided as it is. To the maximum extent the law allows, we disclaim all warranties, including uptime during exams or registration periods, and we are not liable for user interactions, user content or the quality of education delivered.",
            "We are not liable for losses caused by a lost or disclosed recovery phrase or password, or by actions taken with a valid phrase."
          ]
        }
      ]
    },

    cookies: {
      updated: "December 8, 2026",
      contact: "privacy@stateless-labs.com",
      usesCookies: false,
      summaryOverride: "Eduro does not use cookies for tracking or advertising.",
      localStorageUse: [
        "Browser storage keeps you signed in, remembers your language and theme, and caches the language packs you downloaded so the app opens quickly.",
        "Recovery phrases are never stored. They are kept only in memory while you write them down, then cleared."
      ]
    },

    deletion: {
      identifierLabel: "Email address of your account",
      extraNote: "We delete your account within 30 days of a verified request. Records an organization keeps about you (for example results or timetables) belong to that organization and may be kept where the law requires; please contact the organization as well. Organization owners can delete their organization themselves with the recovery phrase."
    }
  },
  {
    slug: 'project-vault',
    name: 'Project Vault',
    tagline: 'Fast, distraction free email on mobile.',
    year: '2025',
    platform: 'Mobile',
    status: 'Live',
    tech: ['Flutter', 'Dart', 'IMAP', 'Android', 'iOS'],
    label: 'Mobile App · 2025',
    appIconPath: assets.icons.projectVault,

    about: [
      'A focused email client that strips away everything unnecessary. Fast inbox loading, clean reading view, and a send flow that stays out of the way. Built for people who want email to feel like a tool, not a product.',
    ],

    features: [
      'IMAP support for any email provider',
      'Clean, distraction free reading view',
      'Fast inbox sync',
      'Send, reply, and forward',
      'Offline reading of cached messages',
    ],

    stores: { googlePlay: '#', appStore: '#' },
    storeNote: 'Available on both major app stores.',
    legalNote: 'Email credentials are stored securely on device only and never transmitted to any external server operated by this studio.',

    privacy: {
      updated: 'February 19, 2026',
      contact: 'info@stateless-labs.com',
      collectsData: false,
      localStorageNote: 'Project Vault does not require any login. All sensitive data you store in the vault is saved locally on your device. No data is backed up to any server or cloud service. If you uninstall the app, all stored data will be permanently lost.',
    },
  },

  {
    slug: 'project-kin',
    name: 'Project Kin',
    tagline: 'Social media built to restore your attention span.',
    year: '2025',
    platform: 'Mobile',
    status: 'Archived',
    tech: ['Flutter', 'Dart', 'Supabase'],
    label: 'Mobile App · 2025',
    appIconPath: assets.icons.projectKin,

    about: [
      'A social media app that aims to remove the manipulation tactics established platforms use to monetise your attention. Kin wants to help you rebuild creativity and find daily inspiration, until you can do it on your own.',
    ],

    privacy: {
      updated: 'February 19, 2026',
      contact: 'info@stateless-labs.com',
      collectsData: false,
    },

    hasAuthPages: true,
  },

  {
    slug: 'calculator',
    name: 'Calculator',
    tagline: 'A clean, minimal calculator for Android and iOS.',
    year: '2024',
    platform: 'Mobile',
    status: 'Live',
    tech: ['Flutter', 'Dart', 'Android', 'iOS'],
    label: 'Mobile App · 2024',
    appIconPath: assets.icons.projectFunnyCalculator,

    about: [
      'A fast, minimal calculator built with Flutter using BLoC state management and Clean Architecture. Supports standard arithmetic, percentages, decimal numbers, and real time expression preview. No ads, no tracking.',
    ],

    features: [
      'Addition, subtraction, multiplication, division',
      'Percentage and decimal support',
      'Expression preview while typing',
      'Works fully offline',
      'No data collection',
      'No permissions required',
    ],

    stores: { googlePlay: '#', appStore: '#' },
    storeNote: 'Available on both major app stores.',
    legalNote: 'No personal data is collected. No permissions beyond optional haptic feedback on Android. No network access.',

    privacy: {
      updated: 'February 19, 2026',
      contact: 'info@stateless-labs.com',
      collectsData: false,
      androidPermission: true,
    },
  },

  {
    slug: 'raw-intel',
    name: 'RawIntel',
    tagline: 'Raw intelligence, without the noise. An unbiased, privacy-first news aggregator.',
    year: '2026',
    platform: 'Cross-platform',
    status: 'Beta',
    tech: ['Flutter', 'Dart', 'Node.js', 'PostgreSQL', 'Supabase'],
    label: 'Cross-platform App · 2026',
    appIconPath: assets.icons.projectRawIntel,

    about: [
      'RawIntel was built to strip away the sensationalism and tracking inherent in modern journalism. It aggregates top stories, uses transparent algorithms to highlight heavily biased phrasing, and presents the core facts from multiple verified sources in a clean, distraction-free interface.',
      'Privacy is a first-class feature. The app blocks all third-party analytics, prevents fingerprinting, and requires only a verified email to sync your reading preferences across devices. No hidden algorithms manipulate your feed; you see the news exactly as it unfolds.'
    ],

    features: [
      'Multi-source verification to cross-check claims instantly',
      'On-device bias detection highlighting emotionally loaded terminology',
      'Strict chronological feed with zero algorithmic manipulation',
      'Completely ad-free and tracker-free reading experience',
      'Secure cross-device syncing via Supabase Auth',
      'Email confirmation required to ensure platform integrity'
    ],

    stackNotes: [
      'Flutter for a seamless native experience on iOS, Android, and Web',
      'Node.js backend for parsing and sanitizing news APIs',
      'Supabase (PostgreSQL) for secure user preferences and Auth',
      'Offline-first architecture with local SQLite caching'
    ],

    stores: { googlePlay: '#', appStore: '#', web: 'https://app.rawintel.example.com' },
    storeNote: 'Currently in Beta. Available on web and private test tracks for mobile.',
    legalNote: 'RawIntel acts strictly as a neutral aggregator. We collect zero analytics. Your reading preferences are tied only to your confirmed email address and are never sold.',

    privacy: {
      updated: 'August 28, 2026',
      contact: 'privacy@rawintel.example.com',
      collectsData: true,
      summaryOverride: 'We collect the bare minimum required to sync your preferences. We do not track your reading history, sell your data, or serve third-party ads.',
      permissions: [
        { name: 'INTERNET', purpose: 'Required to fetch the latest news articles and sync your account.' }
      ],
      dataCollected: [
        'Email address (requires confirmation) and hashed password for account access',
        'Opt-in saved topics and trusted source preferences'
      ],
      localStorageNote: 'Locally caches recently read articles on your device to save bandwidth and enable offline reading.'
    },

    terms: {
      updated: 'August 28, 2026',
      contact: 'legal@rawintel.example.com',
      summaryOverride: 'We provide the aggregator; you provide the critical thinking. These terms ensure a safe, private environment for all readers.',
      minimumAge: 16,
      hasAccounts: true,
      hasPayments: false,
      hasUserContent: false,
      governingLaw: 'EU'
    },

    hasAuthPages: true,
    hasEmailConfirmation: true,
    hasPasswordReset: true,

    deletion: {
      identifierLabel: 'Account Email',
      extraNote: 'Deleting your account will instantly remove your email and all saved preferences from our active database.'
    }
  }
]

// ─────────────────────────────────────────────────────────────────────────────
// STATUS PAGES   auth and email confirmation
// ─────────────────────────────────────────────────────────────────────────────
export type StatusPageType =
  | 'auth-success' | 'auth-failed'
  | 'email-sent' | 'email-confirmed' | 'email-failed'
  | 'reset-sent' | 'reset-success' | 'reset-failed'

export interface StatusPageConfig {
  type: StatusPageType
  headline: string
  statusCode?: string
  statusLabel: string
  body: string
  primaryCta: { label: string; href: string }
  footer: string
}

export const statusPages: Record<StatusPageType, StatusPageConfig> = {
  'auth-success': {
    type: 'auth-success',
    headline: 'Access Granted.',
    statusCode: '200',
    statusLabel: 'Authentication Successful',
    body: 'Identity verified. You can return to the application, this window will close automatically.',
    primaryCta: { label: 'Open App', href: '#' },
    footer: 'SECURE SESSION',
  },
  'auth-failed': {
    type: 'auth-failed',
    headline: 'Access Denied.',
    statusCode: '401',
    statusLabel: 'Authentication Failed',
    body: 'The authentication attempt could not be completed. This may be due to an expired session, cancelled request, or invalid credentials.',
    primaryCta: { label: 'Try Again', href: '#' },
    footer: 'SESSION ENDED',
  },
  'email-sent': {
    type: 'email-sent',
    headline: 'Message Delivered.',
    statusCode: undefined,
    statusLabel: 'Sent',
    body: 'The confirmation email is on its way. Check your inbox and follow the link to complete sign up.',
    primaryCta: { label: 'Open App', href: '#' },
    footer: 'EMAIL CONFIRMATION',
  },
  'email-confirmed': {
    type: 'email-confirmed',
    headline: 'Email Verified.',
    statusCode: '200',
    statusLabel: 'Confirmed',
    body: 'Your email address has been verified. Your account is now active and ready to use.',
    primaryCta: { label: 'Log in to App', href: '/login' },
    footer: 'ACCOUNT ACTIVE',
  },
  'email-failed': {
    type: 'email-failed',
    headline: 'Verification Failed.',
    statusCode: '400',
    statusLabel: 'Confirmation Failed',
    body: 'The verification link has expired or is invalid. Please request a new confirmation email.',
    primaryCta: { label: 'Resend Email', href: '#' },
    footer: 'ACTION REQUIRED',
  },
  'reset-sent': {
    type: 'reset-sent',
    headline: 'Reset Link Sent.',
    statusCode: undefined,
    statusLabel: 'Sent',
    body: 'If that address has an account, a reset link is on its way. The link expires in one hour, and asking again invalidates the previous one.',
    primaryCta: { label: 'Open App', href: '#' },
    footer: 'CHECK YOUR INBOX',
  },
  'reset-success': {
    type: 'reset-success',
    headline: 'Password Changed.',
    statusCode: '200',
    statusLabel: 'Password Updated',
    body: 'Your password has been changed and every other session has been signed out. If this was not you, contact us straight away.',
    primaryCta: { label: 'Sign In', href: '/login' },
    footer: 'SESSIONS REVOKED',
  },
  'reset-failed': {
    type: 'reset-failed',
    headline: 'Reset Failed.',
    statusCode: '400',
    statusLabel: 'Reset Link Invalid',
    body: 'This reset link has expired or has already been used. Request a fresh one and it will arrive within a minute.',
    primaryCta: { label: 'Request New Link', href: '#' },
    footer: 'ACTION REQUIRED',
  },
}
// ─────────────────────────────────────────────────────────────────────────────
// SHAPE TIMELINE   hero particle morph schedule
// ─────────────────────────────────────────────────────────────────────────────
// Every song time interval for the hero lives here.
//
//   timelineConfig  the rhythm knobs
//   SEQUENCE        the order shapes cycle in, repeats for the whole track
//   shapeTimeline   generated from those two, one entry per arrival
//
// Semantics: each shape is FULLY FORMED at its `at` second, and the morph into
// it fills `morphDuration` seconds immediately before that moment.
//
// Want manual control? Delete the buildTimeline() call and export a hand
// written array instead. Nothing downstream cares where the entries came from.

export const timelineConfig = {
  firstHold: 4.5,   // seconds the logo stays fully intact at the start
  interval: 2.8,   // seconds between each later shape's arrival
  morphDuration: 0.8,   // seconds each transition takes
  trackLength: 240,   // generate entries up to here, extras are harmless
} as const

export const SEQUENCE: ShapeName[] = [
  'statelessLogo',
  'icosphere',
  'tesseract',
  'dodecahedron',
  'galaxy',
  'blackHole',
  'androGalaxy',
  'dnaHelix',
  'torusKnot',
  'stellated',
  'hyperboloid',
  'superEllipsoid',
  'trefoil',
  'lissajous',
  'mobiusTube',
  'shell',
  'roseCurve',
]

export interface ShapeTimelineEntry {
  at: number      // seconds into the track, shape fully formed here
  shape: ShapeName
  color?: string      // optional per shape colour override
}

function buildTimeline(): ShapeTimelineEntry[] {
  const { firstHold, interval, morphDuration, trackLength } = timelineConfig
  const out: ShapeTimelineEntry[] = [{ at: 0, shape: SEQUENCE[0] }]
  let t = firstHold + morphDuration
  let i = 1
  while (t < trackLength) {
    out.push({ at: Math.round(t * 100) / 100, shape: SEQUENCE[i % SEQUENCE.length] })
    t += interval
    i++
  }
  return out
}

export const shapeTimeline: ShapeTimelineEntry[] = buildTimeline()

// ─────────────────────────────────────────────────────────────────────────────
// VISUALIZER WINDOWS   music player boom phases
// ─────────────────────────────────────────────────────────────────────────────
//   'retro'  calm phase, bars and peak ticks only
//   'glitch' boom phase, embers, lingering motes, waves, RGB shift
// start and end are seconds into the track. Add, move, or resize freely.

export interface VisualizerWindow {
  start: number
  end: number
  type: 'retro' | 'glitch'
}

export const visualizerWindows: VisualizerWindow[] = [
  { start: 52, end: 99, type: 'retro' },   // 0:52 to 1:39
  { start: 172, end: 222, type: 'glitch' },   // 2:52 to 3:42
]

// ─────────────────────────────────────────────────────────────────────────────
// VOICE ORB
// ─────────────────────────────────────────────────────────────────────────────
// Colour comes from a swatch, movement comes from ORB_MOTION, and every
// control is a key listed in ORB_KEYS. The orb reads all of this at runtime,
// so adding a swatch here immediately adds a chip to its info panel.

export interface OrbSwatch {
  id: string
  label: string
  colors: string[]   // cycles across shapes as the orb morphs, five reads well
  far: string     // deep tone particles fade toward at depth
  glow: string     // bloom colour as a bare "r,g,b" string, no rgb() wrapper
  accent: string     // header dot, chip highlight, active states
}

export const ORB_SWATCHES: OrbSwatch[] = [
  {
    id: 'cosmic-orange',
    label: 'Cosmic',
    colors: ['#FF6B2B', '#FFA35C', '#FFB347', '#FF8C55', '#F2E9DC'],
    far: '#1A0A04',
    glow: '255,107,43',
    accent: '#FF8C55',
  },
  {
    id: 'ice-blue',
    label: 'Ice',
    colors: ['#4DA6FF', '#61DAFF', '#1BCAFF', '#C8E8FF', '#7C9FFF'],
    far: '#04101F',
    glow: '77,166,255',
    accent: '#61DAFF',
  },
  {
    id: 'mint',
    label: 'Mint',
    colors: ['#00FFB2', '#4DFFCF', '#00E5A0', '#8CF5D2', '#E8FFF6'],
    far: '#031A12',
    glow: '0,255,178',
    accent: '#00FFB2',
  },
  {
    id: 'ember',
    label: 'Ember',
    colors: ['#FF4500', '#FF6B2B', '#FF9A5C', '#FFD9A0', '#FFF3E4'],
    far: '#1C0600',
    glow: '255,69,0',
    accent: '#FF7A3C',
  },
  {
    id: 'lime',
    label: 'Lime',
    colors: ['#B2FF4D', '#39FF14', '#8CF54D', '#D6FFA8', '#F4FFE8'],
    far: '#0C1A02',
    glow: '178,255,77',
    accent: '#B2FF4D',
  },
  {
    id: 'bone',
    label: 'Bone',
    colors: ['#F2E9DC', '#FFFFFF', '#D8CFC2', '#E8E8E8', '#C8C8C8'],
    far: '#111111',
    glow: '242,233,220',
    accent: '#E8E0D4',
  },
  {
    id: 'violet',
    label: 'Violet',
    colors: ['#A07AFF', '#C8A8FF', '#7C5CFF', '#E0D0FF', '#F2ECFF'],
    far: '#0D0620',
    glow: '160,122,255',
    accent: '#A07AFF',
  },
]

/** Which swatch each orb opens with. Must match an id above. */
export const ORB_DEFAULT_SWATCH: Record<'blue' | 'orange', string> = {
  blue: 'ice-blue',
  orange: 'cosmic-orange',
}

/** How each orb moves. Blue is the restless one, orange is calm. */
export const ORB_MOTION: Record<'blue' | 'orange', {
  noiseAmp: number
  noiseSpeed: number
  jitter: number
  breathe: number
}> = {
  orange: { noiseAmp: 1.00, noiseSpeed: 1.0, jitter: 0.020, breathe: 0.030 },
  blue: { noiseAmp: 1.75, noiseSpeed: 1.9, jitter: 0.055, breathe: 0.048 },
}

// One source of truth for controls: the key handler matches on `key`, the info
// panel prints `display` and `label`. Change a key here and both follow.
// Keys reach whichever orb the pointer is over, and are ignored entirely while
// the title field has focus.

export interface OrbBinding {
  key: string   // matched against event.key, lower cased
  display: string   // what the info panel shows
  label: string   // what it does
}

export const ORB_KEYS: Record<string, OrbBinding> = {
  nextShape: { key: 'e', display: 'E', label: 'Next shape' },
  prevShape: { key: 'q', display: 'Q', label: 'Previous shape' },
  toggleAuto: { key: 'c', display: 'C', label: 'Auto cycle on or off' },
  toggleSpin: { key: 'z', display: 'Z', label: 'Spin on or off' },
  nextColor: { key: 'x', display: 'X', label: 'Next colour' },
  prevColor: { key: 'w', display: 'W', label: 'Previous colour' },
  toggleMic: { key: 'm', display: 'M', label: 'Mic reactivity on or off' },
  toggleRec: { key: 'r', display: 'R', label: 'Start or stop recording' },
  reset: { key: 'g', display: 'G', label: 'Reset to defaults' },
  toggleInfo: { key: 'i', display: 'I', label: 'Show or hide this panel' },
  close: { key: 'escape', display: 'Esc', label: 'Close the orb' },
}

/** Ordered list used to render the help panel. */
export const ORB_KEY_LIST: OrbBinding[] = Object.values(ORB_KEYS)

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE FLAGS
// ─────────────────────────────────────────────────────────────────────────────

export const flags = {
  showParticleBackground: true,
  showBgLogoOnHome: true,
} as const