const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

content = content.replace(
`        logger.warning("Contact form submission failed due to missing fields", { form: "contact" });
        logger.warning("Quote form submission failed due to missing fields", { form: "quote" });
        return res.status(400).json({ error: "Missing required fields." });`,
`        logger.warning("Contact form submission failed due to missing fields", { form: "contact" });
        return res.status(400).json({ error: "Missing required fields." });`
);

fs.writeFileSync('server.ts', content);
