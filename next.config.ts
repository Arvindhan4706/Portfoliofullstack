import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    const pages = [
      ["/", "/teseract-import/index.html"],
      ["/work", "/teseract-import/work/index.html"],
      ["/who-we-are", "/teseract-import/who-we-are/index.html"],
      ["/what-we-create", "/teseract-import/what-we-create/index.html"],
      ["/our-approach", "/teseract-import/our-approach/index.html"],
      ["/client-stories", "/teseract-import/client-stories/index.html"],
      ["/contact", "/teseract-import/contact/index.html"],
      ["/privacy", "/teseract-import/privacy/index.html"],
      ["/accessibility", "/teseract-import/accessibility/index.html"],
      ["/terms", "/teseract-import/terms/index.html"],
      ["/about", "/teseract-import/who-we-are/index.html"],
      ["/nexora", "/teseract-import/who-we-are/index.html"],
      ["/services", "/teseract-import/what-we-create/index.html"],
      ["/experience", "/teseract-import/our-approach/index.html"],
      ["/projects", "/teseract-import/work/index.html"],
    ];

    return {
      beforeFiles: pages.flatMap(([source, destination]) => [
        { source, destination },
        ...(source === "/" ? [] : [{ source: `${source}/`, destination }]),
      ]),
    };
  },
};

export default nextConfig;
