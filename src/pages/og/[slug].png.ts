import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { profile } from "@/data/site";

// Social preview images are rendered once at build time and served as static PNGs.

type Card = {
  eyebrow: string;
  title: string;
  summary: string;
  metrics: { value: string; label: string }[];
  badge?: string;
};

export const getStaticPaths = (async () => {
  const work = (await getCollection("work")).sort((a, b) => a.data.order - b.data.order);
  const home: Card = {
    eyebrow: "Portfolio",
    badge: "Available for work",
    title: profile.name,
    summary: profile.role,
    metrics: [
      { value: "~330ms", label: "voice STT latency" },
      { value: "100%", label: "complete applications" },
      { value: "90+", label: "Lighthouse" },
    ],
  };
  return [
    { params: { slug: "home" }, props: home },
    ...work.map((w) => ({
      params: { slug: w.id },
      props: {
        eyebrow: `Case study · ${w.data.client.split("·")[0].trim()}`,
        title: w.data.name,
        summary: w.data.summary,
        metrics: w.data.outcomes
          .filter((o): o is { value: string; label: string } => Boolean(o.value))
          .slice(0, 3),
      } satisfies Card,
    })),
  ];
}) satisfies GetStaticPaths;

const fontDir = join(process.cwd(), "node_modules", "@fontsource");
const fonts = Promise.all([
  readFile(join(fontDir, "geist/files/geist-latin-400-normal.woff")),
  readFile(join(fontDir, "geist/files/geist-latin-600-normal.woff")),
  readFile(join(fontDir, "geist-mono/files/geist-mono-latin-400-normal.woff")),
]);

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

const C = { bg: "#0a0a0b", fg: "#fafafa", muted: "#a1a1aa", subtle: "#8a8a93", line: "#1f1f23", accent: "#10b981" };

export const GET: APIRoute = async ({ props }) => {
  const { eyebrow, title, summary, metrics, badge } = props as Card;
  const [regular, semibold, mono] = await fonts;

  const tree = h(
    "div",
    {
      // Satori sizes boxes as content-box: subtract the padding from 1200×630.
      width: 1200 - 144,
      height: 630 - 128,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 72px",
      backgroundColor: C.bg,
      backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
      backgroundSize: "48px 48px",
      color: C.fg,
      fontFamily: "Geist",
    },
    [
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between" }, [
        h("div", { display: "flex", alignItems: "center", gap: 16 }, [
          h(
            "div",
            {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 10,
              border: `1px solid #2e2e33`,
              backgroundColor: "#111113",
              fontFamily: "Geist Mono",
              fontSize: 20,
            },
            profile.initials,
          ),
          h(
            "div",
            {
              fontFamily: "Geist Mono",
              fontSize: 20,
              color: C.subtle,
              textTransform: "uppercase",
              letterSpacing: 2,
              maxWidth: badge ? 680 : 960,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            },
            eyebrow,
          ),
        ]),
        badge && h("div", { display: "flex", alignItems: "center", gap: 10, fontSize: 20, color: C.muted }, [
          h("div", { width: 12, height: 12, borderRadius: 6, backgroundColor: C.accent }),
          badge,
        ]),
      ]),
      h("div", { display: "flex", flexDirection: "column", gap: 20 }, [
        h("div", { fontSize: title.length > 22 ? 72 : 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02 }, title),
        h("div", { fontSize: 26, color: C.muted, lineHeight: 1.4, maxWidth: 980 }, summary),
      ]),
      h(
        "div",
        { display: "flex", gap: 48, borderTop: `1px solid ${C.line}`, paddingTop: 28 },
        metrics.length
          ? metrics.map((m) =>
              h("div", { display: "flex", flexDirection: "column", gap: 4, flex: 1 }, [
                h("div", { fontFamily: "Geist Mono", fontSize: 36, color: C.accent }, m.value),
                h("div", { fontSize: 20, color: C.subtle, lineHeight: 1.3 }, m.label),
              ]),
            )
          : [h("div", { fontSize: 22, color: C.subtle }, `${profile.name} · ${profile.role}`)],
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Geist", data: regular, weight: 400, style: "normal" },
      { name: "Geist", data: semibold, weight: 600, style: "normal" },
      { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
    ],
  });

  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
