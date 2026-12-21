import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Portfolio runtime error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-[#303030] bg-[#141414] p-8 text-center">
            <p className="font-display text-3xl font-bold uppercase tracking-wide text-white">
              Something went wrong
            </p>
            <p className="mt-3 text-sm text-[#B5B5B5] leading-relaxed">
              Please refresh the page to continue exploring Riya Meshram&apos;s portfolio.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 bg-[#E50914] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#c50812] transition-colors"
            >
              Reload Portfolio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
