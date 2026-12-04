import { CalendarClock, MessageCircleQuestion, Quote } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingState, PageShellSkeleton, Skeleton } from "@/components/loading-skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { DEMO_ACCOUNTS } from "@/lib/demo-accounts";
import { LocaleProvider } from "@/lib/i18n/client";
import { getLocale, getT } from "@/lib/i18n/server";
import { createTranslator } from "@/lib/i18n/translate";
import { DemoAccountList } from "./demo-account-list";
import { SignInForm } from "./sign-in-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT("signIn"))("title") };
}

export default function SignInPage() {
  return (
    <div className="mx-auto grid w-full max-w-5xl items-stretch gap-8 px-4 py-10 md:grid-cols-[1.05fr_1fr] md:gap-10 md:py-16">
      <Suspense fallback={<PageShellSkeleton />}>
        <SignInContent />
      </Suspense>
    </div>
  );
}

/** Every word here follows the reader's language (C19), so it streams in after the static shell. */
async function SignInContent() {
  const locale = await getLocale();
  const t = createTranslator(locale, "signIn");
  const roles = createTranslator(locale, "common");
  const points = [
    { icon: CalendarClock, text: t("panelPoints.week") },
    { icon: Quote, text: t("panelPoints.sources") },
    { icon: MessageCircleQuestion, text: t("panelPoints.copilot") },
  ];
  return (
    <LocaleProvider locale={locale}>
      <BrandPanel eyebrow={t("panelEyebrow")} title={t("panelTitle")} points={points} />
      <div className="mx-auto flex w-full max-w-sm flex-col justify-center gap-6 md:mx-0 md:max-w-none md:py-6">
        <div className="flex animate-rise flex-col gap-2">
          <h1 className="text-title">{t("title")}</h1>
          <p className="text-muted-foreground">{t("intro")}</p>
        </div>
        <Card className="animate-rise shadow-card [--card-spacing:--spacing(6)] [animation-delay:60ms]">
          <CardContent>
            <Suspense fallback={<SignInFormSkeleton label={t("loadingForm")} />}>
              <SignInForm />
            </Suspense>
          </CardContent>
        </Card>
        <p className="text-sm text-muted-foreground">{t("noAccount")}</p>
        <details className="text-sm text-muted-foreground">
          <summary className="w-fit cursor-pointer hover:text-foreground">{t("demoAccounts")}</summary>
          <DemoAccountList
            accounts={DEMO_ACCOUNTS.map((a) => ({
              email: a.email,
              role: roles(`roles.${a.role}`),
              label: t("useAccount", { email: a.email }),
            }))}
          />
          <p className="mt-2 text-xs">{t("passwordNote")}</p>
        </details>
      </div>
    </LocaleProvider>
  );
}

type Point = { icon: typeof Quote; text: string };

/** The brand side of the page. Decorative, so it is left out on narrow screens. */
function BrandPanel({ eyebrow, title, points }: { eyebrow: string; title: string; points: Point[] }) {
  return (
    <aside className="brand-panel relative hidden animate-rise flex-col justify-between gap-10 overflow-hidden rounded-3xl p-10 pb-20 md:flex">
      <div className="relative flex flex-col gap-6">
        <svg viewBox="0 0 56 56" className="size-14" aria-hidden focusable="false">
          <rect width="56" height="56" rx="16" fill="currentColor" fillOpacity="0.14" />
          <rect x="0.5" y="0.5" width="55" height="55" rx="15.5" fill="none" stroke="currentColor" strokeOpacity="0.3" />
          <path
            d="M11 33c4.5 0 6-5.5 10.5-5.5S27.5 33 32 33s6-5.5 10.5-5.5 3.5 1.75 3.5 1.75"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M11 22.5c4.5 0 6-5.5 10.5-5.5S27.5 22.5 32 22.5 38 17 42.5 17s3.5 1.75 3.5 1.75"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium tracking-wide uppercase opacity-85">{eyebrow}</p>
          <p className="text-3xl leading-tight font-semibold tracking-tight text-balance">{title}</p>
        </div>
      </div>
      <ul className="relative flex flex-col gap-4">
        {points.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <Icon className="size-4.5" aria-hidden />
            </span>
            <span className="pt-1.5 leading-snug">{text}</span>
          </li>
        ))}
      </ul>
      <svg
        viewBox="0 0 600 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-10"
        aria-hidden
        focusable="false"
      >
        <path d="M0 60c50 0 75-30 125-30s75 30 125 30 75-30 125-30 75 30 125 30 75-30 100-30v90H0Z" fill="currentColor" />
        <path d="M0 90c50 0 75-30 125-30s75 30 125 30 75-30 125-30 75 30 125 30 75-30 100-30v60H0Z" fill="currentColor" />
      </svg>
    </aside>
  );
}

/** Until the form can read the page address (it keeps ?next=). */
function SignInFormSkeleton({ label }: { label: string }) {
  return (
    <LoadingState label={label}>
      <Skeleton className="h-16" />
      <Skeleton className="h-16" />
      <Skeleton className="h-10" />
    </LoadingState>
  );
}
