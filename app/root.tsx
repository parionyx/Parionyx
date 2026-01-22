import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useNavigation } from "react-router";
import { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";

import type { Route } from "./+types/root";
import { Toaster } from "./components/ui/toaster/toaster";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import NotFound from "./routes/not-found";

import "./styles/reset.css";
import "./styles/global.css";
import "./styles/tokens/keyframes.css";
import "./styles/tokens/animations.css";
import "./styles/tokens/colors.css";
import "./styles/tokens/decorations.css";
import "./styles/tokens/spacings.css";
import "./styles/tokens/typography.css";
import "./styles/theme.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "icon",
    href: "/favicon.png",
    type: "image/png",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export const meta: Route.MetaFunction = () => {
  return [
    { title: "Parionyx" },
    { name: "description", content: "Automate Tomorrow, Today" },
    { property: "og:site_name", content: "Parionyx" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ colorScheme: "light" }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://parionyx.com" />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Parionyx",
              "url": "https://parionyx.com",
              "logo": "https://parionyx.com/parionyx-logo.png",
              "description": "Automate Tomorrow, Today. We design real AI systems, software, and automation that run business operations.",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-7678680338",
                "contactType": "customer service",
                "areaServed": "Global"
              },
              "sameAs": [
                "https://www.linkedin.com/company/parionyx",
                "https://twitter.com/parionyx"
              ]
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
        <Toaster />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const navigation = useNavigation();
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    setInitialLoad(false);
  }, []);

  const isLoading = initialLoad || navigation.state !== "idle";

  return (
    <>
      <Loader visible={isLoading} />
      <Navbar />
      <Outlet />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound />;
  }

  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre style={{ overflowX: "auto", padding: "1rem", background: "#f4f4f5", borderRadius: "4px" }}>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
