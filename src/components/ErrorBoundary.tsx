import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="recovery">
          <div className="card max-w-lg w-full col gap-3">
            <span className="icon-square">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
            </span>
            <h2 className="text-xl font-khmer-heading font-bold">
              Something went wrong · មានបញ្ហាបច្ចេកទេសបន្តិចបន្តួច
            </h2>
            <p className="small muted break-words">
              {this.state.errorMessage}
            </p>
            <div>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn btn-accent"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Application</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
