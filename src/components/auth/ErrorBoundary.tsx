"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || "Unexpected error",
    };
  }

  componentDidCatch(error: Error) {
    console.error("UI ErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-12 max-w-lg rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-[#9f1239]">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-medium text-[#1c1917]">
            No pudimos cargar esta sección
          </h2>
          <p className="mt-2 text-sm text-[#57534e]">
            Ocurrió un problema de permisos o conexión. Intenta recargar la vista.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: "" })}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1c1917] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9f1239] transition-colors cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            Reintentar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
