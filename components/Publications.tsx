"use client";

import {
  CollapsibleExtra,
  ExpandToggle,
  INITIAL_VISIBLE,
  useExpandable,
} from "@/components/Expandable";
import { Publication, publications, socialLinks } from "@/data";
import { useState } from "react";

const scholarUrl = socialLinks.find((link) => link.label === "Scholar")?.url;

const PublicationItem = ({
  pub,
  expanded,
  onToggle,
}: {
  pub: Publication;
  expanded: boolean;
  onToggle: () => void;
}) => {
  return (
    <article className="border-b border-[rgba(255,255,255,0.08)] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full text-left py-5 sm:py-6 group"
        aria-expanded={expanded}
        disabled={!pub.abstract}
      >
        <div className="flex gap-4 sm:gap-6 items-start min-w-0">
          <span className="font-mono text-xs sm:text-sm text-paper-faint pt-1 w-10 sm:w-12 shrink-0">
            {pub.year}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-base sm:text-lg md:text-xl text-paper leading-snug group-hover:text-signal transition-colors">
                {pub.title}
              </h3>
              {pub.abstract && (
                <span className="font-mono text-xs text-paper-faint group-hover:text-signal transition-colors pt-1 shrink-0">
                  {expanded ? "−" : "+"}
                </span>
              )}
            </div>
            {pub.citations > 0 && (
              <p className="mt-1 font-mono text-[10px] text-paper-faint">
                {pub.citations} citation
                {pub.citations !== 1 ? "s" : ""}
              </p>
            )}
            <p className="mt-2 text-xs sm:text-sm text-paper-faint break-words">
              {pub.authors}
            </p>
            <p className="mt-1 text-xs text-paper-faint/70 italic break-words">
              {pub.venue}
            </p>
          </div>
        </div>
      </button>

      {pub.abstract && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="pb-5 sm:pb-6 pl-14 sm:pl-[4.5rem] pr-1 max-w-prose">
              <p className="text-sm text-paper-muted leading-relaxed border-l-2 border-signal/30 pl-4">
                {pub.abstract}
              </p>
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-mono text-xs link-signal"
              >
                Read paper →
              </a>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

const Publications = () => {
  const [openAbstract, setOpenAbstract] = useState<number | null>(null);
  const { expanded, toggle } = useExpandable();
  const spotlight = publications.find((pub) => pub.spotlight);
  const listed = publications.filter((pub) => !pub.spotlight);
  const preview = listed.slice(0, INITIAL_VISIBLE);
  const extra = listed.slice(INITIAL_VISIBLE);

  const renderItem = (pub: Publication) => (
    <PublicationItem
      key={pub.id}
      pub={pub}
      expanded={openAbstract === pub.id}
      onToggle={() =>
        setOpenAbstract((current) => (current === pub.id ? null : pub.id))
      }
    />
  );

  return (
    <section id="publications" className="py-16 sm:py-24 hairline">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
        <div className="min-w-0">
          <p className="section-label mb-3">Publications</p>
          <h2 className="section-title">
            Peer-reviewed work in medical AI and agentic systems
          </h2>
        </div>
        {scholarUrl && (
          <a
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-paper-faint hover:text-signal transition-colors shrink-0"
          >
            Google Scholar →
          </a>
        )}
      </div>

      {spotlight && (
        <article className="mb-10 sm:mb-12 border border-signal/25 bg-gradient-to-br from-signal/8 via-ink to-ink p-6 sm:p-8">
          <h3 className="font-display text-xl sm:text-2xl text-paper leading-snug">
            {spotlight.title}
          </h3>
          <p className="mt-3 text-xs sm:text-sm text-paper-faint break-words">
            {spotlight.authors}
          </p>
          <p className="mt-1 text-xs text-paper-faint/70 italic break-words">
            {spotlight.venue}
          </p>
          <p className="mt-4 text-sm text-paper-muted leading-relaxed max-w-prose">
            {spotlight.abstract}
          </p>
          <a
            href={spotlight.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-5 font-mono text-xs link-signal"
          >
            Read paper →
          </a>
        </article>
      )}

      <div>
        {preview.map(renderItem)}
        {extra.length > 0 && (
          <CollapsibleExtra open={expanded}>
            {extra.map(renderItem)}
          </CollapsibleExtra>
        )}
      </div>

      {extra.length > 0 && (
        <ExpandToggle expanded={expanded} onClick={toggle} />
      )}
    </section>
  );
};

export default Publications;
