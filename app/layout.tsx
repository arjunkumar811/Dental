import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";
import { clinic } from "@/lib/clinic";

const { seo } = clinic;
const verified = Boolean(
  seo.verified &&
  seo.siteUrl &&
  seo.streetAddress &&
  seo.addressLocality &&
  seo.addressRegion &&
  seo.postalCode,
);
const title =
  clinic.name +
  " | " +
  (verified ? clinic.tagline : "Dental Studio Website Demo");
export const metadata: Metadata = {
  title,
  description: clinic.description,
  ...(seo.siteUrl ? { metadataBase: new URL(seo.siteUrl) } : {}),
  robots: { index: verified, follow: verified },
  openGraph: {
    type: "website",
    title,
    siteName: clinic.name,
    description: clinic.description,
    ...(seo.siteUrl ? { url: seo.siteUrl, images: [clinic.hero.image] } : {}),
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  const theme = Object.fromEntries(
    Object.entries(clinic.colors).map(([name, value]) => ["--" + name, value]),
  ) as CSSProperties;
  return (
    <html lang="en-US" style={theme}>
      <body>
        {verified && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": ["Dentist", "LocalBusiness"],
                name: clinic.name,
                url: seo.siteUrl,
                telephone: clinic.contact.dial,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: seo.streetAddress,
                  addressLocality: seo.addressLocality,
                  addressRegion: seo.addressRegion,
                  postalCode: seo.postalCode,
                  addressCountry: seo.addressCountry,
                },
              }).replace(/</g, "\\u003c"),
            }}
          />
        )}
        {children}
      </body>
    </html>
  );
}
