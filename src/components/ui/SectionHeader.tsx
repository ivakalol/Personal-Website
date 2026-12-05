import type { ReactNode } from 'react';

/** Survey-sheet style header: index and label on a rule, then the section's own heading. */
export function SectionHeader({
  index,
  label,
  note,
  children,
  aside,
}: {
  index: string;
  label: string;
  note?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="section-header" data-reveal>
      <div className="section-rule">
        <span className="section-index">{index}</span>
        <span className="section-label">{label}</span>
        {note && <span className="section-note">{note}</span>}
      </div>
      <div className="section-title-row">
        {children}
        {aside && <div className="section-aside">{aside}</div>}
      </div>
    </header>
  );
}
