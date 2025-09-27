import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./assets/css/index.scss";
import App from "./App.tsx";
import { HelmetProvider } from "react-helmet-async";
import { store } from "@redux/store/index.ts";
import ErrorFallback from "@components/ErrorFallback/index.tsx";
import { ErrorBoundary } from "react-error-boundary";

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <Provider store={store}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <App />
      </ErrorBoundary>
    </Provider>
  </HelmetProvider>
);
