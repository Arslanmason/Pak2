import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, PlusSquare, X, CheckCircle2 } from 'lucide-react';

interface PWAInstallButtonProps {
  variant?: 'navbar' | 'mobile' | 'badge';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'navbar',
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // If already installed or running as standalone PWA, suppress
  if (isInstalled) {
    return null;
  }

  // If neither installable via beforeinstallprompt nor iOS Safari, do not clutter
  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const buttonContent = (
    <>
      <Download className="w-3.5 h-3.5 text-pak-gold animate-bounce" />
      <span>Install App</span>
    </>
  );

  return (
    <>
      {variant === 'navbar' && (
        <button
          onClick={handleInstallClick}
          aria-label="Install PAK Marine App"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-pak-gold/40 bg-pak-blue/50 hover:bg-pak-blue text-white text-xs font-mono font-medium tracking-wide transition-all duration-200 hover:border-pak-gold shadow-sm ${className}`}
        >
          {buttonContent}
        </button>
      )}

      {variant === 'mobile' && (
        <button
          onClick={handleInstallClick}
          aria-label="Install PAK Marine App"
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-pak-blue/80 border border-pak-gold/40 text-pak-gold hover:text-white text-xs font-mono font-bold tracking-wider uppercase transition-colors ${className}`}
        >
          {buttonContent}
        </button>
      )}

      {variant === 'badge' && (
        <button
          onClick={handleInstallClick}
          aria-label="Install PAK Marine App"
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pak-blue border border-pak-gold/30 hover:border-pak-gold text-white text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-md ${className}`}
        >
          {buttonContent}
        </button>
      )}

      {/* iOS Safari Installation Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm rounded-2xl bg-slate-900 border border-white/10 p-6 shadow-2xl text-white">
            <button
              onClick={() => setShowIOSGuide(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              aria-label="Close installation guide"
            >
              <X size={18} />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-pak-blue p-1 flex items-center justify-center border border-pak-gold/30 shadow-inner">
                <img src="/logo.svg" alt="PAK Marine Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-white">PAK Engineering</h3>
                <p className="text-[11px] font-mono text-pak-gold">Install to iPhone / iPad</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Share className="w-5 h-5 text-pak-gold shrink-0 mt-0.5" />
                <p>
                  1. Tap the <strong className="text-white">Share</strong> button in Safari's bottom toolbar.
                </p>
              </div>
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <PlusSquare className="w-5 h-5 text-pak-gold shrink-0 mt-0.5" />
                <p>
                  2. Scroll down and tap <strong className="text-white">Add to Home Screen</strong>.
                </p>
              </div>
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  3. Launch PAK Marine directly from your home screen for quick offline access!
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-pak-red hover:bg-red-700 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PWAInstallButton;
