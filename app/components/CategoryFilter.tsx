"use client";

import { HookCategory } from "@/app/types/hook";

interface CategoryFilterProps {
  activeCategory: HookCategory | "All";
  onCategoryChange: (category: HookCategory | "All") => void;
}

const categories: Array<HookCategory | "All"> = [
  "All",
  "Security",
  "Automation",
  "Formatting",
  "Notifications",
  "Workflow",
  "Testing"
];

export const CategoryFilter = ({ activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center" role="tablist" aria-label="Filter hooks by category">
      {categories.map(category => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 ${
              isActive
                ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black"
                : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700"
            }`}
            role="tab"
            aria-selected={isActive}
            aria-label={`Filter by ${category}`}
            tabIndex={0}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
