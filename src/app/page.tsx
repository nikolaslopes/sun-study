import { Suspense } from "react";

import { Studio } from "@/components/studio";
import { LocaleProvider } from "@/i18n/provider";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-dvh place-items-center font-serif text-3xl">SunStudy</main>
      }
    >
      <LocaleProvider>
        <Studio />
      </LocaleProvider>
    </Suspense>
  );
}
