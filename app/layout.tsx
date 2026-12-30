import { headers } from "next/headers";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export const metadata: Metadata = {
  metadataBase: new URL("https://dpdframework.com"),
  title: "DPD Framework",
  description: "Explore the Dreamer–Planner–Doer Framework. Discover your cognitive personas and practice switching between them to meet the moment’s needs.",
};

// Chrome 135+ on Android resizes the layout viewport (and re-resolves svh)
// mid-scroll as its URL bar and edge-to-edge bottom "chin" retract, so
// svh-bound sections visibly change height while scrolling. Pin the viewport
// height into --stable-vh at first paint and only remeasure when the width
// changes (rotation/real resize), never on height-only browser-UI churn.
const stableVhScript = `(function(){var d=document.documentElement;var w=window.innerWidth;function set(){d.style.setProperty("--stable-vh",window.innerHeight+"px")}set();window.addEventListener("resize",function(){if(window.innerWidth===w)return;w=window.innerWidth;set()})})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const embedded = requestHeaders.get("x-dpd-app-embed") === "1";
  const androidEmbed = embedded && requestHeaders.get("x-dpd-android-embed") === "1";
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: stableVhScript }} />
      </head>
      <body className={`min-h-full flex flex-col${embedded ? " app-embed" : ""}${androidEmbed ? " app-embed-android" : ""}`}>
        {!embedded && <SiteHeader />}
        {children}
        {!embedded && <SiteFooter />}
        <Analytics />
      </body>
    </html>
  );
}
