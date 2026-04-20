"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-error-container">
          <span className="material-symbols-outlined text-4xl text-error">
            error
          </span>
        </div>
        <h1 className="mb-3 font-headline text-3xl font-bold text-on-surface">
          Что-то пошло не так
        </h1>
        <p className="mb-8 text-secondary">
          Произошла непредвиденная ошибка. Попробуйте обновить страницу или
          вернуться на главную.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={reset}
            className="w-full sm:w-auto rounded-xl bg-primary px-8 py-3 font-bold text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary-container"
          >
            Попробовать снова
          </button>
          <a
            href="/"
            className="w-full sm:w-auto rounded-xl border border-outline-variant/30 px-8 py-3 font-bold text-on-surface transition-all hover:bg-surface-container-high text-center"
          >
            На главную
          </a>
        </div>
        {error.digest && (
          <p className="mt-6 text-xs text-secondary/60">
            Код ошибки: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
