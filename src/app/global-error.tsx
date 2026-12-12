"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main style={{ fontFamily: "system-ui, sans-serif", margin: "12vh auto", maxWidth: 640, padding: 24 }}>
          <p style={{ color: "#a45136", fontSize: 12, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" }}>
            CreatorHub
          </p>
          <h1>We hit an unexpected error.</h1>
          <p>Your work is safe. Try loading this page again.</p>
          <button
            onClick={retry}
            style={{ background: "#253f38", border: 0, borderRadius: 6, color: "white", cursor: "pointer", padding: "12px 18px" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
