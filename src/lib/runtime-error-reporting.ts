export function reportRuntimeError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Keep a neutral hook point for future monitoring integrations.
  console.error("[RuntimeError]", {
    source: "react_error_boundary",
    route: window.location.pathname,
    ...context,
    error,
  });
}
