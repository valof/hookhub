export interface Hook {
  id: string;
  name: string;
  description: string;
  category: HookCategory;
  repoUrl: string;
  author?: string;
  stars?: number;
  eventTypes?: string[];
}

export type HookCategory =
  | "Security"
  | "Automation"
  | "Formatting"
  | "Notifications"
  | "Workflow"
  | "Testing"
  | "Other";
