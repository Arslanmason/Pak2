const fs = require('fs');
let content = fs.readFileSync('src/pages/ServiceDetailsPage.tsx', 'utf8');

const oldRegex = /<a\s+href="https:\/\/wa\.me\/2348033338495[\s\S]*?<\/a>/;

const replacement = `<div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest block text-center">Chat on WhatsApp</span>
                  <div className="flex flex-col gap-2">
                    <a 
                      href={\`https://wa.me/2348033338495?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20\${encodeURIComponent(service.title)}.\`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      <MessageCircle size={14} className="mr-1.5" />
                      <span>+234 803 333 8495</span>
                    </a>
                    <a 
                      href={\`https://wa.me/2348020376918?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20\${encodeURIComponent(service.title)}.\`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      <MessageCircle size={14} className="mr-1.5" />
                      <span>+234 802 037 6918</span>
                    </a>
                  </div>
                </div>`;

content = content.replace(oldRegex, replacement);

if (!content.includes("import { MessageCircle }") && !content.includes("MessageCircle,")) {
    content = content.replace(/import {([^}]+)} from 'lucide-react';/, "import { $1, MessageCircle } from 'lucide-react';");
}

fs.writeFileSync('src/pages/ServiceDetailsPage.tsx', content);
