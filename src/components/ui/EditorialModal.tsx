"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Clock, X } from "lucide-react";
import type { EditorialArticle } from "@/data/akam";

interface EditorialModalProps {
  article: EditorialArticle | null;
  onClose: () => void;
}

export function EditorialModal({ article, onClose }: EditorialModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#053D42]/65 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="editorial-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#0A4145]/15 bg-[#F5F6F6] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#072B2E] shadow-md transition hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-56 w-full sm:h-64">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="rounded-full bg-[#E6EFEF] px-3 py-1 text-[#0A4145]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#3F5B5D]">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h3
                id="editorial-modal-title"
                className="mt-4 font-display text-2xl font-semibold text-[#072B2E] sm:text-3xl"
              >
                {article.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#3F5B5D] sm:text-base">
                {article.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#0A4145]/12 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0A4145]">
                  Key Takeaways
                </p>
                <ul className="mt-3 space-y-2">
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#072B2E]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A47C34]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-xs text-[#3F5B5D]">
                General movement education prepared for AKAM Physiotherapy Centre.
                Individual treatment is always determined after in-person evaluation.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0A4145]/12 pt-5">
                <Link
                  href="/contact#appointment-form"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8B6728]"
                >
                  <span>Book An Evaluation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#0A4145]/20 px-4 py-2 text-sm font-medium text-[#0A4145] transition hover:bg-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
