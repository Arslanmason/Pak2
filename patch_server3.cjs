const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

content = content.replace(
`      if (!data.name || !data.email || !data.vesselName || !data.serviceRequired) {
        return res.status(400).json({ error: "Missing required fields." });
      }`,
`      if (!data.name || !data.email || !data.vesselName || !data.serviceRequired) {
        logger.warning("Quote form submission failed due to missing fields", { form: "quote" });
        return res.status(400).json({ error: "Missing required fields." });
      }`
);

fs.writeFileSync('server.ts', content);
