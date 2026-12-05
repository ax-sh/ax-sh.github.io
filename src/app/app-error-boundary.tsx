import type { PropsWithChildren } from 'react';
import { ErrorBoundary, getErrorMessage } from 'react-error-boundary';

export function AppErrorBoundary({ children }: PropsWithChildren) {
  return (
    <ErrorBoundary
      // fallback={<p>Could not Fetch info</p>}
      fallbackRender={({ error, resetErrorBoundary }) => (
        <article role="alert" className={'bg-white p-2 rounded-2xl'}>
          <p>Something went wrong: Could not Fetch info </p>
          <pre>{getErrorMessage(error)}</pre>
          <button onClick={resetErrorBoundary} className={'link'}>
            Try again
          </button>
        </article>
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
