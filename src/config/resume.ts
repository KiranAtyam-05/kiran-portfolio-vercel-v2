/**
 * Single source of truth for the resume file.
 * Drop a new PDF at public/resume/ and (if the name differs) update RESUME_FILE.
 * Everything on the site picks up the change automatically.
 */
export const RESUME_FILE = "kiran-atyam-resume.pdf";
export const RESUME_URL = `/resume/${RESUME_FILE}`;
export const RESUME_DOWNLOAD_NAME = "Kiran-Atyam-Resume.pdf";
export const RESUME_UPDATED = "Aug 2026";
