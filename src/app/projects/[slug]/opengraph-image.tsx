import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function ProjectOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? "Project Case Study";
  const tagline = project?.tagline ?? siteConfig.headline;
  const category = project?.primaryCategoryLabel ?? "Engineering Case Study";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#0b0c10",
          color: "#f3f2ee",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#34d399",
            fontFamily: "monospace",
          }}
        >
          <span>{siteConfig.name}</span>
          <span>{category}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#9ca3af",
              lineHeight: 1.35,
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: 18,
            color: "#d9a05b",
            fontFamily: "monospace",
          }}
        >
          {(project?.technologies ?? []).slice(0, 5).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
