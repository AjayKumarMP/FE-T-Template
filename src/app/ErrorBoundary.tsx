'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';

import { RefreshCcw } from 'lucide-react';

import { LogRocket } from '@/libs';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

const CHUNK_ERROR_KEY = 'ChunkLoadError';

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error Boundary Caught:', error, errorInfo);
    LogRocket.captureException(error, {
      extra: {
        errorInfo: JSON.stringify(errorInfo),
      },
    });
    // Handle ChunkLoadError auto-reload
    if (error.name === 'ChunkLoadError') {
      const hasReloaded = sessionStorage.getItem(CHUNK_ERROR_KEY);
      if (!hasReloaded) {
        sessionStorage.setItem(CHUNK_ERROR_KEY, 'true');
        window.location.reload();
      }
    }
  }

  render() {
    const { error, hasError } = this.state;
    if (hasError) {
      return (
        <div className="relative flex h-screen items-center justify-center p-4">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            {error?.name === 'ChunkLoadError' ? (
              <h3 className="text-lg font-medium">
                Exciting updates are here!
                <br />
                Tap the reload button to enjoy the latest improvements.
              </h3>
            ) : (
              <h3 className="text-3xl font-medium">
                500, something went wrong.
              </h3>
            )}
            <button
              onClick={() => window.location.reload()}
              className="flex items-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-white"
            >
              <RefreshCcw className="mr-2 size-4" /> Refresh the Page
            </button>
          </div>
          <img
            src="/images/errorBg.svg"
            alt="Error Illustration"
            className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        </div>
      );
    }
    return this.props.children;
  }
}
