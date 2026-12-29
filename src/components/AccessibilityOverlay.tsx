import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Accessibility,
  Eye,
  Sliders,
  Sparkles,
  Contrast,
  Type,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  Download,
  Copy,
  Check,
  Compass,
  Crosshair,
  FileText,
  ExternalLink,
  X,
  Play,
  Square,
  Search,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { runWCAGAudit, generateMarkdownReport, AuditReport, AuditIssue, WCAGPrinciple } from '../utils/wcagAuditEngine';
import WCAGCategoryChart from './WCAGCategoryChart';

interface A11ySettings {
  contrastMode: 'normal' | 'high-dark' | 'high-light' | 'grayscale' | 'inverted' | 'yellow-black';
  fontSize: number; // 100, 115, 130, 150
  dyslexiaFont: boolean;
  letterSpacing: boolean;
  highlightLinks: boolean;
  largeTouchTargets: boolean;
  reduceMotion: boolean;
  readingGuide: boolean;
  largeCursor: boolean;
}

const DEFAULT_SETTINGS: A11ySettings = {
  contrastMode: 'normal',
  fontSize: 100,
  dyslexiaFont: false,
  letterSpacing: false,
  highlightLinks: false,
  largeTouchTargets: false,
  reduceMotion: false,
  readingGuide: false,
  largeCursor: false,
};

export default function AccessibilityOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'tools' | 'auditor'>('tools');
  const [settings, setSettings] = useState<A11ySettings>(() => {
    try {
      const saved = localStorage.getItem('pak_a11y_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Reading guide position
  const [mouseY, setMouseY] = useState(0);

  // Audio speech synthesis
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  // Audit state
  const [auditReport, setAuditReport] = useState<AuditReport | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [issueFilter, setIssueFilter] = useState<'all' | 'violation' | 'warning' | 'pass'>('all');
  const [selectedCategory, setSelectedCategory] = useState<WCAGPrinciple | 'all'>('all');
  const [highlightedElement, setHighlightedElement] = useState<HTMLElement | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Save settings to localStorage and apply to DOM
  useEffect(() => {
    try {
      localStorage.setItem('pak_a11y_settings', JSON.stringify(settings));
    } catch {
      // Ignore in private storage
    }

    const doc = document.documentElement;

    // 1. Contrast mode
    doc.classList.remove(
      'a11y-high-dark',
      'a11y-high-light',
      'a11y-grayscale',
      'a11y-inverted',
      'a11y-yellow-black'
    );
    if (settings.contrastMode !== 'normal') {
      doc.classList.add(`a11y-${settings.contrastMode}`);
    }

    // 2. Font size
    doc.style.fontSize = settings.fontSize === 100 ? '' : `${settings.fontSize}%`;

    // 3. Dyslexic font
    if (settings.dyslexiaFont) {
      doc.classList.add('a11y-dyslexic');
    } else {
      doc.classList.remove('a11y-dyslexic');
    }

    // 4. Letter spacing
    if (settings.letterSpacing) {
      doc.classList.add('a11y-letter-spacing');
    } else {
      doc.classList.remove('a11y-letter-spacing');
    }

    // 5. Highlight links
    if (settings.highlightLinks) {
      doc.classList.add('a11y-highlight-links');
    } else {
      doc.classList.remove('a11y-highlight-links');
    }

    // 6. Large touch targets
    if (settings.largeTouchTargets) {
      doc.classList.add('a11y-large-targets');
    } else {
      doc.classList.remove('a11y-large-targets');
    }

    // 7. Reduced motion
    if (settings.reduceMotion) {
      doc.classList.add('a11y-reduce-motion');
    } else {
      doc.classList.remove('a11y-reduce-motion');
    }

    // 8. Large cursor
    if (settings.largeCursor) {
      doc.classList.add('a11y-large-cursor');
    } else {
      doc.classList.remove('a11y-large-cursor');
    }
  }, [settings]);

  // Track cursor for reading guide
  useEffect(() => {
    if (!settings.readingGuide) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [settings.readingGuide]);

  // Keyboard shortcut Alt+A to toggle accessibility menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Lock background scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Run audit automatically when switching to auditor tab or when route changes
  const executeAudit = () => {
    setIsScanning(true);
    setTimeout(() => {
      const report = runWCAGAudit();
      setAuditReport(report);
      setIsScanning(false);
    }, 250);
  };

  useEffect(() => {
    if (activeTab === 'auditor' && isOpen) {
      executeAudit();
    }
  }, [activeTab, isOpen, location.pathname]);

  // Speech Reader
  const handleToggleSpeech = () => {
    setSpeechError(null);
    if (!('speechSynthesis' in window)) {
      setSpeechError('Speech synthesis is not supported on this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const title = document.title;
    const h1 = document.querySelector('h1')?.innerText || '';
    const mainText = document.querySelector('main')?.innerText.slice(0, 400) || 'PAK Engineering Marine Operations.';
    const textToSpeak = `PAK Engineering Limited. ${title}. Main Heading: ${h1}. Content excerpt: ${mainText}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  // Jump to page landmark
  const scrollToLandmark = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      (el as HTMLElement).focus?.();
    }
  };

  // Highlight specific audit element on page
  const handleHighlightElement = (issue: AuditIssue) => {
    if (!issue.element && issue.selector) {
      const el = document.querySelector(issue.selector) as HTMLElement;
      if (el) issue.element = el;
    }

    if (issue.element) {
      setIsOpen(false); // minimize drawer so user sees the element
      issue.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedElement(issue.element);

      // Create glowing beacon ring around element
      issue.element.classList.add('a11y-inspected-element');
      setTimeout(() => {
        issue.element?.classList.remove('a11y-inspected-element');
        setHighlightedElement(null);
      }, 4000);
    }
  };

  const handleCopyReport = () => {
    if (!auditReport) return;
    const markdown = generateMarkdownReport(auditReport);
    navigator.clipboard.writeText(markdown).then(() => {
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    });
  };

  const handleDownloadReport = () => {
    if (!auditReport) return;
    const markdown = generateMarkdownReport(auditReport);
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PAK-Engineering-WCAG21-Audit-${location.pathname.replace(/\//g, '_') || 'home'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredIssues = auditReport
    ? auditReport.issues.filter((issue) => {
        const matchesSeverity = issueFilter === 'all' || issue.severity === issueFilter;
        const matchesCategory = selectedCategory === 'all' || issue.principle === selectedCategory;
        return matchesSeverity && matchesCategory;
      })
    : [];

  return (
    <>
      {/* 1. Global Reading Guide Overlay */}
      {settings.readingGuide && (
        <div
          className="fixed left-0 right-0 h-10 bg-pak-gold/20 border-y-2 border-pak-gold pointer-events-none z-[9999] transition-transform duration-75"
          style={{ top: `${mouseY - 20}px` }}
        />
      )}

      {/* 2. Floating Accessibility Trigger Button */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2.5 rounded-full bg-[#0A1526] hover:bg-[#10203a] text-white border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-2xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          aria-label="Open Accessibility & WCAG 2.1 Compliance Suite (Alt + A)"
          aria-expanded={isOpen}
          title="Accessibility & WCAG 2.1 Audit (Alt + A)"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#050A14] transition-colors">
            <Accessibility className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <span className="hidden sm:inline font-mono font-bold text-xs uppercase tracking-wider text-slate-200 group-hover:text-white pr-1">
            Accessibility
          </span>
          <span className="hidden lg:inline px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-[#D4AF37] border border-white/10">
            Alt+A
          </span>
        </button>
      </div>

      {/* 3. Main Accessibility & WCAG 2.1 Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050A14]/80 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="a11y-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="bg-[#0A1526] border border-white/15 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden relative text-white"
            >
              {/* Header */}
              <div className="p-5 sm:p-6 border-b border-white/10 bg-[#050A14]/85 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                    <Accessibility className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 id="a11y-modal-title" className="font-serif font-bold text-lg text-white flex flex-wrap items-center gap-2">
                      Accessibility & WCAG Suite
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        WCAG 2.1 AA
                      </span>
                    </h2>
                    <p className="text-xs text-gray-400 font-mono">
                      PAK Engineering Ltd Maritime Compliance
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close accessibility modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-white/10 bg-slate-950/40 p-1.5 gap-1.5">
                <button
                  onClick={() => setActiveTab('tools')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 ${
                    activeTab === 'tools'
                      ? 'bg-pak-gold text-slate-950 shadow-md shadow-pak-gold/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  <span>Assistive Tools</span>
                </button>
                <button
                  onClick={() => setActiveTab('auditor')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 ${
                    activeTab === 'auditor'
                      ? 'bg-pak-gold text-slate-950 shadow-md shadow-pak-gold/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>WCAG 2.1 Auditor</span>
                  {auditReport && (
                    <span className="ml-1 px-1.5 py-0.2 rounded text-[10px] bg-slate-950 text-pak-gold">
                      {auditReport.score}%
                    </span>
                  )}
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-6 overflow-y-auto flex-1 space-y-6 scrollbar-thin">
                {activeTab === 'tools' ? (
                  /* ========================================================
                     TAB 1: ASSISTIVE ACCESSIBILITY TOOLS
                     ======================================================== */
                  <div className="space-y-6">
                    {/* Visual Contrast Profiles */}
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-pak-gold font-bold flex items-center gap-2 mb-3">
                        <Contrast className="w-4 h-4" />
                        <span>Contrast & Visual Profiles</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {[
                          { id: 'normal', label: 'Default Marine', bg: 'bg-slate-900 border-white/20' },
                          { id: 'high-dark', label: 'High Contrast (Dark)', bg: 'bg-black border-amber-400 text-amber-300' },
                          { id: 'high-light', label: 'High Contrast (Light)', bg: 'bg-white text-slate-950 border-slate-400' },
                          { id: 'grayscale', label: 'Monochrome', bg: 'bg-zinc-800 text-zinc-300 border-zinc-500' },
                          { id: 'inverted', label: 'Inverted Colors', bg: 'bg-indigo-950 text-amber-200 border-indigo-400' },
                          { id: 'yellow-black', label: 'Yellow on Black', bg: 'bg-black text-yellow-300 border-yellow-400' },
                        ].map((mode) => (
                          <button
                            key={mode.id}
                            onClick={() =>
                              setSettings((s) => ({
                                ...s,
                                contrastMode: mode.id as A11ySettings['contrastMode'],
                              }))
                            }
                            className={`p-3 rounded-xl border text-xs font-mono font-bold flex flex-col items-center justify-center text-center transition-all ${
                              settings.contrastMode === mode.id
                                ? 'ring-2 ring-pak-gold border-pak-gold shadow-lg shadow-pak-gold/10'
                                : 'opacity-80 hover:opacity-100 hover:border-white/40'
                            } ${mode.bg}`}
                          >
                            <span>{mode.label}</span>
                            {settings.contrastMode === mode.id && (
                              <CheckCircle2 className="w-3.5 h-3.5 mt-1 text-pak-gold" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Text Scaling */}
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-pak-gold font-bold flex items-center justify-between mb-3">
                        <span className="flex items-center gap-2">
                          <Type className="w-4 h-4" />
                          <span>Text Magnification ({settings.fontSize}%)</span>
                        </span>
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {[100, 115, 130, 150].map((size) => (
                          <button
                            key={size}
                            onClick={() => setSettings((s) => ({ ...s, fontSize: size }))}
                            className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                              settings.fontSize === size
                                ? 'bg-pak-gold text-slate-950 border-pak-gold shadow-md'
                                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {size}%
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Typography & Readability Toggles */}
                    <div className="space-y-2.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-pak-gold font-bold block mb-1">
                        Readability & Ergonomics
                      </label>

                      {/* Dyslexic Font */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div>
                          <p className="text-xs font-bold text-white font-mono">Dyslexia-Friendly Font</p>
                          <p className="text-[11px] text-gray-400">High-legibility typeface with distinct glyph shapes</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.dyslexiaFont}
                          onChange={(e) => setSettings((s) => ({ ...s, dyslexiaFont: e.target.checked }))}
                          className="w-5 h-5 accent-pak-gold rounded cursor-pointer"
                        />
                      </div>

                      {/* Highlight Links */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div>
                          <p className="text-xs font-bold text-white font-mono">Highlight Interactive Links</p>
                          <p className="text-[11px] text-gray-400">Underline and frame all navigation & action links</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.highlightLinks}
                          onChange={(e) => setSettings((s) => ({ ...s, highlightLinks: e.target.checked }))}
                          className="w-5 h-5 accent-pak-gold rounded cursor-pointer"
                        />
                      </div>

                      {/* Reading Guide */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div>
                          <p className="text-xs font-bold text-white font-mono">Reading Focus Guide</p>
                          <p className="text-[11px] text-gray-400">Ruler bar tracking cursor to aid line-by-line reading</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.readingGuide}
                          onChange={(e) => setSettings((s) => ({ ...s, readingGuide: e.target.checked }))}
                          className="w-5 h-5 accent-pak-gold rounded cursor-pointer"
                        />
                      </div>

                      {/* Large Touch Targets */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div>
                          <p className="text-xs font-bold text-white font-mono">Large Hit Targets (48px)</p>
                          <p className="text-[11px] text-gray-400">Expands button boundaries for steady motor interaction</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.largeTouchTargets}
                          onChange={(e) => setSettings((s) => ({ ...s, largeTouchTargets: e.target.checked }))}
                          className="w-5 h-5 accent-pak-gold rounded cursor-pointer"
                        />
                      </div>

                      {/* Reduce Motion */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div>
                          <p className="text-xs font-bold text-white font-mono">Pause Animations (Reduced Motion)</p>
                          <p className="text-[11px] text-gray-400">Disables parallax, transitions, and pulsing effects</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.reduceMotion}
                          onChange={(e) => setSettings((s) => ({ ...s, reduceMotion: e.target.checked }))}
                          className="w-5 h-5 accent-pak-gold rounded cursor-pointer"
                        />
                      </div>

                      {/* Large Cursor */}
                      <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                        <div>
                          <p className="text-xs font-bold text-white font-mono">High-Contrast Large Cursor</p>
                          <p className="text-[11px] text-gray-400">Enlarges mouse pointer with high-visibility gold border</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={settings.largeCursor}
                          onChange={(e) => setSettings((s) => ({ ...s, largeCursor: e.target.checked }))}
                          className="w-5 h-5 accent-pak-gold rounded cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Speech Reader & Quick Landmarks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        onClick={handleToggleSpeech}
                        className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                          isSpeaking
                            ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                        }`}
                      >
                        {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-pak-gold" />}
                        <span>{isSpeaking ? 'Stop Speech Reader' : 'Speak Page Summary'}</span>
                      </button>

                      <button
                        onClick={() => {
                          setSettings(DEFAULT_SETTINGS);
                          localStorage.removeItem('pak_a11y_settings');
                        }}
                        className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-xs font-mono font-bold text-gray-300 hover:text-red-300 transition-all"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reset All Preferences</span>
                      </button>
                    </div>
                    {speechError && (
                      <p className="text-xs font-mono text-amber-300">{speechError}</p>
                    )}

                    {/* Page Landmarks Navigator */}
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-pak-gold font-bold flex items-center gap-2 mb-2">
                        <Compass className="w-4 h-4" />
                        <span>Quick Landmark Navigation</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: 'Main Content', target: '#main-content' },
                          { label: 'Header Navigation', target: 'header' },
                          { label: 'Footer & Inquiries', target: 'footer' },
                        ].map((lm) => (
                          <button
                            key={lm.target}
                            onClick={() => {
                              scrollToLandmark(lm.target);
                              setIsOpen(false);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-mono text-gray-300 hover:text-white transition-all"
                          >
                            Jump to {lm.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ========================================================
                     TAB 2: AUTOMATED WCAG 2.1 AUDIT ENGINE
                     ======================================================== */
                  <div className="space-y-6">
                    {/* Audit Controls & Page Selector */}
                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 space-y-3">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-pak-gold font-bold tracking-wider block">
                            Active Audit Target
                          </span>
                          <span className="text-xs font-mono text-gray-300">
                            {location.pathname} • {document.title.slice(0, 35)}...
                          </span>
                        </div>
                        <button
                          onClick={executeAudit}
                          disabled={isScanning}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pak-gold hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 shadow-md shadow-pak-gold/20"
                        >
                          <RotateCcw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
                          <span>{isScanning ? 'Auditing DOM...' : 'Re-run Audit'}</span>
                        </button>
                      </div>

                      {/* Quick Route Switcher */}
                      <div className="pt-2 border-t border-white/10 flex items-center gap-2">
                        <span className="text-[11px] font-mono text-gray-400 shrink-0">Switch Page:</span>
                        <select
                          value={location.pathname}
                          onChange={(e) => navigate(e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white focus:ring-2 focus:ring-pak-gold focus:outline-none"
                        >
                          <option value="/">Home (/)</option>
                          <option value="/about">About Us (/about)</option>
                          <option value="/services">Services (/services)</option>
                          <option value="/vessels">Vessel Fleet (/vessels)</option>
                          <option value="/vessel-finder">Vessel Finder (/vessel-finder)</option>
                          <option value="/inspection">Vessel Inspection (/inspection)</option>
                          <option value="/consultancy">Marine Consultancy (/consultancy)</option>
                          <option value="/quote">Request Quote (/quote)</option>
                          <option value="/contact">Contact Page (/contact)</option>
                          <option value="/projects">Projects (/projects)</option>
                          <option value="/insights">Maritime Insights (/insights)</option>
                        </select>
                      </div>
                    </div>

                    {/* Audit Summary Card */}
                    {auditReport && (
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-pak-blue/40 to-slate-950 border border-white/15 relative overflow-hidden">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
                          <div className="flex items-center gap-4">
                            {/* Score Circle */}
                            <div className="relative w-16 h-16 rounded-2xl bg-slate-950 border border-pak-gold/40 flex flex-col items-center justify-center text-center shadow-inner">
                              <span className="text-xl font-bold font-mono text-pak-gold leading-none">
                                {auditReport.score}
                              </span>
                              <span className="text-[9px] font-mono uppercase text-gray-400">/100</span>
                            </div>

                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-serif font-bold text-base text-white">
                                  WCAG 2.1 Compliance Score
                                </h3>
                              </div>
                              <span
                                className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider mt-1 ${
                                  auditReport.score >= 90
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                    : auditReport.score >= 70
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                    : 'bg-red-500/20 text-red-300 border border-red-500/30'
                                }`}
                              >
                                {auditReport.complianceLevel}
                              </span>
                            </div>
                          </div>

                          {/* Export Actions */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={handleCopyReport}
                              className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white transition-colors text-xs flex items-center gap-1.5 font-mono"
                              title="Copy Markdown Report"
                            >
                              {copiedReport ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                              <span className="text-[11px]">{copiedReport ? 'Copied' : 'Copy'}</span>
                            </button>
                            <button
                              onClick={handleDownloadReport}
                              className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white transition-colors text-xs flex items-center gap-1.5 font-mono"
                              title="Download Report as Markdown"
                            >
                              <Download className="w-3.5 h-3.5 text-pak-gold" />
                              <span className="text-[11px]">Download .md</span>
                            </button>
                          </div>
                        </div>

                        {/* Metric Tiles */}
                        <div className="grid grid-cols-3 gap-2 text-center font-mono">
                          <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/30">
                            <div className="text-red-400 font-bold text-lg leading-tight">
                              {auditReport.violationsCount}
                            </div>
                            <div className="text-[10px] text-gray-400 uppercase tracking-wider">Violations</div>
                          </div>
                          <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30">
                            <div className="text-amber-400 font-bold text-lg leading-tight">
                              {auditReport.warningsCount}
                            </div>
                            <div className="text-[10px] text-gray-400 uppercase tracking-wider">Warnings</div>
                          </div>
                          <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
                            <div className="text-emerald-400 font-bold text-lg leading-tight">
                              {auditReport.passesCount}
                            </div>
                            <div className="text-[10px] text-gray-400 uppercase tracking-wider">Passed Rules</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* WCAG POUR Category Compliance Chart & Visual Dashboard */}
                    {auditReport && (
                      <WCAGCategoryChart
                        report={auditReport}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                      />
                    )}

                    {/* Filter Tabs */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs font-mono">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-gray-400 mr-1">Severity:</span>
                        {[
                          { id: 'all', label: `All (${auditReport?.totalEvaluated || 0})` },
                          { id: 'violation', label: `Violations (${auditReport?.violationsCount || 0})` },
                          { id: 'warning', label: `Warnings (${auditReport?.warningsCount || 0})` },
                          { id: 'pass', label: `Passes (${auditReport?.passesCount || 0})` },
                        ].map((f) => (
                          <button
                            key={f.id}
                            onClick={() => setIssueFilter(f.id as any)}
                            className={`px-2.5 py-1 rounded-lg transition-all text-[11px] ${
                              issueFilter === f.id
                                ? 'bg-pak-gold text-slate-950 font-bold'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>

                      {/* Showing count indicator */}
                      <div className="text-[11px] text-gray-400 font-mono">
                        Showing <span className="text-white font-bold">{filteredIssues.length}</span> issues
                      </div>
                    </div>

                    {/* Issues List */}
                    <div className="space-y-3">
                      {filteredIssues.map((issue) => (
                        <div
                          key={issue.id}
                          className={`p-4 rounded-xl border transition-all text-xs ${
                            issue.severity === 'violation'
                              ? 'bg-red-950/20 border-red-500/30'
                              : issue.severity === 'warning'
                              ? 'bg-amber-950/20 border-amber-500/30'
                              : 'bg-emerald-950/20 border-emerald-500/20'
                          }`}
                        >
                          {/* Title & Badges */}
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              {issue.severity === 'violation' && (
                                <AlertOctagon className="w-4 h-4 text-red-400 shrink-0" />
                              )}
                              {issue.severity === 'warning' && (
                                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                              )}
                              {issue.severity === 'pass' && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              <div>
                                <span className="font-bold text-white font-mono mr-2">
                                  {issue.criterion} {issue.criterionName}
                                </span>
                                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-gray-300">
                                  Level {issue.level} • {issue.principle}
                                </span>
                              </div>
                            </div>

                            {/* Highlight Element Button */}
                            {(issue.element || issue.selector) && (
                              <button
                                onClick={() => handleHighlightElement(issue)}
                                className="flex items-center gap-1 px-2 py-1 rounded bg-white/10 hover:bg-pak-gold hover:text-slate-950 font-mono text-[10px] font-bold text-gray-300 transition-colors shrink-0"
                                title="Scroll to and visually highlight this element on the active page"
                              >
                                <Crosshair className="w-3 h-3" />
                                <span>Inspect</span>
                              </button>
                            )}
                          </div>

                          {/* Description */}
                          <p className="text-gray-300 leading-relaxed mb-2 font-sans">
                            {issue.description}
                          </p>

                          {/* Selector or Element snippet */}
                          {issue.elementSummary && (
                            <div className="p-2 rounded bg-black/60 border border-white/5 font-mono text-[11px] text-amber-300/90 mb-2 truncate">
                              {issue.elementSummary}
                            </div>
                          )}

                          {/* Recommendation & Code Snippet */}
                          {issue.recommendation && (
                            <div className="pt-2 border-t border-white/10 text-[11px] text-gray-400">
                              <strong className="text-pak-gold font-mono uppercase text-[10px]">Fix: </strong>
                              {issue.recommendation}
                            </div>
                          )}

                          {issue.codeSnippet && (
                            <pre className="mt-2 p-2 rounded bg-slate-950 border border-white/10 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                              <code>{issue.codeSnippet}</code>
                            </pre>
                          )}
                        </div>
                      ))}

                      {filteredIssues.length === 0 && (
                        <div className="p-8 text-center text-gray-400 font-mono text-xs">
                          No issues found for the selected filter.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Bar */}
              <div className="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs font-mono text-gray-400">
                <span>W3C WCAG 2.1 Level AA Compliant</span>
                <span className="text-pak-gold">PAK Engineering Maritime Systems</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
