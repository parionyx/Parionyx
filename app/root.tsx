import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useNavigation, useLocation } from "react-router";
import { useState, useEffect } from "react";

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
    { property: "og:image", content: "https://parionyx.com/hero-parionyx.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://parionyx.com/hero-parionyx.png" },
  ];
};

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const canonicalUrl = `https://parionyx.com${location.pathname}`;

  return (
    <html lang="en" style={{ colorScheme: "light" }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={canonicalUrl} />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Parionyx Tech Solutions",
              "url": "https://parionyx.com",
              "logo": "https://parionyx.com/parionyx-logo.png",
              "description": "Your Technology Partner for Business Growth. We help businesses establish their digital presence, automate operations, and scale faster with AI, custom CRM, websites, and branding.",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-7678680338",
                "contactType": "customer service",
                "areaServed": "IN"
              },
              "sameAs": [
                "https://www.linkedin.com/company/parionyx-tech-solutions",
                "https://twitter.com/parionyx"
              ]
            }),
          }}
        />
        
        {/* Analytics Placeholders */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "XXXXXXX");
            `,
          }}
        />
      </head>
      <body>
        {children}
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
