import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import AnnouncementBar from "@/components/layout/announcement-bar";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

// Fonts are self hosted from app/fonts so builds never depend on reaching
// Google Fonts (the Hostinger VPS build in Phase 5 included).
const onest = localFont({
    src: "./fonts/onest-var.woff2",
    weight: "100 900",
    variable: "--font-onest",
    display: "swap",
});

// Bengali fallback, mainly so ৳ renders in a matching weight. Scoped by
// unicode-range so Latin-only pages never download it.
const hindSiliguri = localFont({
    src: [
        { path: "./fonts/hind-siliguri-bn-500.woff2", weight: "500" },
        { path: "./fonts/hind-siliguri-bn-600.woff2", weight: "600" },
    ],
    variable: "--font-bn",
    display: "swap",
    preload: false,
    declarations: [
        { prop: "unicode-range", value: "U+0964-0965, U+0980-09FE, U+200C-200D, U+25CC" },
    ],
});

export const metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: `${siteConfig.name} | Sunglasses, Power Glasses and Phones in Dhaka`,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    openGraph: {
        type: "website",
        siteName: siteConfig.name,
        locale: siteConfig.locale,
        images: [
            { url: "/images/editorial/model-chopard-violet-full.jpg", width: 1400, height: 1400 },
        ],
    },
};

export const viewport = {
    themeColor: "#faf8f3",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${onest.variable} ${hindSiliguri.variable}`}>
            <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-100 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
                >
                    Skip to content
                </a>
                <AnnouncementBar />
                <SiteHeader />
                <main id="main" className="flex-1">
                    {children}
                </main>
                <SiteFooter />
            </body>
        </html>
    );
}
