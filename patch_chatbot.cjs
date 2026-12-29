const fs = require('fs');
let content = fs.readFileSync('src/components/AIChatbot.tsx', 'utf8');

const chatbotWindowCode = content.replace("export default function AIChatbot() {", "export default function AIChatbotWindow({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (val: boolean) => void }) {")
  .replace("const [isOpen, setIsOpen] = useState(false);", "")
  .replace(/<motion\.button\s+whileHover=\{\{ scale: 1\.05 \}\}[\s\S]*?<\/motion\.button>/, ""); // remove the button

const newChatbotCode = `
import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';

const AIChatbotWindow = React.lazy(() => import('./AIChatbotWindow'));

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <Suspense fallback={null}>
          <AIChatbotWindow isOpen={isOpen} setIsOpen={setIsOpen} />
        </Suspense>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-pak-red text-white rounded-full shadow-2xl flex items-center justify-center relative group z-50 mt-4"
      >
        <div className="absolute inset-0 bg-pak-red rounded-full animate-ping opacity-20 group-hover:opacity-40 transition-opacity"></div>
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
}
`;

fs.writeFileSync('src/components/AIChatbotWindow.tsx', chatbotWindowCode);
fs.writeFileSync('src/components/AIChatbot.tsx', newChatbotCode);

