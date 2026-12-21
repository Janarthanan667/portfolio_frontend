import React from 'react';

export default function HighlightTitle({ text, highlight }) {
  if (!text) return null;
  if (!highlight || !highlight.trim()) return text;

  const escaped = highlight.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    part.toLowerCase() === highlight.trim().toLowerCase() ? (
      <span key={idx} style={{ color: 'var(--accent-primary)' }}>
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}
