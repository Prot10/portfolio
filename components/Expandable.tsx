"use client";

import { ReactNode, useState } from "react";

export const INITIAL_VISIBLE = 3;

export const useExpandable = () => {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    setExpanded((open) => !open);
  };

  return { expanded, toggle };
};

interface CollapsibleExtraProps {
  open: boolean;
  children: ReactNode;
}

export const CollapsibleExtra = ({ open, children }: CollapsibleExtraProps) => {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
      aria-hidden={!open}
      {...(!open ? { inert: true } : {})}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
};

interface ExpandToggleProps {
  expanded: boolean;
  onClick: () => void;
}

export const ExpandToggle = ({ expanded, onClick }: ExpandToggleProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className="mt-6 font-mono text-xs text-paper-faint hover:text-signal transition-colors"
    >
      {expanded ? "See less" : "See more"}
      <span className="ml-1 inline-block" aria-hidden="true">
        {expanded ? "↑" : "↓"}
      </span>
    </button>
  );
};
