import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { HOME, SITE } from "@consts";

type Context = {
  site: string
}

// Relative URLs and Astro's image placeholders do not work in feed readers.
const LOCAL_REFERENCE = /<[^>]+\s(?:__ASTRO_IMAGE_|(?:src|href)=(?!"https?:))/;
// Readers bring their own theme, and Shiki's colors only suit a light one.
const INLINE_STYLE = /(<[^>]+) style="[^"]*"/g;

export async function GET(context: Context) {
  const blog = (await getCollection("blog"))
  .filter(post => !post.data.draft);

  const projects = (await getCollection("projects"))
    .filter(project => !project.data.draft);

  const items = [...blog, ...projects]
    .sort((a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf());

  return rss({
    title: SITE.NAME,
    description: HOME.DESCRIPTION,
    site: context.site,
    items: items.map((item) => {
      const html = item.collection === "blog" ? item.rendered?.html : undefined;
      return {
        title: item.data.title,
        description: item.data.description,
        pubDate: item.data.date,
        link: `/${item.collection}/${item.id}/`,
        // Posts with local references keep only the description
        content: html && !LOCAL_REFERENCE.test(html) ? html.replace(INLINE_STYLE, "$1") : undefined,
      };
    }),
  });
}
