"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimateIn } from "./AnimateIn";
import { SectionLabel } from "./SectionLabel";

interface FaqItem {
  question: string;
  answer: string;
}

interface PageFaqProps {
  items: FaqItem[];
  sectionLabel?: string;
  title?: string;
  highlightWord?: string;
  subtitle?: string;
  dark?: boolean;
}

function FaqJsonLd({ items }: { items: FaqItem[] }) {
  // JSON-LD structured data is safe here because we control the data source
  // (hardcoded FAQ items from constants.ts, not user input)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function PageFaq({
  items,
  sectionLabel = "FREQUENTLY ASKED QUESTIONS",
  title = "Common Questions",
  highlightWord,
  subtitle,
  dark = false,
}: PageFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const renderTitle = () => {
    if (!highlightWord) return title;
    const parts = title.split(highlightWord);
    if (parts.length < 2) return title;
    return (
      <>
        {parts[0]}
        <span className="gradient-text-primary">{highlightWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: dark
          ? "linear-gradient(180deg, #0F0F1A 0%, #0A0A14 100%)"
          : "linear-gradient(180deg, rgba(248,249,252,0.5) 0%, rgba(255,255,255,0.8) 50%, rgba(248,249,252,0.5) 100%)",
      }}
    >
      <FaqJsonLd items={items} />

      {/* Ambient decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: dark
              ? "radial-gradient(circle, rgba(197,39,37,0.04) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(197,39,37,0.03) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateIn className="text-center mb-14">
          <SectionLabel className="justify-center" light={dark}>
            {sectionLabel}
          </SectionLabel>
          <h2
            className={`text-3xl sm:text-[40px] font-bold leading-tight mb-4 ${
              dark ? "text-white" : "text-text-primary"
            }`}
          >
            {renderTitle()}
          </h2>
          {subtitle && (
            <p
              className={`text-lg max-w-xl mx-auto ${
                dark ? "text-white/50" : "text-text-secondary"
              }`}
            >
              {subtitle}
            </p>
          )}
        </AnimateIn>

        <div className="space-y-3">
          {items.map((item, i) => (
            <AnimateIn key={i} delay={i * 0.06}>
              <div
                className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === i
                    ? dark
                      ? "ring-1 ring-primary/20"
                      : "ring-1 ring-primary/10"
                    : ""
                }`}
                style={{
                  background: dark
                    ? openIndex === i
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(255,255,255,0.04)"
                    : openIndex === i
                      ? "rgba(255,255,255,0.8)"
                      : "rgba(255,255,255,0.5)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: dark
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(255,255,255,0.5)",
                  boxShadow:
                    openIndex === i
                      ? dark
                        ? "0 8px 32px rgba(0,0,0,0.2)"
                        : "0 8px 32px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.6)"
                      : "none",
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                  aria-expanded={openIndex === i}
                >
                  <span
                    className={`text-[15px] font-semibold pr-4 ${
                      dark ? "text-white" : "text-text-primary"
                    }`}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    } ${dark ? "text-white/40" : "text-text-muted"}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    openIndex === i
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-5 pb-5 text-[15px] leading-relaxed ${
                        dark ? "text-white/55" : "text-text-secondary"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
