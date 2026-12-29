const fs = require('fs');

let content = fs.readFileSync('server.ts', 'utf8');

// remove the import from the middle
content = content.replace("import { OAuth2Client } from 'google-auth-library';", "");
content = content.replace('const client = new OAuth2Client("426929088931-o974n5ocr1eel4331j1phv2t0g699ptt.apps.googleusercontent.com");', "");

// put at the top
content = `import { OAuth2Client } from 'google-auth-library';\n` + content;

// put client instantiation inside startServer
content = content.replace('async function startServer() {', 'async function startServer() {\nconst oauthClient = new OAuth2Client("426929088931-o974n5ocr1eel4331j1phv2t0g699ptt.apps.googleusercontent.com");\n');

// update client name in verify route
content = content.replace(/client\.verifyIdToken/g, 'oauthClient.verifyIdToken');

fs.writeFileSync('server.ts', content);
