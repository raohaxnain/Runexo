"use client";

import React, { useState, useRef, useLayoutEffect } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
const contentRef = useRef<HTMLDivElement | null>(null);
const [height, setHeight] = useState("0px");

useLayoutEffect(() => {
  if (contentRef.current) {
    const newHeight = isOpen
      ? `${contentRef.current.scrollHeight}px`
      : "0px";
    setHeight(newHeight);
  }
}, [isOpen]);

  return (
    <div className="w-full faq-items-style"
       style={{
        transform: isOpen ? "scale(1.01)" : "scale(1)",
        opacity: isOpen ? 1 : 0.95,
      }}
    >
    <div
      className="w-full transition-all duration-300"
    >
      <button
        onClick={onToggle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.01)";
          e.currentTarget.style.opacity = "1";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.opacity = "0.95";
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = "scale(0.99)";
          e.currentTarget.style.opacity = "0.9";
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = "scale(1.01)";
          e.currentTarget.style.opacity = "1";
        }}
        className="w-full px-6 py-[22px] flex  cursor-pointer items-center justify-between text-left rounded-2xl shadow-sm transition-all duration-300"
        style={{ willChange: "transform" }}
        aria-expanded={isOpen}
      >
        <span className="font-inter text-white pr-4">{question}</span>
        <svg
          className="w-6 h-6 flex-shrink-0 transition-transform duration-500"
          style={{
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          color="rgb(255, 255, 255)"
        >
          <path
            fillRule="evenodd"
            d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-700"
        style={{
          height,
          opacity: isOpen ? 1 : 0,
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="px-8 pt-4 pb-6 rounded-b-2xl -mt-2">
          <p className="text-white/60 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
    </div>
  );
};

interface FAQProps {
  items: { question: string; answer: string }[];
  allowMultipleOpen?: boolean;
  className?: string;
  gap?: number;
}

const FAQ: React.FC<FAQProps> = ({
  items = [],
  allowMultipleOpen = false,
  className = "",
  gap = 10,
}) => {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    setOpenIndexes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) newSet.delete(index);
      else {
        if (!allowMultipleOpen) newSet.clear();
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className={`w-full max-w-[592px] ml-auto ${className}`}>
      <div className="flex flex-col" style={{ gap: `${gap}px` }}>
        {items.map((item, index) => (
          <FAQItem
            key={index}
            question={item.question}
            answer={item.answer}
            isOpen={openIndexes.has(index)}
            onToggle={() => toggleItem(index)}
          />
        ))}
      </div>
    </div>
  );
};

const RunexoFAQ: React.FC = () => {
  const faqData = [
    {
      question: "What is Runexo?",
      answer:
        "Runexo is a cloud GPU platform that gives immediate access to high-compute performance to developers, researchers, and organizations. You can launch environments for AI training, inference, and creative tools like Stable Diffusion, ComfyUI, and ControlNet in one click.",
    },
    {
      question: "Why should I choose Runexo over buying GPUs?",
      answer:
        "GPUs are costly, difficult to scale, and typically constrained by supply. Runexo enables paying only as needed, scaling up/down in real time, and enterprise-level GPUs without up-front costs or maintenance.",
    },
    {
      question: "Who can use Runexo?",
      answer:
        "Everyone who needs computing power. If you are a lone developer experimenting with AI art, a startup running production inference, or a global corporation researching at scale, Runexo was created for you.",
    },
    {
      question: "How does pricing work?",
      answer:
        "Pay only for what you use. Choose your GPU type, launch your instance, and track consumption in real time. No surprise bills—only transparent, pay-as-you-go pricing.",
    },
    {
      question: "Where is Runexo headquartered?",
      answer:
        "Runexo Inc. was established in 2025 and is incorporated in Ontario, Canada. We are built on a foundation of compliance, transparency, and global reach to serve customers everywhere.",
    },
  ];

  return (
    <div className="w-full">
      <FAQ items={faqData} allowMultipleOpen={false} gap={10} />
    </div>
  );
};

export default RunexoFAQ;
