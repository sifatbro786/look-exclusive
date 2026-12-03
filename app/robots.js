import { siteConfig } from "@/lib/site-config";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/order/", "/account", "/wishlist", "/track-order", "/search", "/admin", "/api/"] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
