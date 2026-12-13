/**
 * Editable Exhibition & Academic Project Configuration
 * Update academic details and deployment URL here without touching page logic.
 */
export const EXHIBITION_CONFIG = {
  brandName: 'MedNexus AI',
  tagline: 'Connected Intelligence for Better Healthcare',
  visionTagline: 'Five Medical AI Tools. One Connected Intelligence Platform.',
  projectTopic: 'Exploring AI-Powered Medical Assistants',
  exhibitionType: 'AI Explore Exhibition',
  institution: 'PES Institute of Technology and Management',
  department: 'Department of Computer Science and Design',
  subject: 'Artificial Intelligence',
  subjectCode: 'BCS515B',
  academicYear: '2026',
  deployedUrl:
    import.meta.env.VITE_PUBLIC_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://mednexus-ai.vercel.app'),
  objectives: [
    'Unify five real-world medical AI tools into one structured educational discovery hub.',
    'Explain how AI operates across medicines, clinical decisions, radiology images, and lab reports.',
    'Provide five safe, transparent interactive demonstrations that never fabricate diagnoses.',
    'Highlight medical AI benefits, technical limitations, privacy, and mandatory clinician oversight.',
  ],
};
