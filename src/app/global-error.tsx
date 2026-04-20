"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ru">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Inter, system-ui, sans-serif",
          background: "#f7f9ff",
          color: "#191c20",
        }}
      >
        <div style={{ maxWidth: 420, textAlign: "center", padding: 24 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#ffdad6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
              fontSize: 32,
            }}
          >
            !
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            Критическая ошибка
          </h1>
          <p style={{ color: "#4f6070", marginBottom: 32, lineHeight: 1.6 }}>
            Произошла непредвиденная ошибка. Попробуйте обновить страницу.
          </p>
          <button
            onClick={reset}
            style={{
              background: "#bc0007",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "12px 32px",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Попробовать снова
          </button>
          {error.digest && (
            <p style={{ marginTop: 24, fontSize: 12, color: "#9aa" }}>
              Код: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
