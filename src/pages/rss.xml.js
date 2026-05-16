import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

// The RSS feed. Auto-built from every published post.
// Available at /rss.xml — people can subscribe in any feed reader.
export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const sorted = posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: 'Atharva Jain — Writing',
    description: 'Notes on systems, Linux, C, and whatever I am learning.',
    site: context.site,
    items: sorted.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/writing/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
