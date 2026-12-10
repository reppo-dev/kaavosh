"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="fa" dir="rtl">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#faf8f4",
          color: "#1c1917",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "420px",
            width: "100%",
            textAlign: "center",
            border: "1px solid #e7e5e4",
            borderRadius: "16px",
            backgroundColor: "#ffffff",
            padding: "32px 24px",
          }}
        >
          <h1 style={{ margin: "0 0 8px", fontSize: "20px", fontWeight: 700 }}>
            خطای غیرمنتظره رخ داد
          </h1>
          <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#57534e", lineHeight: 1.7 }}>
            مشکلی در بارگذاری صفحه پیش آمد. لطفاً دوباره تلاش کنید.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#1d4ed8",
              color: "#ffffff",
              padding: "10px 20px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            تلاش مجدد
          </button>
        </div>
      </body>
    </html>
  );
}
