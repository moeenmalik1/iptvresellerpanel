import type { ReactNode } from "react";
import "../globals.css";
import { Inter, Outfit } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

// Optimize fonts to avoid render-blocking requests (mirrors src/app/[locale]/layout.tsx)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

// This route sits outside the `[locale]` segment on purpose: it is published
// at a bare, non-locale-prefixed URL (see next.config.ts homepage redirects
// and src/proxy.ts, which bypasses next-intl's locale redirect for this exact
// path). Because of that it needs its own <html>/<body> shell and its own
// NextIntlClientProvider, fixed to English, instead of inheriting them from
// `src/app/[locale]/layout.tsx`.
export default async function IptvReseller2026Layout({
  children,
}: {
  children: ReactNode;
}) {
  setRequestLocale("en");
  const messages = await getMessages();

  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#090d16" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="alternate icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} min-h-full flex flex-col antialiased`}
      >
        <NextIntlClientProvider locale="en" messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
