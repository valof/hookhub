import { Hook } from "@/app/types/hook";

export const hooks: Hook[] = [
  {
    id: "1",
    name: "Block Dangerous Commands",
    description: "Prevents execution of dangerous shell commands like rm -rf, git reset --hard, and force pushes to protected branches. Protects your codebase from accidental destructive operations.",
    category: "Security",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    stars: 47,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "2",
    name: "Auto Format on Save",
    description: "Automatically formats code using Prettier after Edit or Write operations. Ensures consistent code style across your project without manual intervention.",
    category: "Formatting",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    stars: 35,
    eventTypes: ["PostToolUse"]
  },
  {
    id: "3",
    name: "Desktop Notifications",
    description: "Sends desktop notifications when Claude needs attention or completes long-running tasks. Stay informed without constantly monitoring the terminal.",
    category: "Notifications",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    stars: 28,
    eventTypes: ["Notification"]
  },
  {
    id: "4",
    name: "Auto Git Stage",
    description: "Automatically stages modified files after successful edits. Streamlines your git workflow by preparing changes for commit.",
    category: "Workflow",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    stars: 52,
    eventTypes: ["PostToolUse"]
  },
  {
    id: "5",
    name: "Run Tests Before Commit",
    description: "Executes test suite before allowing commits to proceed. Ensures code quality and prevents broken tests from being committed.",
    category: "Testing",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
    author: "ChrisWiles",
    stars: 41,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "6",
    name: "Protect Secrets",
    description: "Blocks commits containing potential secrets like API keys, passwords, or tokens. Prevents sensitive data from accidentally entering version control.",
    category: "Security",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    stars: 64,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "7",
    name: "Slack Notifications",
    description: "Sends Slack messages when Claude encounters errors or completes tasks. Keep your team informed about automation progress.",
    category: "Notifications",
    repoUrl: "https://github.com/decider/claude-hooks",
    author: "decider",
    stars: 22,
    eventTypes: ["Notification"]
  },
  {
    id: "8",
    name: "ESLint Auto Fix",
    description: "Runs ESLint with auto-fix after code modifications. Maintains code quality standards automatically without manual linting.",
    category: "Formatting",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    author: "johnlindquist",
    stars: 38,
    eventTypes: ["PostToolUse"]
  },
  {
    id: "9",
    name: "Commit Message Generator",
    description: "Generates semantic commit messages based on staged changes using AI. Creates consistent, meaningful commit messages automatically.",
    category: "Workflow",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    stars: 56,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "10",
    name: "Type Check Before Build",
    description: "Runs TypeScript type checking before production builds. Catches type errors early and ensures type safety in deployment.",
    category: "Testing",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
    author: "ChrisWiles",
    stars: 31,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "11",
    name: "Bundle Size Monitor",
    description: "Warns when changes increase bundle size beyond threshold. Helps maintain optimal application performance and load times.",
    category: "Automation",
    repoUrl: "https://github.com/decider/claude-hooks",
    author: "decider",
    stars: 19,
    eventTypes: ["PostToolUse"]
  },
  {
    id: "12",
    name: "Branch Name Validator",
    description: "Enforces branch naming conventions like feature/, bugfix/, hotfix/. Maintains consistent git workflow across team members.",
    category: "Workflow",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
    author: "ChrisWiles",
    stars: 27,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "13",
    name: "Permission Request Logger",
    description: "Logs all permission requests to a file for audit purposes. Provides transparency and tracking of Claude's actions.",
    category: "Security",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    stars: 15,
    eventTypes: ["PermissionRequest"]
  },
  {
    id: "14",
    name: "Auto Import Organizer",
    description: "Automatically organizes and sorts import statements after code changes. Maintains clean, readable code structure consistently.",
    category: "Formatting",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    author: "johnlindquist",
    stars: 44,
    eventTypes: ["PostToolUse"]
  },
  {
    id: "15",
    name: "Code Coverage Checker",
    description: "Verifies code coverage meets minimum threshold before commits. Ensures comprehensive testing and code quality standards.",
    category: "Testing",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
    author: "ChrisWiles",
    stars: 33,
    eventTypes: ["PreToolUse"]
  },
  {
    id: "16",
    name: "Dependency Update Notifier",
    description: "Checks for outdated dependencies and notifies about available updates. Keeps project dependencies current and secure.",
    category: "Automation",
    repoUrl: "https://github.com/decider/claude-hooks",
    author: "decider",
    stars: 25,
    eventTypes: ["SessionStart"]
  },
  {
    id: "17",
    name: "API Documentation Generator",
    description: "Automatically generates API documentation from code comments after changes. Keeps documentation in sync with codebase.",
    category: "Automation",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    stars: 29,
    eventTypes: ["PostToolUse"]
  },
  {
    id: "18",
    name: "Database Migration Validator",
    description: "Validates database migration files before execution. Prevents potentially destructive database operations from running.",
    category: "Security",
    repoUrl: "https://github.com/decider/claude-hooks",
    author: "decider",
    stars: 21,
    eventTypes: ["PreToolUse"]
  }
];
