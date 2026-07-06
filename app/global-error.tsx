'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            padding: '1rem',
            fontFamily: 'system-ui, sans-serif',
            textAlign: 'center',
          }}
        >
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>مشکلی پیش آمد</h2>
          <p style={{ maxWidth: '28rem', opacity: 0.8 }}>
            بارگذاری برنامه با خطا مواجه شد.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: '0.625rem 1.5rem',
              borderRadius: '9999px',
              border: 'none',
              background: '#0066cc',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            تلاش مجدد
          </button>
        </div>
      </body>
    </html>
  );
}
