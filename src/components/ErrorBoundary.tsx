import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--canvas)] px-6 text-center">
          <div className="max-w-md">
            <h1 className="font-display text-3xl font-medium text-[var(--ink)]">
              Beklenmeyen bir hata oluştu
            </h1>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Sayfayı yenileyerek tekrar deneyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] cursor-pointer"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
