"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export interface GoogleReviewData {
  author: string;
  paragraphs: string[];
}

export function GoogleReviewCard({ review }: { review: GoogleReviewData }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = review.paragraphs.length > 1;
  const visible = expanded || !hasMore ? review.paragraphs : [review.paragraphs[0]];

  return (
    <article className="p-6 rounded-2xl bg-background border border-border flex flex-col">
      <div className="flex gap-0.5 mb-3">
        {[...Array(5)].map((_, j) => (
          <Star key={j} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>
      <div className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 space-y-3">
        {visible.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="self-start text-sm font-medium text-primary hover:text-primary/80 transition-colors mb-4"
          aria-expanded={expanded}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
      <div className="pt-4 border-t border-border">
        <span className="text-sm font-medium text-foreground">{review.author}</span>
      </div>
    </article>
  );
}
