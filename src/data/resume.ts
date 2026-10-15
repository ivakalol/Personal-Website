// The 2026 PDF is the primary source. See CONTENT_TO_FILL.md for source conflicts.
import { resumePublication } from './resumePublication';

export const resumeDocument = {
  url: __HAS_RESUME_PDF__ && resumePublication.status === 'ready' ? '/resume.pdf' : undefined,
  filename: 'Ivaylo-Chernev-CV.pdf',
  label: '2026 CV · PDF',
  status: resumePublication.status,
};

export const professionalSummary =
  'Software developer and Computer Science & Business Administration student at the American University in Bulgaria. My work spans web development, Linux infrastructure, and creative design, with experience at Cerillion Technologies, freelance frontend work, and design and development with The Hub AUBG.';

export const spokenLanguages = ['Bulgarian · native', 'English · IELTS', 'German · A2'];
