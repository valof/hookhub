# HookHub - Project Specification

## Context

HookHub is a directory and showcase application for open source Claude Code hooks. Claude Code hooks are user-defined automation scripts that execute at specific points in the Claude Code lifecycle (e.g., before tool use, after edits, on session start). The developer community is creating useful hooks for security, automation, formatting, and workflow enhancement, but there's no centralized place to discover and browse them.

HookHub solves this problem by providing a curated, browsable gallery of high-quality Claude hooks with clear descriptions, categorization, and direct links to their GitHub repositories.

## Product Vision

**MVP Goal:** Create a clean, functional web application that displays Claude Code hooks in a visually appealing grid layout, allowing developers to discover and explore hooks quickly.

**Target Users:**
- Claude Code users looking for productivity-enhancing hooks
- Developers wanting to learn from existing hook implementations
- Open source contributors seeking inspiration for new hooks

## Technical Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Fonts:** Geist Sans (primary), Geist Mono (code)
- **Deployment:** Vercel-ready

## Core Features (MVP)

### 1. Hook Data Model

Each hook displayed in HookHub has the following attributes:

```typescript
interface Hook {
  id: string;                    // Unique identifier
  name: string;                  // Display name (e.g., "Block Dangerous Commands")
  description: string;           // Brief description (2-3 sentences max)
  category: HookCategory;        // Primary category
  repoUrl: string;              // GitHub repository URL
  author?: string;              // GitHub username or organization
  stars?: number;               // GitHub stars (optional for MVP)
  eventTypes?: string[];        // Hook events (e.g., ["PreToolUse", "PostToolUse"])
}

type HookCategory =
  | "Security"       // Prevent dangerous operations
  | "Automation"     // Auto-format, auto-stage, etc.
  | "Formatting"     // Code formatting and linting
  | "Notifications"  // Desktop/Slack notifications
  | "Workflow"       // Git workflow, commit helpers
  | "Testing"        // Test automation, validation
  | "Other";         // Miscellaneous
```

### 2. Main Page Layout (Grid View)

**Route:** `/` (home page)

**Layout Structure:**
```
┌─────────────────────────────────────────────────┐
│  Header                                         │
│  - HookHub logo/title                          │
│  - Brief tagline                               │
│  - Category filter bar                         │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│  Hook Grid (Responsive)                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │  Hook    │  │  Hook    │  │  Hook    │     │
│  │  Card 1  │  │  Card 2  │  │  Card 3  │     │
│  └──────────┘  └──────────┘  └──────────┘     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │  Hook    │  │  Hook    │  │  Hook    │     │
│  │  Card 4  │  │  Card 5  │  │  Card 6  │     │
│  └──────────┘  └──────────┘  └──────────┘     │
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│  Footer                                         │
│  - Link to contribute                          │
│  - GitHub repo link                            │
└─────────────────────────────────────────────────┘
```

**Grid Specifications:**
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column
- Gap: 24px (gap-6)
- Responsive breakpoints: Tailwind's `sm:` and `lg:` utilities

### 3. Hook Card Component

**Visual Design:**
```
┌────────────────────────────────────┐
│ 🔒 Security Badge                  │
│                                    │
│ Block Dangerous Commands           │ ← Name (font-bold, text-lg)
│                                    │
│ Prevents execution of dangerous    │ ← Description (text-sm)
│ shell commands like rm -rf and     │
│ git reset --hard                   │
│                                    │
│ ┌────────────┐  ┌──────────────┐  │
│ │ View Repo  │  │ PreToolUse   │  │ ← Actions + Event badge
│ └────────────┘  └──────────────┘  │
│                                    │
│ ★ 47  •  @karanb192             │ ← Metadata (optional)
└────────────────────────────────────┘
```

**Card Styling:**
- Background: `bg-zinc-50 dark:bg-zinc-900`
- Border: `border border-zinc-200 dark:border-zinc-800`
- Padding: `p-6`
- Rounded corners: `rounded-lg`
- Hover effect: `hover:shadow-lg transition-shadow`
- Category badge: Colored pill with category name

**Card Interactions:**
- Entire card is clickable/hoverable
- Primary action: "View Repo" button → Opens GitHub URL in new tab
- Hover state: Subtle elevation/shadow
- Focus state: Visible outline for keyboard navigation

### 4. Category Filter

**Functionality:**
- Horizontal pill-style filter bar below header
- "All" option (default selected)
- One pill per category (Security, Automation, etc.)
- Click to filter hooks by category
- Visual indication of active filter

**Styling:**
```
[ All ]  [ Security ]  [ Automation ]  [ Formatting ]  [ Notifications ]  [ Workflow ]
  ↑
Active state: bg-zinc-900 dark:bg-zinc-100, text-white dark:text-black
Inactive state: bg-zinc-200 dark:bg-zinc-800, text-zinc-700 dark:text-zinc-300
```

### 5. Data Source (MVP)

**Approach:** Hardcoded/static data for MVP

Create a TypeScript file with curated hook data:

```typescript
// app/data/hooks.ts
export const hooks: Hook[] = [
  {
    id: "1",
    name: "Block Dangerous Commands",
    description: "Prevents execution of dangerous shell commands like rm -rf, git reset --hard, and force pushes to protected branches.",
    category: "Security",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    eventTypes: ["PreToolUse"]
  },
  // ... more hooks from research
];
```

**Initial Hook Collection:**
Based on research, populate with 15-20 hooks from:
- karanb192/claude-code-hooks
- disler/claude-code-hooks-mastery
- ChrisWiles/claude-code-showcase
- decider/claude-hooks
- Anthropic official examples

### 6. Header/Hero Section

**Content:**
- **Title:** "HookHub" (large, bold, Geist Sans)
- **Tagline:** "Discover and explore Claude Code hooks from the community"
- **Description:** 1-2 sentence explanation of what hooks are
- **Styling:** Centered, gradient text effect optional, ample padding

### 7. Footer

**Content:**
- Link to HookHub GitHub repo
- "Add Your Hook" link (points to contribution guidelines)
- Optional: Credits, social links

## Design Guidelines

### Color Palette
- **Primary:** Zinc scale (neutral, works well in dark mode)
- **Category badges:** Distinct colors per category
  - Security: Red (`bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300`)
  - Automation: Blue (`bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300`)
  - Formatting: Purple (`bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300`)
  - Notifications: Yellow (`bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300`)
  - Workflow: Green (`bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300`)
  - Testing: Indigo (`bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300`)

### Typography
- **Headings:** Geist Sans, font-bold
- **Body:** Geist Sans, font-normal
- **Code snippets:** Geist Mono (if needed)

### Spacing
- Section padding: `py-12 px-6`
- Component gaps: `gap-6` for grid, `gap-4` for internal card elements
- Consistent use of Tailwind spacing scale

### Responsive Design
- Mobile-first approach
- Test at 375px (mobile), 768px (tablet), 1440px (desktop)
- Ensure touch targets are 44x44px minimum

### Accessibility
- Semantic HTML (`<header>`, `<main>`, `<footer>`, `<article>`)
- ARIA labels on interactive elements
- Keyboard navigation support (Tab, Enter)
- Focus visible states
- Alt text for any icons/images
- Color contrast ratio ≥ 4.5:1

## File Structure

```
app/
├── layout.tsx                 # Root layout (existing)
├── page.tsx                   # Home page (MODIFY - main hook grid)
├── globals.css                # Global styles (existing)
├── components/
│   ├── HookCard.tsx          # Individual hook card component
│   ├── HookGrid.tsx          # Grid container with filtering logic
│   ├── CategoryFilter.tsx    # Category filter pills
│   ├── Header.tsx            # Site header with title/tagline
│   └── Footer.tsx            # Site footer
├── data/
│   └── hooks.ts              # Static hook data
└── types/
    └── hook.ts               # TypeScript interfaces
```

## Implementation Priority

**Phase 1: Core Structure**
1. Create TypeScript interfaces (`types/hook.ts`)
2. Create static hook data (`data/hooks.ts`) with 15-20 curated hooks
3. Build `HookCard` component with proper styling
4. Build `HookGrid` component to layout cards responsively

**Phase 2: Filtering**
5. Build `CategoryFilter` component
6. Add client-side filtering logic to `HookGrid`
7. Handle "All" vs specific category selection

**Phase 3: Polish**
8. Build `Header` and `Footer` components
9. Update `page.tsx` to compose all components
10. Test responsive behavior and dark mode
11. Verify accessibility with keyboard navigation

## Out of Scope (Future Enhancements)

- Search functionality
- Individual hook detail pages
- GitHub API integration for live data
- User authentication
- Hook submissions/contributions via UI
- Analytics/popular hooks tracking
- Tags/multi-category support
- Sort options (newest, most stars, etc.)

## Success Criteria

✅ Grid displays 15+ hooks with accurate data
✅ Cards are visually appealing and consistent
✅ Category filter works correctly
✅ Responsive on mobile, tablet, desktop
✅ Dark mode looks good
✅ All links open correctly in new tabs
✅ Keyboard navigation works
✅ No console errors or warnings
✅ Passes `npm run build` successfully

## Testing Checklist

- [ ] Desktop Chrome: Grid displays 3 columns
- [ ] Mobile Safari: Grid displays 1 column, cards are readable
- [ ] Dark mode toggle: All components adapt correctly
- [ ] Category filter: Clicking each category shows only matching hooks
- [ ] "All" filter: Shows all hooks
- [ ] "View Repo" links: Open correct GitHub URLs in new tab
- [ ] Keyboard Tab: Can navigate through all interactive elements
- [ ] Keyboard Enter: Can activate buttons and links
- [ ] Screen reader: Content makes sense when read linearly

## Notes

- Keep code simple and maintainable for MVP
- Use TypeScript interfaces to ensure type safety
- Follow Next.js 16 App Router best practices
- Prefer server components where possible (no interactivity needed)
- Use `"use client"` directive only for `CategoryFilter` (has state for active filter)
- Keep bundle size small - no unnecessary dependencies
