const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const root = process.cwd();
const source = process.env.TESERACT_SOURCE || "C:\\Users\\arvin\\Downloads\\teseract1-main\\teseract1-main";
const publicDir = path.join(root, "public");
const importedDir = path.join(publicDir, "teseract-import");
const portraitUrl = "/profile/arvindhan-founder.png";
const meetingImageSource = "C:\\Users\\arvin\\AppData\\Local\\Temp\\codex-clipboard-e5f97621-2693-41b2-846d-27ca9d238098.png";
const meetingImageUrl = "/assets/agency/agency-meeting-arvindhan.png";
if (path.resolve(path.dirname(importedDir)) !== path.resolve(publicDir)) {
  throw new Error("Refusing to prepare the static site outside the public folder.");
}

if (!fs.existsSync(path.join(source, "index.html"))) {
  throw new Error(`Teseract source folder was not found: ${source}`);
}
if (!fs.existsSync(meetingImageSource) && !fs.existsSync(path.join(publicDir, meetingImageUrl.replace(/^\//, "")))) {
  throw new Error(`The supplied agency image was not found: ${meetingImageSource}`);
}

fs.rmSync(importedDir, { recursive: true, force: true });
fs.cpSync(source, importedDir, {
  recursive: true,
  filter: (from) => {
    const relative = path.relative(source, from).split(path.sep).join("/");
    const rootAsset = ["styles.css", "app.js", "site.webmanifest", "favicon.ico"].includes(relative);
    return ![
      relative === "projects" || relative.startsWith("projects/"),
      relative === "assets" || relative.startsWith("assets/"),
      relative === "_src" || relative.startsWith("_src/"),
      relative === "404.html",
      rootAsset,
    ].some(Boolean);
  },
});

for (const entry of ["assets", "_src"]) {
  fs.cpSync(path.join(source, entry), path.join(publicDir, entry), { recursive: true, force: true });
}
if (fs.existsSync(meetingImageSource)) {
  fs.copyFileSync(meetingImageSource, path.join(publicDir, meetingImageUrl.replace(/^\//, "")));
}
for (const file of ["styles.css", "app.js", "site.webmanifest", "favicon.ico"]) {
  fs.copyFileSync(path.join(source, file), path.join(publicDir, file));
}

const projectsSource = fs.readFileSync(path.join(root, "src", "data", "projects.ts"), "utf8");
const compiledProjects = ts.transpile(projectsSource, { module: ts.ModuleKind.CommonJS });
const projectModule = { exports: {} };
new Function("exports", "require", "module", compiledProjects)(projectModule.exports, require, projectModule);
const projectImageDirectory = path.join(publicDir, "assets", "projects");
const availableProjectImages = fs.readdirSync(projectImageDirectory)
  .filter((file) => /\.(?:png|jpe?g|webp)$/i.test(file))
  .sort((a, b) => a.localeCompare(b));
const availableImagePaths = new Set(availableProjectImages.map((file) => `/assets/projects/${file}`));
const usedImagePaths = new Set();
const ownProjects = projectModule.exports.projects.flatMap((project) => {
  const image = project.image || (project.slug === "codemind" ? "/assets/projects/codemind-icon.png" : undefined);
  if (!image || !availableImagePaths.has(image) || usedImagePaths.has(image)) return [];
  usedImagePaths.add(image);
  return [{ ...project, image }];
});
for (const filename of availableProjectImages) {
  const image = `/assets/projects/${filename}`;
  if (usedImagePaths.has(image)) continue;
  const baseName = path.parse(filename).name;
  const title = baseName.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  const slug = baseName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  ownProjects.push({
    slug,
    title,
    tagline: title,
    categories: ["Portfolio Projects"],
    primaryCategoryLabel: "Portfolio Project",
    shortDescription: title,
    image,
    status: "Live",
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function replaceElementInner(html, className, inner) {
  const safeClass = className.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const opening = new RegExp(`<([a-z][a-z0-9:-]*)\\b(?=[^>]*\\bclass=[\"'][^\"']*\\b${safeClass}\\b[^\"']*[\"'])[^>]*>`, "i").exec(html);
  if (!opening) return html;
  const tag = opening[1].toLowerCase();
  const contentStart = opening.index + opening[0].length;
  const tokens = new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi");
  tokens.lastIndex = contentStart;
  let depth = 1;
  let token;
  while ((token = tokens.exec(html))) {
    if (token[0].startsWith("</")) depth -= 1;
    else if (!token[0].endsWith("/>")) depth += 1;
    if (depth === 0) {
      return html.slice(0, contentStart) + inner + html.slice(token.index);
    }
  }
  return html;
}

function replaceHeroTile(template, project) {
  const title = escapeHtml(project.title);
  const category = escapeHtml(project.primaryCategoryLabel || project.categories[0]);
  let item = template
    .replace(/href="[^"]*projects\/[^\"]+"/, `href="/projects/${project.slug}/"`)
    .replace(/aria-label="[^"]*"/, `aria-label="${title} · ${category}: view project"`);
  item = item.replace(/<img\b[^>]*>/i, (tag) => {
    const clean = tag
      .replace(/\s+srcset="[^"]*"/i, "")
      .replace(/\s+src="[^"]*"/i, "")
      .replace(/\s+alt="[^"]*"/i, "")
      .replace(/\s+width="[^"]*"/i, "")
      .replace(/\s+height="[^"]*"/i, "");
    return clean.replace(/>$/, ` src="${project.image}" width="1280" height="960" alt="${title}" loading="lazy" decoding="async">`);
  });
  item = replaceElementInner(item, "hero-tile__title", `<span class="roll" aria-hidden="true"><span>${title}</span><span>${title}</span></span>`);
  return replaceElementInner(item, "hero-tile__ind", `<span class="roll" aria-hidden="true"><span>${category}</span><span>${category}</span></span>`);
}

function replaceHomeGallery(html) {
  const listPattern = /<ul class="hero-col__list"[^>]*>[\s\S]*?<\/ul>/g;
  const lists = [...html.matchAll(listPattern)];
  if (!lists.length) return html;
  const firstItems = [...lists[0][0].matchAll(/<li\b[^>]*class="hero-col__item[^\"]*"[^>]*>[\s\S]*?<\/li>/g)].map((match) => match[0]);
  const fallbackItem = firstItems[0];
  for (let listIndex = lists.length - 1; listIndex >= 0; listIndex -= 1) {
    const match = lists[listIndex];
    const itemTemplates = [...match[0].matchAll(/<li\b[^>]*class="hero-col__item[^\"]*"[^>]*>[\s\S]*?<\/li>/g)].map((item) => item[0]);
    const columnIndex = listIndex;
    const selected = ownProjects.filter((_, index) => index % lists.length === columnIndex);
    const items = selected.map((project, index) => replaceHeroTile(itemTemplates[index] || fallbackItem, project)).join("");
    const start = match.index;
    html = html.slice(0, start) + match[0].replace(/>[\s\S]*?<\/ul>$/, `>${items}</ul>`) + html.slice(start + match[0].length);
  }
  return html;
}

function projectCategories() {
  const groups = new Map();
  for (const project of ownProjects) {
    const category = project.categories[0] || "Selected Projects";
    const id = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!groups.has(id)) groups.set(id, { id, label: category, projects: [] });
    groups.get(id).projects.push(project);
  }
  return [...groups.values()];
}

function matchingTagEnd(html, start, tag) {
  const tokenPattern = new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi");
  tokenPattern.lastIndex = start;
  let depth = 0;
  let token;
  while ((token = tokenPattern.exec(html))) {
    if (token[0].startsWith("</")) depth -= 1;
    else if (!token[0].endsWith("/>")) depth += 1;
    if (depth === 0) return tokenPattern.lastIndex;
  }
  return html.length;
}

function replaceWorkCard(template, project, number) {
  const title = escapeHtml(project.title);
  const category = escapeHtml(project.primaryCategoryLabel || project.categories[0]);
  const description = escapeHtml(project.tagline);
  const sourceTitle = /<h4\b[^>]*>([\s\S]*?)<\/h4>/i.exec(template)?.[1] || "";
  const sourceSlug = /href="\.\.\/projects\/([^/]+)\//i.exec(template)?.[1] || "aoki-labs";
  let card = template.replaceAll(sourceSlug, project.slug);
  if (sourceTitle) card = card.replaceAll(sourceTitle, title);
  card = card.replace(/href="\.\.\/projects\/[^\"]+"/g, `href="/projects/${project.slug}/"`);
  card = card.replace(/aria-label="View project: [^\"]*"/, `aria-label="View project: ${title}"`);
  card = card.replace(/aria-label="View Case Study: [^\"]*"/, `aria-label="View Case Study: ${title}"`);
  card = card.replace(/(<span class="wk-info__n"[^>]*>)[\s\S]*?(<\/span>)/i, `$1${String(number).padStart(2, "0")}$2`);
  card = card.replace(/<img\b(?=[^>]*class="scn-media")[^>]*>/i, `<img class="scn-media" src="${project.image}" sizes="(min-width:1440px) 680px, (min-width:800px) 50vw, 84vw" width="1280" height="960" alt="${title}: ${description}" loading="lazy" decoding="async">`);
  card = card.replace(/<div class="wk-info__meta">[\s\S]*?<\/div>/i, `<div class="wk-info__meta"><p class="wk-meta"><span class="wk-meta__k">Category:</span> <span class="wk-meta__item">${category}</span></p><p class="wk-meta"><span class="wk-meta__k">Project:</span> <span class="wk-meta__item">${description}</span></p></div>`);
  card = replaceElementInner(card, "wk-info__title", title);
  card = replaceElementInner(card, "scn-name", title);
  return card;
}

function makeWorkPage(html) {
  const originalArticles = [...html.matchAll(/<article class="wk-card\b[\s\S]*?<\/article>/g)].map((match) => match[0]);
  const fullTemplate = originalArticles.find((item) => item.includes("wk-card--full")) || originalArticles[0];
  const halfTemplate = originalArticles.find((item) => item.includes("wk-card--half")) || fullTemplate;
  const groups = projectCategories();
  const nav = `<nav class="wk-cats" aria-label="Project categories" data-wk-tabs><ul class="wk-cats__list" role="list">${groups.map((group) => `<li><a class="wk-cats__link" href="#${group.id}" id="wk-tab-${group.id}" data-cat="${group.id}"><span>${escapeHtml(group.label)}</span><span class="wk-cats__n">${group.projects.length}</span></a></li>`).join("")}</ul></nav>`;
  const sections = groups.map((group) => {
    const cards = group.projects.map((project, index) => {
      const isFirst = index === 0;
      const template = isFirst ? fullTemplate : halfTemplate;
      const card = replaceWorkCard(template, project, ownProjects.indexOf(project) + 1);
      return isFirst ? `<div class="wk-row wk-row--full">${card}</div>` : card;
    });
    const rows = cards.length ? cards[0] + cards.slice(1).reduce((result, card, index) => {
      if (index % 2 === 0) result += "<div class=\"wk-row wk-row--pair\">";
      result += card;
      if (index % 2 === 1 || index === cards.length - 2) result += "</div>";
      return result;
    }, "") : "";
    return `<section class="wk-cat" id="${group.id}" aria-labelledby="wk-cat-${group.id}"><div class="wk-cat__head" data-reveal="fade"><h3 class="wk-cat__title" id="wk-cat-${group.id}">${escapeHtml(group.label)}</h3><p class="wk-cat__blurb">Selected projects from my portfolio.</p><span class="wk-cat__n">${String(group.projects.length).padStart(2, "0")} projects</span></div><div class="wk-grid">${rows}</div></section>`;
  }).join("");
  html = html.replace(/<span class="wk-index__count">[^<]*<\/span>/, `<span class="wk-index__count">${ownProjects.length} projects in ${groups.length} categories</span>`);
  html = html.replace(/<nav class="wk-cats"[\s\S]*?<\/nav>/, nav);
  html = replaceElementInner(
    html,
    "wk-marquee__list",
    ownProjects.map((project) => `<li>${escapeHtml(project.title)}</li>`).join("") +
      ownProjects.map((project) => `<li>${escapeHtml(project.title)}</li>`).join(""),
  );
  const starts = [...html.matchAll(/<section class="wk-cat"/g)];
  if (starts.length) {
    const start = starts[0].index;
    const end = matchingTagEnd(html, starts[starts.length - 1].index, "section");
    html = html.slice(0, start) + sections + html.slice(end);
  }
  return html;
}

function updateStructuredProjectLists(html) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi, (script, json) => {
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      return script;
    }
    const itemList = {
      "@type": "ItemList",
      name: "Selected Work",
      numberOfItems: ownProjects.length,
      itemListElement: ownProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          genre: project.primaryCategoryLabel || project.categories[0],
          description: project.shortDescription,
          url: `https://teseract.in/projects/${project.slug}/`,
          image: `https://teseract.in${project.image}`,
        },
      })),
    };
    const visit = (value) => {
      if (!value || typeof value !== "object") return;
      if (value["@type"] === "ItemList") Object.assign(value, itemList);
      for (const child of Object.values(value)) visit(child);
    };
    visit(data);
    return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
  });
}

function updateStats(html) {
  return html.replace(/<dl class="bel__stats">[\s\S]*?<\/dl>/, `<dl class="bel__stats"><div class="bel__stat" data-reveal style="--d:0ms;--y:24px"><dt>Verified Builds</dt><dd><span class="bel__num" data-count="20" data-suffix="+">20+</span></dd></div><div class="bel__stat" data-reveal style="--d:110ms;--y:24px"><dt>Live Deployments</dt><dd><span class="bel__num" data-count="14">14</span></dd></div><div class="bel__stat" data-reveal style="--d:220ms;--y:24px"><dt>Engineering Domains</dt><dd><span class="bel__num" data-count="8">8</span></dd></div><div class="bel__stat" data-reveal style="--d:330ms;--y:24px"><dt>Clients &amp; Projects</dt><dd><span class="bel__num">Global</span></dd></div></dl>`);
}

function updatePortraitAndFounder(html) {
  html = html.replace(/<source\b[^>]*founder-portrait[^>]*>/gi, "");
  html = html.replace(/<img\b[^>]*founder-portrait[^>]*>/gi, `<img src="${portraitUrl}" alt="Arvindhan, founder of Teseract Creative Studios" width="650" height="820" loading="lazy" decoding="async">`);
  html = html.replace(/\bGireesh\b/g, "Arvindhan");
  const letters = [..."Arvindhan"].map((letter, index) => `<span class="fdr-l" style="--i:${index}">${letter}</span>`).join("");
  return replaceElementInner(html, "fdr-name__l1", letters);
}

function updateFounderJourney(html) {
  const lines = [
    "Curiosity sparks ideas.",
    "Engineering turns ideas into intelligent systems.",
    "Intelligent systems become products that solve real problems.",
  ];
  let index = 0;
  return html.replace(/(<span class="fdr-dep__t">)[\s\S]*?(<\/span>)/g, (match, open, close) => {
    if (index >= lines.length) return match;
    return `${open}${escapeHtml(lines[index++])}${close}`;
  });
}

const htmlFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(filename);
    else if (entry.isFile() && filename.endsWith(".html")) htmlFiles.push(filename);
  }
}
walk(importedDir);
for (const filename of htmlFiles) {
  let html = fs.readFileSync(filename, "utf8");
  html = updatePortraitAndFounder(html);
  if (filename === path.join(importedDir, "who-we-are", "index.html")) html = updateFounderJourney(html);
  html = updateStructuredProjectLists(html);
  html = html.replace(/TESERACT(?=[\s\u00a0]+Creative[\s\u00a0]+Studios)/g, "Teseract");
  html = html.replace(/(<span class="fdr-bar__b">)TESERACT(<\/span>)/g, "$1Teseract Creative Studios$2");
  html = html.replace(/©\s*2026\s+TESERACT[\s\u00a0]+Creative[\s\u00a0]+Studios\. All rights reserved\./i, "© 2026 Teseract Creative Studios. All rights reserved.");
  if (filename === path.join(importedDir, "index.html")) {
    html = updateStats(html);
    html = replaceHomeGallery(html);
    html = html.replace(/(<img class="agc-scene__img"[^>]*?)src="[^"]+"/i, `$1src="${meetingImageUrl}"`);
    html = html.replace(/(<img class="agc-scene__img"[^>]*?)\s+srcset="[^"]+"/i, "$1");
  }
  if (filename === path.join(importedDir, "work", "index.html")) html = makeWorkPage(html);
  fs.writeFileSync(filename, html, "utf8");
}

const stylesheet = path.join(publicDir, "styles.css");
fs.appendFileSync(stylesheet, "\n/* Fit the founder name and center the requested footer copy. */\n.fdr-name{container-type:inline-size;min-width:0}.fdr-name .fdr-name__l1,.fdr-name--plate .fdr-name__l1,.fdr-name--frame .fdr-name__l1{font-size:20cqi;line-height:1}.fdr-bar{white-space:normal;line-height:1.25;flex-wrap:wrap}.fdr-bar__a{flex:none}.fdr-bar__b{min-width:0;white-space:normal}.ft-bar__meta{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center}.ft-bar__legal{justify-content:center}.ft-bar__motto{justify-self:center}\n");

require(path.join(root, "scripts", "personalize-what-we-create.cjs"));
console.log(`Prepared Teseract frontend with ${ownProjects.length} image-backed portfolio projects.`);
