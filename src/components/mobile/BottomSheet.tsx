"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center lg:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
          />

          {/* Sheet on Mobile, Centered Dialog on Desktop */}
          <motion.div
            initial={{ y: "100%", opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 500) {
                onClose();
              }
            }}
            className="relative z-10 w-full max-w-full lg:max-w-[520px] rounded-t-3xl lg:rounded-2xl bg-white border-t border-x lg:border border-slate-200 shadow-2xl pb-safe lg:pb-0 max-h-[85dvh] flex flex-col"
          >
            {/* Drag Handle (Mobile only) */}
            <div className="flex lg:hidden justify-center pt-2.5 pb-1 shrink-0">
              <div className="h-1 w-10 rounded-full bg-slate-300" />
            </div>

            {(title || subtitle) && (
              <div className="flex items-start justify-between gap-3 px-5 pt-2 lg:pt-4 pb-3 border-b border-slate-100 shrink-0">
                <div className="min-w-0">
                  {title && (
                    <h3 className="text-[16px] font-semibold text-slate-900 truncate">
                      {title}
                    </h3>
                  )}
                  {subtitle && (
                    <p className="text-[13px] text-slate-500 mt-0.5 truncate">
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close sheet"
                  className="touch-target flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 -mr-2 -mt-1 pressable"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}

            <div className="overflow-y-auto px-5 py-4 overscroll-contain">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
