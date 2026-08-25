import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPageShell({ eyebrow, title, revision, children }: { eyebrow: string; title: string; revision: string; children: ReactNode }) {
  return (
    <main className="katosik-legal min-h-screen overflow-x-hidden bg-[#f7f7f5] text-[#111]">
      <header className="border-b border-black/10 bg-[#090909] text-white">
        <div className="mx-auto min-w-0 max-w-[900px] px-6 py-8 md:px-10">
          <Link href="/" className="text-sm font-semibold">katosik <span className="text-accent">studio</span></Link>
          <p className="mt-12 text-xs font-semibold uppercase tracking-[.14em] text-accent">{eyebrow}</p>
          <h1 className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-5 text-sm text-[#aaa]">Редакция: {revision}</p>
        </div>
      </header>
      <div className="legal-content mx-auto min-w-0 max-w-[900px] px-6 py-12 md:px-10 md:py-16">{children}<div className="mt-16 border-t border-black/10 pt-8"><Link href="/" className="text-sm font-medium underline underline-offset-4">← Вернуться на главный сайт</Link></div></div>
    </main>
  );
}
