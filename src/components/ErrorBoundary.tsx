import { Component, ErrorInfo, ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    let readable = 'An unexpected error occurred. Please reload the page.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed?.error) readable = String(parsed.error);
    } catch {
      readable = error.message || readable;
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-obsidian px-6 text-ivory">
          <div className="max-w-md rounded-2xl border border-hairline bg-charcoal p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-gold">Something went wrong</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-gold px-5 py-2 text-sm font-semibold text-[#070709] hover:bg-gold-hover"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
