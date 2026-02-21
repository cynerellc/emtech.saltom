import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/types/common";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export function Breadcrumb({ items, light = true }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex items-center gap-1.5 flex-wrap">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 && (
                <ChevronRight
                  size={14}
                  className={light ? "text-white/40" : "text-text-muted"}
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`text-[13px] transition-colors ${
                    light
                      ? "text-white/60 hover:text-white"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={`text-[13px] ${
                    light ? "text-white/80" : "text-text-secondary"
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
