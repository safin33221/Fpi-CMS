"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

import { EDITORIAL_EASE } from "@/components/module/public/shared/EditorialMotion";
import { ACADEMIC_FAQS } from "./btebAcademicData";

export function AcademicFaqAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(ACADEMIC_FAQS[0].id);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const lastIndex = ACADEMIC_FAQS.length - 1;
    let targetIndex: number | null = null;

    if (event.key === "ArrowDown") {
      targetIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowUp") {
      targetIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = lastIndex;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      buttonRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] bg-white">
      {ACADEMIC_FAQS.map((item, idx) => {
        const isOpen = openId === item.id;
        const triggerId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                ref={(el) => {
                  buttonRefs.current[idx] = el;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors duration-200 editorial-ease hover:text-[#0B5D3B] focus:outline-none focus-visible:bg-[#F8FAFC] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B5D3B]"
              >
                <span className="flex items-start gap-3.5 sm:gap-5">
                  <span
                    className={`mt-0.5 text-xs font-bold tabular-nums transition-colors duration-200 editorial-ease ${
                      isOpen
                        ? "text-[#0B5D3B]"
                        : "text-[#9CA3AF] group-hover:text-[#0B5D3B]"
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`text-[15px] font-bold leading-snug sm:text-base ${
                      isOpen
                        ? "text-[#0B5D3B]"
                        : "text-[#111827] group-hover:text-[#0B5D3B]"
                    }`}
                  >
                    {item.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border transition-colors duration-200 editorial-ease ${
                    isOpen
                      ? "border-[#0B5D3B] bg-[#0B5D3B] text-white"
                      : "border-[#E5E7EB] bg-white text-[#4B5563] group-hover:border-[#0B5D3B] group-hover:text-[#0B5D3B]"
                  }`}
                >
                  <Plus
                    className={`h-3.5 w-3.5 transition-transform duration-200 editorial-ease ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, height: "auto" }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, height: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: EDITORIAL_EASE,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pl-8 pr-6 sm:pl-10 sm:pr-12">
                    <p className="text-[14.5px] leading-relaxed text-[#374151]">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
