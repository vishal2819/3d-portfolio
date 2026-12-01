/* eslint-disable react/prop-types */
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null,
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({ errorInfo });
    
    // Check if it's a WebGL/Three.js related error
    if (error.message.includes('WebGL') || error.message.includes('THREE') || error.message.includes('BufferGeometry')) {
      console.warn('WebGL/Three.js error detected, attempting graceful degradation');
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      const isWebGLError = this.state.error?.message?.includes('WebGL') || 
                          this.state.error?.message?.includes('THREE') ||
                          this.state.error?.message?.includes('BufferGeometry');

      return (
        <div className="flex items-center justify-center h-screen bg-primary">
          <div className="text-center max-w-md mx-auto p-6">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-white text-xl mb-4">
              {isWebGLError ? '3D Graphics Error' : 'Something went wrong'}
            </h2>
            <p className="text-gray-300 mb-6">
              {isWebGLError 
                ? 'Your browser may not support WebGL or there was an issue with the 3D graphics. The rest of the portfolio should work fine.'
                : 'An unexpected error occurred. Please try refreshing the page.'
              }
            </p>
            <div className="space-y-3">
              <button 
                onClick={this.handleRetry}
                className="bg-[#915eff] text-white px-6 py-2 rounded-lg hover:bg-[#7c4dff] transition-colors mr-3"
              >
                Try Again
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Refresh Page
              </button>
            </div>
            {import.meta.env.DEV && (
              <details className="mt-4 text-left">
                <summary className="text-gray-400 cursor-pointer">Error Details</summary>
                <pre className="text-xs text-gray-500 mt-2 overflow-auto">
                  {this.state.error?.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
