"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { portfolioData, type PortfolioItem } from "@/config/site";
import { ProductPreviewMockup } from "./ProductPreviewMockup";

const CATEGORIES: Array<"All" | PortfolioItem["category"]> = [
  "All",
  "Mobile Applications",
  "Websites",
  "AI Projects",
  "Software Platforms",
];

export function PortfolioGrid() {
  const [selected, setSelected] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === selected);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Portfolio categories"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4263EB] ${
                isActive
                  ? "bg-[#4263EB] text-white shadow-sm"
                  : "border border-border bg-surface/60 text-muted hover:border-[#4263EB]/40 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-10 grid gap-8 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-surface/50 p-6 sm:p-8 transition-colors hover:border-[#4263EB]/45"
            >
              <div>
                <ProductPreviewMockup type={item.previewType} />

                <div className="mt-6 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-[#4263EB] dark:text-[#00D4FF]">
                    {item.category}
                  </span>
                  <Link
                    href={item.href}
                    aria-label={`View ${item.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors group-hover:border-[#4263EB]/40 group-hover:text-foreground"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <h2 className="mt-4 text-2xl font-semibold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs font-medium text-foreground">
                  Architecture:{" "}
                  <span className="font-normal text-muted">
                    {item.architectureHighlight}
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.scope.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
