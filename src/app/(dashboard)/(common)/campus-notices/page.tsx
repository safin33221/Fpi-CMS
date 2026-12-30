"use client";

import { useMemo, useState } from "react";
import { Bell, CalendarDays } from "lucide-react";

import {
  EmptyMobileState,
  MobileCard,
  StatusPill,
} from "@/components/mobile/MobilePrimitives";
import { BottomSheet } from "@/components/mobile/BottomSheet";
import { cn } from "@/lib/utils";

interface NoticeItem {
  id: string;
  title: string;
  category: "Academic" | "Exam" | "Admin";
  date: string;
  summary: string;
  body: string;
}

const SAMPLE_NOTICES: NoticeItem[] = [
  {
    id: "n1",
    title: "Mid-Term Assessment Schedule Published",
    category: "Exam",
    date: "2026-12-22",
    summary: "Mid-term class tests and practical evaluations begin next week.",
    body: "All departments are instructed to complete Mid-Term theory and practical evaluations according to the published routine. Students must carry their Digital/Physical ID cards to the exam rooms.",
  },
  {
    id: "n2",
    title: "75% Attendance Requirement Reminder",
    category: "Academic",
    date: "2026-12-18",
    summary: "Minimum 75% attendance is mandatory for BTEB final form fill-up.",
    body: "Students are advised to monitor their subject-wise attendance percentage regularly in the Academics tab. Those below 75% must meet their Department Head.",
  },
  {
    id: "n3",
    title: "Winter Campus Office Hours",
    category: "Admin",
    date: "2026-12-15",
    summary: "Accounts and Registrar counters operate 8:30 AM – 2:30 PM.",
    body: "Fee verification, document clearance, and scholarship inquiries will be processed during regular morning shift hours at the Registrar and Accounts block.",
  },
];

const CATEGORIES = ["All", "Academic", "Exam", "Admin"] as const;

export default function NoticesPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selected, setSelected] = useState<NoticeItem | null>(null);

  const filtered = useMemo(() => {
    if (category === "All") return SAMPLE_NOTICES;
    return SAMPLE_NOTICES.filter((n) => n.category === category);
  }, [category]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "pressable shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold",
              category === cat
                ? "bg-[#3730A3] text-white border-[#3730A3]"
                : "bg-white text-slate-600 border-[#E5E7EB]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyMobileState
          icon={Bell}
          title="No notices"
          description="No announcements in this category yet."
        />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((notice) => (
            <MobileCard
              key={notice.id}
              interactive
              onClick={() => setSelected(notice)}
              className="p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <StatusPill
                  tone={
                    notice.category === "Exam"
                      ? "amber"
                      : notice.category === "Academic"
                        ? "indigo"
                        : "neutral"
                  }
                >
                  {notice.category}
                </StatusPill>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 tabular-nums">
                  <CalendarDays className="h-3 w-3" />
                  {new Date(notice.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </div>

              <h3 className="text-[15px] font-semibold text-slate-900 leading-snug">
                {notice.title}
              </h3>
              <p className="text-[13px] text-slate-500 line-clamp-2">
                {notice.summary}
              </p>
            </MobileCard>
          ))}
        </div>
      )}

      <BottomSheet
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        subtitle={
          selected
            ? `${selected.category} · ${new Date(selected.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`
            : undefined
        }
      >
        {selected && (
          <p className="text-[14px] leading-relaxed text-slate-700">
            {selected.body}
          </p>
        )}
      </BottomSheet>
    </div>
  );
}
