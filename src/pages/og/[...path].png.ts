import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";

import {
  getPublishedAuthors,
  getPublishedPages,
  getPublishedPosts,
} from "../../lib/content";
import { renderOgImage } from "../../lib/og-image";
import type { OgVariant } from "../../lib/og-image";

function ogPath(path: string, title: string, variant: OgVariant) {
  return { params: { path }, props: { title, variant } };
}

export const getStaticPaths = (async () => {
  const [pages, posts, authors] = await Promise.all([
    getPublishedPages(),
    getPublishedPosts(),
    getPublishedAuthors(),
  ]);

  return [
    ...pages.map((page) =>
      page.id === "index"
        ? ogPath("index", page.data.title, "home")
        : ogPath(page.id, page.data.title, "page"),
    ),
    ogPath("blog", "Blog", "page"),
    ogPath("authors", "Authors", "page"),
    ...posts.map((post) => ogPath(`blog/${post.id}`, post.data.title, "page")),
    ...authors.map((author) =>
      ogPath(`authors/${author.id}`, author.data.name, "page"),
    ),
  ];
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) => {
  const { title, variant } = props;
  const bytes = await renderOgImage({ title, variant });

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
