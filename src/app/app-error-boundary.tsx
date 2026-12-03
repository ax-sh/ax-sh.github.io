import type { PropsWithChildren } from 'react';
import { ErrorBoundary, getErrorMessage } from 'react-error-boundary';

export function AppErrorBoundary({ children }: PropsWithChildren) {
  return (
    <ErrorBoundary
      // fallback={<p>Could not add comment</p>}
      fallbackRender={({ error, resetErrorBoundary }) => (
        <div role="alert">
          <p>Something went wrong:</p>
          <pre>{getErrorMessage(error)}</pre>
          <button onClick={resetErrorBoundary}>Try again</button>
        </div>
      )}
      // onError={(error, info) => {
      //   // Log the error to your error reporting service
      // }}
      // onReset={() => {
      //   // Reset any state that may have caused the error
      // }}
    >
      {children}
    </ErrorBoundary>
  );
}
