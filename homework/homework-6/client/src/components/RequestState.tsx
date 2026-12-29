import type { ReactNode } from 'react';
import type { RequestStatus } from '../types';

interface RequestStateProps {
  status: RequestStatus;
  loadingText?: string;
  errorText?: string;
  children?: ReactNode;
}

export function RequestState({
  status,
  loadingText = 'Загрузка…',
  errorText = 'Не удалось загрузить данные',
  children,
}: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p
        role="status"
        className="py-8 text-center text-base font-medium text-slate-600"
      >
        {loadingText}
      </p>
    );
  }

  if (status === 'error') {
    return (
      <p
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-base font-medium text-red-700"
      >
        {errorText}
      </p>
    );
  }

  return <>{children}</>;
}
