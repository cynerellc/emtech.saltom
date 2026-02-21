"use client";

import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import { AnimateIn } from "@/components/ui/AnimateIn";

const SCHEDULE = [
  { day: "Sunday", hours: "9:00 AM - 6:00 PM", dayIndex: 0 },
  { day: "Monday", hours: "9:00 AM - 6:00 PM", dayIndex: 1 },
  { day: "Tuesday", hours: "9:00 AM - 6:00 PM", dayIndex: 2 },
  { day: "Wednesday", hours: "9:00 AM - 6:00 PM", dayIndex: 3 },
  { day: "Thursday", hours: "9:00 AM - 6:00 PM", dayIndex: 4 },
  { day: "Friday", hours: "Closed", dayIndex: 5 },
  { day: "Saturday", hours: "Closed", dayIndex: 6 },
];

function getOpenStatus(): { isOpen: boolean; dayIndex: number } {
  const now = new Date();
  const uaeTime = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Dubai" })
  );
  const dayIndex = uaeTime.getDay();
  const hour = uaeTime.getHours();

  const isWorkDay = dayIndex >= 0 && dayIndex <= 4;
  const isWorkHour = hour >= 9 && hour < 18;

  return { isOpen: isWorkDay && isWorkHour, dayIndex };
}

export function WorkingHours() {
  const [status, setStatus] = useState<{ isOpen: boolean; dayIndex: number }>(() => getOpenStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getOpenStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const currentDay = status.dayIndex;

  return (
    <div>
      <AnimateIn variant="fadeUp">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/[0.06] flex items-center justify-center">
            <Clock size={22} className="text-primary" />
          </div>
          <h2 className="text-[28px] font-bold text-text-primary">
            Working{" "}
            <span className="gradient-text-primary">Hours</span>
          </h2>

          <span
            className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              status.isOpen
                ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                : "bg-red-50 text-red-500 border border-red-200"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                status.isOpen
                  ? "bg-emerald-500 animate-pulse-soft"
                  : "bg-red-400"
              }`}
            />
            {status.isOpen ? "Open Now" : "Closed"}
          </span>
        </div>
      </AnimateIn>

      <AnimateIn variant="fadeUp" delay={0.1}>
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="divide-y divide-[rgba(0,0,0,0.06)]">
            {SCHEDULE.map((item) => {
              const isToday = item.dayIndex === currentDay;
              const isClosed = item.hours === "Closed";

              return (
                <div
                  key={item.day}
                  className={`flex items-center justify-between px-6 py-4 transition-colors ${
                    isToday ? "bg-primary/[0.03]" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isToday ? "bg-primary" : "bg-transparent"
                      }`}
                    />
                    <span
                      className={`text-[15px] ${
                        isToday
                          ? "font-semibold text-text-primary"
                          : "text-text-secondary"
                      }`}
                    >
                      {item.day}
                    </span>
                  </div>
                  <span
                    className={`text-[15px] ${
                      isClosed
                        ? "text-text-muted"
                        : isToday
                        ? "font-semibold text-primary"
                        : "text-text-secondary"
                    }`}
                  >
                    {item.hours}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="px-6 py-3 border-t border-[rgba(0,0,0,0.06)] bg-[rgba(0,0,0,0.01)]">
            <p className="text-xs text-text-muted text-center">
              GST (Gulf Standard Time) &middot; UTC+4
            </p>
          </div>
        </div>
      </AnimateIn>
    </div>
  );
}
