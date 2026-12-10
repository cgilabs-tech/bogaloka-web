"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Boxes, ChefHat, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { NeedCategory, NeedCategoryGroup } from "@/types";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { cn } from "@/lib/utils";

interface CategoryTabsProps {
  groups: NeedCategoryGroup[];
  categories: NeedCategory[];
}

const groupIcons: Record<string, LucideIcon> = {
  "bahan-supply": Boxes,
  peralatan: ChefHat,
  "software-teknologi": Sparkles,
};

export function CategoryTabs({ groups, categories }: CategoryTabsProps) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "");
  const activeGroup = groups.find((g) => g.id === activeId) ?? groups[0];
  const visible = categories.filter((c) => c.groupId === activeId);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Kategori kebutuhan"
        className="flex flex-wrap gap-2 border-b border-forest/12 pb-1"
      >
        {groups.map((group) => {
          const Icon = groupIcons[group.id] ?? Boxes;
          const selected = group.id === activeId;
          return (
            <button
              key={group.id}
              id={`tab-${group.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${group.id}`}
              onClick={() => setActiveId(group.id)}
              className={cn(
                "group relative flex items-center gap-2 rounded-t-xl px-4 py-3 text-left transition-colors sm:px-5",
                selected
                  ? "text-forest"
                  : "text-ink-soft hover:text-forest",
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  selected ? "text-orange-deep" : "text-forest/50",
                )}
                aria-hidden="true"
              />
              <span className="font-display text-[0.82rem] font-bold tracking-[-0.01em] sm:text-sm">
                {group.label}
              </span>
              {selected && (
                <motion.span
                  layoutId="active-category-tab"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-orange"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          id={`panel-${activeId}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeId}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeGroup && (
            <p className="mt-6 max-w-2xl text-sm leading-6 text-ink-soft">
              {activeGroup.description}
            </p>
          )}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {visible.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                index={index}
                className="h-full"
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
