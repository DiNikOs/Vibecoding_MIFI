import type { ReactNode } from "react";

export type RequestStatus = "loading" | "ready" | "error";

interface RequestStateProps {
  status: RequestStatus;
  children?: ReactNode;
}

export function RequestState({ status, children }: RequestStateProps) {
  if (status === "loading") {
    return (
      <p
        role="status"
        className="py-8 text-center text-base font-medium text-slate-600"
      >
        Загрузка товаров…
      </p>
    );
  }

  if (status === "error") {
    return (
      <p
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-base font-medium text-red-700"
      >
        Не удалось загрузить товары
      </p>
    );
  }

  return <>{children}</>;
}
