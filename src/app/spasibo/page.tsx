import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SpasiboPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-light px-6">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-3xl font-medium tracking-tight text-text-primary md:text-4xl">
          Спасибо!
        </h1>
        <p className="mt-5 text-base leading-relaxed text-text-muted md:text-lg">
          Я получила вашу заявку на бесплатный аудит.
        </p>
        <p className="mt-2 text-base leading-relaxed text-text-muted md:text-lg">
          Свяжусь с вами по указанному контакту.
        </p>
        <Button variant="default" size="lg" className="mt-10 rounded-[14px]" asChild>
          <Link href="/">Вернуться на главную</Link>
        </Button>
      </div>
    </main>
  );
}
