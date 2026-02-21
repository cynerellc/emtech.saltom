"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <HelpCircle size={24} className="text-primary" />
        <h2 className="text-[28px] font-bold text-text-primary">
          Common{" "}
          <span className="gradient-text-primary">Questions</span>
        </h2>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, index) => (
          <FaqItem
            key={index}
            question={item.question}
            answer={item.answer}
            isOpen={openIndex === index}
            onToggle={() => toggle(index)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FaqItem({ question, answer, isOpen, onToggle, index }: FaqItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [answer]);

  return (
    <div
      className={`rounded-xl overflow-hidden transition-all duration-200 relative ${
        isOpen
          ? "glass-light shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
          : "glass-light opacity-80 hover:opacity-100"
      }`}
    >
      {/* Gradient left-border accent for active item */}
      {isOpen && (
        <div
          className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl"
          style={{ background: "linear-gradient(180deg, #C52725, #CC4918)" }}
        />
      )}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        id={`faq-header-${index}`}
        className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer group"
      >
        <span className="text-[15px] font-medium text-text-primary pr-4 group-hover:text-primary transition-colors">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`text-text-muted flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-header-${index}`}
        style={{
          maxHeight: isOpen ? `${height}px` : "0px",
          opacity: isOpen ? 1 : 0,
        }}
        className="transition-all duration-300 ease-in-out overflow-hidden"
      >
        <div ref={contentRef} className="px-5 pb-4">
          <p className="text-[14px] text-text-secondary leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
