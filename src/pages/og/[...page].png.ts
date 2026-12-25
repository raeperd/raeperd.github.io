import { readFile } from "node:fs/promises";
import { getCollection } from "astro:content";
import type { APIRoute, InferGetStaticPropsType } from "astro";
import satori from "satori";
import sharp from "sharp";
import { BLOG, HOME, PROJECTS, SITE, WORK } from "@consts";

// Head.astro derives the card URL from the page path: /blog/x/ -> /og/blog/x.png
export async function getStaticPaths() {
  const entries = [
    ...(await getCollection("blog")),
    ...(await getCollection("projects")),
  ];

  return [
    { page: "index", title: HOME.TITLE, description: HOME.DESCRIPTION },
    { page: "blog", title: BLOG.TITLE, description: BLOG.DESCRIPTION },
    { page: "work", title: WORK.TITLE, description: WORK.DESCRIPTION },
    {
      page: "projects",
      title: PROJECTS.TITLE,
      description: PROJECTS.DESCRIPTION,
    },
    ...entries.map((entry) => ({
      page: `${entry.collection}/${entry.id}`,
      title: entry.data.title,
      description: entry.data.description,
    })),
  ].map(({ page, title, description }) => ({
    params: { page },
    props: { title, description },
  }));
}

const [inter, lora] = await Promise.all(
  [
    "inter/files/inter-latin-600-normal.woff",
    "lora/files/lora-latin-400-normal.woff",
  ].map((file) => readFile(`node_modules/@fontsource/${file}`)),
);

export const GET: APIRoute<
  InferGetStaticPropsType<typeof getStaticPaths>
> = async ({ params: { page }, props: { title, description } }) => {
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: 80,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f5f4", // stone-100, the site background
          color: "#000",
          fontFamily: "Inter",
        },
        children: [
          { type: "div", props: { style: { fontSize: 32 }, children: SITE.NAME } },
          {
            type: "div",
            props: {
              style: { display: "flex", flexDirection: "column", gap: 28 },
              children: [
                {
                  type: "div",
                  props: {
                    style: { fontSize: 68, lineHeight: 1.15, textWrap: "balance" },
                    children: title,
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Lora",
                      fontSize: 34,
                      lineHeight: 1.4,
                      color: "#57534e", // stone-600
                    },
                    children: description,
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter", weight: 600, data: inter },
        { name: "Lora", weight: 400, data: lora },
      ],
      // Called for text the fonts above cannot draw, which renders as empty boxes
      loadAdditionalAsset: async (_language, text) => {
        throw new Error(`Share card /og/${page}.png has no font for "${text}"`);
      },
    },
  );
  const png = await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
