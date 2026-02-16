"use client";

import { useState } from "react";
import { Hook, HookCategory } from "@/app/types/hook";
import { HookCard } from "@/app/components/HookCard";
import { CategoryFilter } from "@/app/components/CategoryFilter";

interface HookGridProps {
  hooks: Hook[];
}

export const HookGrid = ({ hooks }: HookGridProps) => {
  const [activeCategory, setActiveCategory] = useState<HookCategory | "All">("All");

  const filteredHooks = activeCategory === "All"
    ? hooks
    : hooks.filter(hook => hook.category === activeCategory);

  return (
    <div className="w-full">
      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredHooks.map(hook => (
          <HookCard key={hook.id} hook={hook} />
        ))}
      </div>

      {filteredHooks.length === 0 && (
        <div className="text-center py-12 text-zinc-500 dark:text-zinc-400">
          No hooks found in this category.
        </div>
      )}
    </div>
  );
};
