import "server-only";

/** Email works once the Gmail address and app password are set. SMTP_URL is for local testing. */
export const emailEnabled = Boolean(process.env.SMTP_URL || (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD));
