import { Download } from 'lucide-react';
import { resumeDocument } from '../../data/resume';

export function ResumeDownload({
  variant = 'outline',
}: {
  variant?: 'filled' | 'outline' | 'text';
}) {
  if (!resumeDocument.url) return null;
  return (
    <a
      className={`arrow-link arrow-link--${variant} resume-download`}
      href={resumeDocument.url}
      download={resumeDocument.filename}
    >
      <Download size={17} aria-hidden="true" />
      <span>Download CV</span>
      <span className="sr-only"> (PDF)</span>
    </a>
  );
}
