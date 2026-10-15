import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function ArrowLink({
  href,
  children,
  variant = 'text',
  external = false,
  down = false,
}: {
  href: string;
  children: ReactNode;
  variant?: 'text' | 'filled' | 'outline';
  external?: boolean;
  down?: boolean;
}) {
  const Icon = down ? ArrowDown : ArrowUpRight;
  return (
    <a
      className={`arrow-link arrow-link--${variant}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
