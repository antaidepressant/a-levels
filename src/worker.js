import { marked } from "marked";
import markdown from "../public/index.md";
import template from "./template.html";

if (!template.includes("<!-- content -->")) {
  throw new Error("src/template.html has no <!-- content --> placeholder");
}

// Each <h2> starts an <article>; the articles go into one <main> after the intro.
const [intro, ...sections] = marked.parse(markdown).split(/(?=<h2[ >])/);

const content = `${intro}<main>\n${sections.map((section) => `<article>\n${section}</article>\n`).join("")}</main>`;

// A replacer function, so that "$" sequences in the content stay literal.
const html = template.replace("<!-- content -->", () => content);

const headers = {
  // Browsers and the Workers Cache keep the page for 5 minutes. A deploy creates
  // a new Worker version, and the cache key includes the version.
  "Cache-Control": "public, max-age=300",
  "Vary": "Accept",
};

export default {
  fetch(request) {
    if (new URL(request.url).pathname !== "/") {
      return new Response("Not Found", { status: 404 });
    }

    // Clients that accept text/markdown, such as Claude Code's WebFetch, get the source.
    if (request.headers.get("Accept")?.includes("text/markdown")) {
      return new Response(markdown, { headers: { ...headers, "Content-Type": "text/markdown; charset=utf-8" } });
    }

    return new Response(html, { headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } });
  },
};
