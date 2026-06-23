"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WECHAT_ID } from "@/lib/site";
import { useLanguage } from "@/i18n/LanguageProvider";

export function WeChatCopyButton({
  variant = "outline",
  size = "lg",
}: {
  variant?: "outline" | "default" | "accent";
  size?: "sm" | "default" | "lg";
}) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t.cta.copyWechat, WECHAT_ID);
    }
  };

  return (
    <Button variant={variant} size={size} onClick={handleCopy}>
      {copied ? t.cta.copiedWechat : t.cta.wechat}
      <span className="ml-1.5 text-xs opacity-60">({WECHAT_ID})</span>
    </Button>
  );
}
