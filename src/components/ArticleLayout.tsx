import Link from "next/link";

type Breadcrumb = { label: string; href?: string };

export function ArticleLayout({
  title,
  subtitle,
  icon,
  breadcrumbs,
  homeLabel = "Главная",
  children,
}: {
  title: string;
  subtitle?: string;
  icon: string;
  breadcrumbs: Breadcrumb[];
  homeLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface font-body text-on-surface">
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[13px] text-secondary mb-8 flex-wrap">
          <Link href="/" className="hover:text-primary transition-colors">
            {homeLabel}
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="text-slate-300">/</span>
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-primary transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-on-surface font-medium">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-2xl">
                {icon}
              </span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold font-headline tracking-tight text-on-surface leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-secondary mt-1 text-[15px]">{subtitle}</p>
              )}
            </div>
          </div>
          <div className="h-1 w-20 rounded-full bg-primary" />
        </div>

        {/* Content */}
        <div className="prose prose-slate prose-lg max-w-none prose-headings:font-headline prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
          {children}
        </div>
      </div>
    </div>
  );
}
