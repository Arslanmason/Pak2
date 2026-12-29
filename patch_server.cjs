const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

// Insert import
content = content.replace(
  'import nodemailer from "nodemailer";',
  'import nodemailer from "nodemailer";\nimport { logger } from "./logger";'
);

// Form submissions (Contact)
content = content.replace(
  'console.warn("SMTP_PASS not configured. Simulating email delivery for preview.");',
  'logger.warning("SMTP_PASS not configured. Simulating email delivery for preview.", { form: "contact", hasEmail: !!email });'
);
content = content.replace(
  'res.json({ success: true });',
  'logger.info("Contact form submitted successfully", { form: "contact", hasEmail: !!email, hasPhone: !!phone });\n            res.json({ success: true });'
);
content = content.replace(
  'console.error("Failed to send contact email:", error);',
  'logger.error("Failed to send contact email", { error: error instanceof Error ? error.message : String(error), form: "contact" });'
);
content = content.replace(
  'return res.status(400).json({ error: "Missing required fields." });',
  'logger.warning("Contact form submission failed due to missing fields", { form: "contact" });\n        return res.status(400).json({ error: "Missing required fields." });'
);

// Form submissions (Quote)
content = content.replace(
  'console.warn("SMTP_PASS not configured. Simulating quote email delivery for preview.");',
  'logger.warning("SMTP_PASS not configured. Simulating quote email delivery for preview.", { form: "quote", referenceId });'
);
content = content.replace(
  'res.json({ success: true, referenceId });',
  'logger.info("Quote form submitted successfully", { form: "quote", referenceId, serviceRequired: data.serviceRequired });\n            res.json({ success: true, referenceId });'
);
content = content.replace(
  'console.error("Failed to send quote email:", error);',
  'logger.error("Failed to send quote email", { error: error instanceof Error ? error.message : String(error), form: "quote" });'
);
content = content.replace(
  'return res.status(400).json({ error: "Missing required fields." });',
  'logger.warning("Quote form submission failed due to missing fields", { form: "quote" });\n        return res.status(400).json({ error: "Missing required fields." });'
);

// Auth
content = content.replace(
  'return res.status(401).json({ authorized: false, error: "No token provided" });',
  'logger.warning("Auth verification failed: No token provided");\n        return res.status(401).json({ authorized: false, error: "No token provided" });'
);
content = content.replace(
  'return res.status(403).json({ authorized: false, error: "Access denied. Unauthorized email." });',
  'logger.warning("Auth verification failed: Unauthorized email", { email: payload?.email });\n        return res.status(403).json({ authorized: false, error: "Access denied. Unauthorized email." });'
);
content = content.replace(
  'res.json({ authorized: true, user: { email: payload.email, name: payload.name } });',
  'logger.info("Auth verification successful", { email: payload.email });\n            res.json({ authorized: true, user: { email: payload.email, name: payload.name } });'
);
content = content.replace(
  'console.error("Auth verification failed", error);',
  'logger.error("Auth verification failed", { error: error instanceof Error ? error.message : String(error) });'
);

fs.writeFileSync('server.ts', content);
