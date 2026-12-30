interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-enter fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 sm:max-w-sm p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface flex items-center gap-gutter-sm shadow-lg"
    >
      <span
        className="material-symbols-outlined text-title-lg text-dark-secondary dark:text-light-secondary shrink-0"
        aria-hidden="true"
      >
        check_circle
      </span>
      <span className="font-body text-body-md">{message}</span>
    </div>
  );
}
