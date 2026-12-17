import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import artApps from "../assets/a4.webp";
import artMinecraft from "../assets/a2.webp";
import artVps from "../assets/a3.webp";
import giftBox from "../assets/a5.webp";
import appCss from "../styles.css?url";
import { Footer, Header } from "../components/site";
import { reveal } from "../lib/motion";
import { organization, SITE_URL } from "../lib/seo";

const PAGES = ["/minecraft", "/vps", "/application-hosting", "/free-hosting"] as const;
const ARTWORK = [artMinecraft, artVps, artApps, giftBox];

const BOOT = `document.documentElement.classList.add("js");
document.addEventListener("contextmenu",function(e){e.preventDefault()});
["dragstart","selectstart","copy","cut"].forEach(function(type){document.addEventListener(type,function(e){e.preventDefault()},true)});
document.addEventListener("keydown",function(e){var k=e.key.toLowerCase(),m=e.ctrlKey||e.metaKey;if(k==="f12"||(m&&(k==="u"||k==="s"||k==="p"||k==="a"||k==="c"))||(m&&(e.shiftKey||e.altKey)&&(k==="i"||k==="j"||k==="c")))e.preventDefault()});`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "WispHosting" },
      {
        name: "description",
        content: "Minecraft, VPS and application hosting with datacenters in Mumbai and Virginia.",
      },
      { name: "theme-color", content: "#12141c" },
      { property: "og:site_name", content: "WispHosting" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow, max-image-preview:none, max-snippet:-1" },
      { property: "og:image", content: `${SITE_URL}/logo.png` },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "96x96" },
      { rel: "apple-touch-icon", href: "/logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&display=swap",
      },
    ],
    scripts: [organization()],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const router = useRouter();
  const page = useRouterState({ select: (s) => s.resolvedLocation?.pathname });

  useEffect(() => reveal(), [page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      for (const to of PAGES) router.preloadRoute({ to }).catch(() => {});
      for (const src of ARTWORK) new Image().src = src;
    }, 300);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
