import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { existsSync } from "node:fs";

// `astro dev` doesn't serve a public folder's index.html for "/folder/" (the deployed site does), so
// "/nihongo-drill/" was a 404 locally. Rewrite it to "/nihongo-drill/index.html" when that file exists.
const publicFolderIndex = {
  name: "public-folder-index",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [path, query] = (req.url || "").split("?");
      if (path.endsWith("/") && path !== "/" && existsSync(new URL("./public" + decodeURIComponent(path) + "index.html", import.meta.url))) {
        req.url = path + "index.html" + (query ? "?" + query : "");
      }
      next();
    });
  },
};

// https://astro.build/config
export default defineConfig({
  vite: { plugins: [publicFolderIndex] },
  integrations: [
    starlight({
      title: "awtwhite",
      social: {
        github: "https://github.com/awtwhite",
      },
      sidebar: [
        {
          label: "Drill apps",
          items: [
            // The full /index.html path works both in `astro dev` and on the deployed site.
            {
              label: "Kana Drill",
              link: "/kana-drill/index.html",
              attrs: { target: "_blank" },
            },
            {
              label: "Eigo Drill",
              link: "/eigo-drill/index.html",
              attrs: { target: "_blank" },
            },
            {
              label: "Kanji Drill",
              link: "/kanji-drill/index.html",
              attrs: { target: "_blank" },
            },
            {
              label: "Nihongo Drill",
              link: "/nihongo-drill/index.html",
              attrs: { target: "_blank" },
            },
          ],
        },
      ],
    }),
  ],
});
