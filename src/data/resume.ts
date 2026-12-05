// The 2026 PDF is the primary source. See CONTENT_TO_FILL.md for source conflicts.
import { resumePublication } from './resumePublication';

export const resumeDocument = {
  url: __HAS_RESUME_PDF__ && resumePublication.status === 'ready' ? '/resume.pdf' : undefined,
  filename: 'Ivaylo-Chernev-CV.pdf',
  label: '2026 CV · PDF',
  status: resumePublication.status,
};

export const professionalSummary =
  'Software developer and Computer Science & Business Administration student at the American University in Bulgaria. I currently work as a junior developer in the Data Warehouse department at Datamax AD and lead design at The Hub AUBG. Earlier experience includes a B2B consulting internship at Cerillion Technologies, working with Linux infrastructure and SQL, and freelance frontend development.';

export const spokenLanguages = ['Bulgarian (native)', 'English (IELTS)', 'German (A2)'];
