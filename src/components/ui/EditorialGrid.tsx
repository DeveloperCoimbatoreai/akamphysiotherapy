"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import type { EditorialArticle } from "@/data/akam";
import { EditorialModal } from "./EditorialModal";

interface EditorialGridProps {
  articles: EditorialArticle[];
}

export function EditorialGrid({ articles }: EditorialGridProps) {
  const [selectedArticle, setSelectedArticle] =
    useState<EditorialArticle | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="akam-card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#0A4145]/30 hover:shadow-[0_20px_42px_-22px_rgba(19,78,74,0.22)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBEFEF]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#E6EFEF] px-3 py-1 text-[#0A4145]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#3F5B5D]">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#072B2E]">
                {article.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#3F5B5D]">
                {article.excerpt}
              </p>

              <div className="mt-5 border-t border-[#0A4145]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4145] transition hover:text-[#A47C34]"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <EditorialModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </>
  );
}
