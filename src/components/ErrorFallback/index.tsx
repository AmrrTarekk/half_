import { memo } from "react";
import type { FallbackProps } from "react-error-boundary";

const ErrorFallback: React.FC<FallbackProps> = memo(
  ({ error, resetErrorBoundary }) => {
    return (
      <div className="flex flex-col items-center justify-center min-h-[200px] p-4">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          {"errorOccurred"}
        </h2>
        <p className="text-gray-600 mb-4">{error.message}</p>
        <button
          onClick={resetErrorBoundary}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          {"tryAgain"}
        </button>
      </div>
    );
  }
);

ErrorFallback.displayName = "ErrorFallback";

export default ErrorFallback;
