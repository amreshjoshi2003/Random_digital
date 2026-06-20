
import { blogs } from "@/data/blog";
import { getAllProjectSlugs } from "@/data/portfolio";


export async function GET() {
  try {
    const baseUrl = "https://www.radomsdigital.com";

    
    const staticRoutes = [
      "",
      "/about",
      "/services",
      "/portfolio",
      "/blog",
      "/contact",
      "/privacy",
    ];

    // Service routes
    const serviceRoutes = [
      "/services/android-application-development",
      "/services/ios-application-development",
      "/services/mobile-application-development",
      "/services/hybrid-mobile-app-development",
      "/services/ar-vr-mobile-app",
      "/services/product-design-services",
      "/services/software-development",
      "/services/digital-transformation",
      "/services/react-native-app-development",
      "/services/ai-agent",
      "/services/research-innovation",
      "/services/services",
    ];

    
    const blogRoutes = Array.isArray(blogs) ? blogs.map((b) => `/blog/${b.slug}`) : [];

    // Portfolio project slugs (safe fallback if function fails)
    let projectRoutes = [];
    try {
      const slugs = getAllProjectSlugs();
      if (Array.isArray(slugs)) projectRoutes = slugs.map((s) => `/portfolio/${s}`);
    } catch (err) {
      projectRoutes = [];
    }

    const allRoutes = [
      ...staticRoutes,
      ...serviceRoutes,
      ...blogRoutes,
      ...projectRoutes,
    ];

    
    const urls = allRoutes
      .map(
        (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.80</priority>
  </url>`
      )
      .join("\n");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

    return new Response(sitemap, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  } catch (error) {

    console.error("Sitemap generation error:", error);
    return new Response("Sitemap generation error", { status: 500 });
  }
}
