// Site-wide contact settings.
// Set contactEmail to show an email link for "Request access"; while it's
// empty, the link opens LinkedIn instead.
export const contactEmail = '';
export const linkedinUrl = 'https://www.linkedin.com/in/ngudesign';

/** Link for asking about / requesting access to a case study */
export function requestAccessHref(projectTitle: string): string {
  if (!contactEmail) return linkedinUrl;
  const subject = `Access to your ${projectTitle} case study`;
  const body = `Hi Lisa,\n\nI'd love to read your ${projectTitle} case study. Could you share the password?\n\nThanks,\n`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
