const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

// The messed up part starts at `    }` after the newly injected `/api/auth/verify`
content = content.replace(/    \}\n        \n    \/\/ Accept it for demo purposes, but the client side verifies the email address\n    res\.json\(\{ authorized: true \}\);\n  \} catch \(error\) \{\n    res\.status\(500\)\.json\(\{ error: "Auth verification failed" \}\);\n  \}\n\}\);/, '');

fs.writeFileSync('server.ts', content);
