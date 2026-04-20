import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="max-w-md text-center">
        <p className="mb-4 font-headline text-8xl font-extrabold tracking-tighter text-primary">
          404
        </p>
        <h1 className="mb-3 font-headline text-2xl font-bold text-on-surface">
          Страница не найдена
        </h1>
        <p className="mb-8 text-secondary leading-relaxed">
          Возможно, страница была перемещена или удалена. Проверьте адрес или
          вернитесь на главную.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 font-bold text-on-primary shadow-lg shadow-primary/20 transition-all hover:bg-primary-container"
        >
          <span className="material-symbols-outlined text-xl">home</span>
          На главную
        </Link>
      </div>
    </div>
  );
}
