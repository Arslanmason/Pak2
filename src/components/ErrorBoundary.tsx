import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Anchor, RefreshCw, Home, AlertOctagon, PhoneCall, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  copied: boolean;
  showDetails: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    copied: false,
    showDetails: false,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error captured by ErrorBoundary:', error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleReset = () => {
    if (this.props.onReset) {
      this.props.onReset();
    }
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      copied: false,
      showDetails: false,
    });
    // Direct browser to home if needed
    if (window.location.pathname !== '/') {
      window.location.href = '/';
    }
  };

  private handleCopyDiagnostics = () => {
    const { error, errorInfo } = this.state;
    const diagnosticReport = `PAK ENGINEERING LTD - TECHNICAL ERROR REPORT
Time: ${new Date().toISOString()}
URL: ${window.location.href}
User Agent: ${navigator.userAgent}

Error:
${error?.name || 'Error'}: ${error?.message || 'Unknown error'}

Stack:
${error?.stack || 'No stack trace available'}

Component Stack:
${errorInfo?.componentStack || 'No component stack available'}`;

    navigator.clipboard.writeText(diagnosticReport).then(() => {
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2500);
    });
  };

  private toggleDetails = () => {
    this.setState((prev) => ({ showDetails: !prev.showDetails }));
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { error, errorInfo, copied, showDetails } = this.state;

      return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-pak-gold selection:text-slate-950">
          {/* Top Brand Bar */}
          <header className="border-b border-white/10 bg-pak-blue/80 backdrop-blur-md px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-pak-gold/40 flex items-center justify-center p-1.5 shadow-inner">
                  <img src="/logo.svg" alt="PAK Engineering" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h1 className="font-serif font-black text-sm tracking-widest uppercase text-white">
                    PAK Engineering Ltd
                  </h1>
                  <p className="text-[10px] font-mono tracking-wider text-pak-gold uppercase">
                    Naval Dockyard, Victoria Island, Lagos
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Dockyard Operations Online</span>
              </div>
            </div>
          </header>

          {/* Main Error Recovery Container */}
          <main className="flex-1 flex items-center justify-center p-6 my-8">
            <div className="max-w-2xl w-full bg-slate-900/90 border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-10 backdrop-blur-xl relative overflow-hidden">
              {/* Subtle maritime decorative accent */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-pak-gold/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-pak-red/10 rounded-full blur-3xl pointer-events-none"></div>

              {/* Status Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 shadow-inner">
                  <AlertOctagon className="w-7 h-7" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-1">
                    Telemetry Alert • Code 500-UI
                  </span>
                  <h2 className="font-serif font-bold text-2xl text-white">
                    Navigational System Interruption
                  </h2>
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                An unexpected technical disturbance halted this interface thread. All shipyard records, vessel inspection logs, and inquiry databases remain fully secure.
              </p>

              {/* Primary Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <button
                  onClick={this.handleReload}
                  className="flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl bg-pak-gold hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-lg shadow-pak-gold/20"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Reload Navigation</span>
                </button>

                <button
                  onClick={this.handleReset}
                  className="flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200"
                >
                  <Home className="w-4 h-4 text-pak-gold" />
                  <span>Return to Main Bridge</span>
                </button>
              </div>

              {/* Secondary Direct Assistance Contacts */}
              <div className="p-4 rounded-xl bg-pak-blue/50 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs mb-6">
                <div className="flex items-center gap-2.5 text-gray-300 font-mono">
                  <Anchor className="w-4 h-4 text-pak-gold shrink-0" />
                  <span>Need immediate technical assistance?</span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://wa.me/2348033285918?text=Hello%20PAK%20Engineering%20Technical%20Team%2C%20I%20encountered%20a%20technical%20error%20on%20the%20website."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-mono font-bold transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Duty Engineer (WhatsApp)</span>
                  </a>
                </div>
              </div>

              {/* Technical Diagnostics Accordion */}
              <div className="border border-white/10 rounded-xl overflow-hidden bg-slate-950/60">
                <button
                  onClick={this.toggleDetails}
                  className="w-full flex items-center justify-between px-4 py-3 text-xs font-mono text-gray-400 hover:text-white transition-colors bg-white/5"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span>Technical Diagnostics</span>
                  </span>
                  {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showDetails && (
                  <div className="p-4 space-y-3 border-t border-white/10 text-[11px] font-mono">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Error Payload:</span>
                      <button
                        onClick={this.handleCopyDiagnostics}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white transition-colors text-[10px]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Diagnostic Report</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-3 rounded-lg bg-black/80 border border-white/5 text-amber-300/90 font-mono overflow-x-auto whitespace-pre-wrap max-h-48 scrollbar-thin">
                      <strong>{error?.name || 'Error'}:</strong> {error?.message || 'No message provided'}
                      {'\n\n'}
                      {error?.stack}
                      {errorInfo?.componentStack && `\nComponent Stack:${errorInfo.componentStack}`}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-white/10 py-4 px-6 text-center text-[11px] font-mono text-gray-500">
            PAK Engineering Ltd • Naval Architecture, Marine Construction & Ship Maintenance
          </footer>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
