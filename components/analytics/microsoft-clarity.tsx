"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_KEY } from "@/lib/analytics";

const CLARITY_ID = "wwlivcvv1p";

export function MicrosoftClarity() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(CONSENT_KEY) === "accepted") {
        setConsented(true);
        return;
      }
    } catch {}

    const handler = () => setConsented(true);
    window.addEventListener("cookieConsentAccepted", handler);
    return () => window.removeEventListener("cookieConsentAccepted", handler);
  }, []);

  if (!consented) return null;

  return (
    <Script
      id="microsoft-clarity"
      src={`https://www.clarity.ms/tag/${CLARITY_ID}`}
      strategy="lazyOnload"
    />
  );
}
