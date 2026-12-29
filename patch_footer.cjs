const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.tsx', 'utf8');

const regex = /<a\s+href="https:\/\/wa\.me\/2348033338495[\s\S]*?<\/a>/;

const replacement = `<div className="flex flex-col space-y-2">
                <a 
                  href="https://wa.me/2348033338495?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20your%20marine%20engineering%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors"
                >
                  <MessageCircle size={16} />
                  <span>+234 803 333 8495</span>
                </a>
                <a 
                  href="https://wa.me/2348020376918?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20your%20marine%20engineering%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors"
                >
                  <MessageCircle size={16} />
                  <span>+234 802 037 6918</span>
                </a>
              </div>`;

content = content.replace(regex, replacement);
fs.writeFileSync('src/components/Footer.tsx', content);
