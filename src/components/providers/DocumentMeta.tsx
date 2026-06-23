"use client";

import { useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

export function DocumentMeta() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t.meta.description);
    }
  }, [t]);

  return null;
}
