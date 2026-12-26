import { defineDocs } from "fumadocs-mdx/macro";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    async: false,
    lastModified: true,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});
