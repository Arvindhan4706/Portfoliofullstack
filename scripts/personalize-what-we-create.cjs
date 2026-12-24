const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const pagePath = path.join(root, "public", "teseract-import", "what-we-create", "index.html");
let html = fs.readFileSync(pagePath, "utf8");

function loadImageFitStyles(pageFile) {
  let page = fs.readFileSync(pageFile, "utf8");
  if (!page.includes("assets/projects/")) return;
  if (!page.includes("/project-image-fit.css")) {
    page = page.replace("</head>", '<link rel="stylesheet" href="/project-image-fit.css">\n</head>');
    fs.writeFileSync(pageFile, page, "utf8");
  }
}

function replaceElementInner(source, className, content) {
  const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const opening = new RegExp(`<([a-z][a-z0-9:-]*)\\b(?=[^>]*\\bclass=[\"'][^\"']*\\b${escapedClass}\\b[^\"']*[\"'])[^>]*>`, "i").exec(source);
  if (!opening) return source;
  const tag = opening[1].toLowerCase();
  const bodyStart = opening.index + opening[0].length;
  const tokens = new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi");
  tokens.lastIndex = bodyStart;
  let depth = 1;
  let token;
  while ((token = tokens.exec(source))) {
    if (token[0].startsWith("</")) depth -= 1;
    else if (!token[0].endsWith("/>")) depth += 1;
    if (depth === 0) return source.slice(0, bodyStart) + content + source.slice(token.index);
  }
  return source;
}

function replaceAllElementInners(source, className, contents) {
  let index = 0;
  const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(<([a-z][a-z0-9:-]*)\\b(?=[^>]*\\bclass=[\"'][^\"']*\\b${escapedClass}\\b[^\"']*[\"'])[^>]*>)[\\s\\S]*?(<\\/\\2>)`, "gi");
  return source.replace(pattern, (match, opening, tag, closing) => {
    if (index >= contents.length) return match;
    return `${opening}${contents[index++]}${closing}`;
  });
}

function addLicensedVideoProjects(pageFile) {
  let page = fs.readFileSync(pageFile, "utf8");
  if (!page.includes("wk-grid") || !page.includes("wk-card")) return;
  const mediaDir = path.join(root, "public", "assets", "media");
  const llmsPath = path.join(root, "public", "teseract-import", "llms.txt");
  const catalogue = fs.readFileSync(llmsPath, "utf8");
  const descriptions = new Map();
  for (const line of catalogue.split(/\r?\n/)) {
    const match = /^- \[([^\]]+)\]\(https?:\/\/[^/]+\/projects\/([^/]+)\/: ([^;]+); \d{4}\. (.*)$/.exec(line);
    if (!match) continue;
    descriptions.set(match[2], {
      title: match[1],
      description: match[4].replace(/ Tagline: “[^”]*”\.?/, "").replace(/ Live site: .*/, "").trim(),
    });
  }

  const projects = fs.readdirSync(mediaDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const slug = entry.name;
      const videoFile = ["laptop-1280.mp4", "laptop-640.mp4", "tile-1280.mp4", "tile-640.mp4"]
        .find((name) => fs.existsSync(path.join(mediaDir, slug, name)));
      const imageFile = ["laptop-1280.webp", "tile-1280.webp", "gallery-01-1280.webp", "gallery-01-960.webp"]
        .find((name) => fs.existsSync(path.join(mediaDir, slug, name)))
        || fs.readdirSync(path.join(mediaDir, slug)).find((name) => /\.(?:png|jpe?g|webp)$/i.test(name));
      if (!videoFile && !imageFile) return null;
      const fallbackTitle = slug.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
      const project = descriptions.get(slug) || {};
      return {
        slug,
        title: project.title || fallbackTitle,
        description: project.description || `${fallbackTitle} licensed project preview.`,
        video: videoFile ? `/assets/media/${slug}/${videoFile}` : undefined,
        image: imageFile ? `/assets/media/${slug}/${imageFile}` : undefined,
      };
    }).filter(Boolean);
  const brandVideo = path.join(root, "public", "assets", "brandkits", "ikc-logo-intro-720.mp4");
  if (fs.existsSync(brandVideo)) {
    const project = descriptions.get("india-kids-casting") || {};
    projects.push({
      slug: "india-kids-casting",
      title: project.title || "India Kids Casting",
      description: project.description || "Licensed brand identity and animated logo project.",
      video: "/assets/brandkits/ikc-logo-intro-720.mp4",
    });
  }
  if (!projects.length) return;

  const licensedSection = /<section class="wk-cat" id="licensed-project-media"[\s\S]*?<\/section>/;
  const templateMatch = /<article class="wk-card wk-card--half"[\s\S]*?<\/article>/.exec(page)
    || /<article class="wk-card[\s\S]*?<\/article>/.exec(page);
  if (!templateMatch) return;
  const template = templateMatch[0];
  const cards = projects.map((project, index) => {
    const title = project.title.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const description = project.description.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const projectMedia = project.video || project.image;
    const mediaElement = project.video
      ? `<video class="scn-media licensed-project-video" muted playsinline loop preload="none" aria-label="${title} project preview"><source src="${project.video}" type="video/mp4"></video>`
      : `<img class="scn-media licensed-project-image" src="${project.image}" alt="${title} project preview" loading="lazy" decoding="async">`;
    let card = template
      .replace(/href="[^"]*\/projects\/[^\"]+"/g, `href="${projectMedia}"`)
      .replace(/aria-label="View project: [^\"]+"/g, `aria-label="View project: ${title}"`)
      .replace(/(<span class="wk-info__n"[^>]*>)[\s\S]*?(<\/span>)/i, `$1${String(index + 1).padStart(2, "0")}$2`)
      .replace(/<img\b(?=[^>]*class="scn-media")[^>]*>/i, mediaElement)
      .replace(/<div class="wk-info__meta">[\s\S]*?<\/div>/i, `<div class="wk-info__meta"><p class="wk-meta"><span class="wk-meta__k">Category:</span> <span class="wk-meta__item">Licensed Project</span></p><p class="wk-meta"><span class="wk-meta__k">Project:</span> <span class="wk-meta__item">${description}</span></p></div>`);
    card = card.replace(/(<h4\b[^>]*class="wk-info__title"[^>]*>)[\s\S]*?(<\/h4>)/i, `$1${title}$2`);
    card = card.replace(/(<span class="scn-name">)[\s\S]*?(<\/span>)/i, `$1${title}$2`);
    card = card.replace(/aria-labelledby="wk-t-[^"]+"/i, `aria-label="${title}"`);
    return card;
  });
  const rows = [];
  for (let index = 0; index < cards.length; index += 2) {
    rows.push(`<div class="wk-row wk-row--pair">${cards.slice(index, index + 2).join("")}</div>`);
  }
  const section = `<section class="wk-cat" id="licensed-project-media" aria-labelledby="wk-cat-licensed-project-media"><div class="wk-cat__head" data-reveal="fade"><h3 class="wk-cat__title" id="wk-cat-licensed-project-media">Licensed Project Media</h3><p class="wk-cat__blurb">A licensed collection of original project experiences.</p><span class="wk-cat__n">${projects.length} projects</span></div><div class="wk-grid">${rows.join("")}</div></section>`;
  page = page.replace(licensedSection, section);
  if (!page.includes('id="wk-tab-licensed-project-media"')) {
    page = page.replace(/(<ul class="wk-cats__list"[^>]*>[\s\S]*?)(<\/ul>)/, `$1<li><a class="wk-cats__link" href="#licensed-project-media" id="wk-tab-licensed-project-media" data-cat="licensed-project-media"><span>Licensed Project Media</span><span class="wk-cats__n">${projects.length}</span></a></li>$2`);
  }
  page = page.replace(/<span class="wk-index__count">[^<]*<\/span>/, `<span class="wk-index__count">${projects.length} licensed project previews</span>`);
  if (page.includes('id="licensed-project-media"')) {
    page = page.replace(licensedSection, section);
  } else {
    const mainEnd = page.lastIndexOf("</main>");
    page = mainEnd >= 0 ? page.slice(0, mainEnd) + section + page.slice(mainEnd) : page + section;
  }
  page = page.replace(/<article class="wk-card\b[\s\S]*?<\/article>/gi, (card) => {
    if (!card.includes("wk-t-mecelfab")) return card;
    return card.replace(/<video class="scn-media licensed-project-video"[\s\S]*?<\/video>|<img\b(?=[^>]*class="scn-media")[^>]*>/i, '<video class="scn-media licensed-project-video" muted playsinline loop preload="none" aria-label="MECELFAB laptop project preview"><source src="/assets/media/vyrn/laptop-1920.mp4" type="video/mp4"></video>');
  });
  if (!page.includes("data-licensed-video-observer")) {
    page = page.replace("</body>", `<script data-licensed-video-observer>(function(){const videos=document.querySelectorAll('.licensed-project-video');if(!('IntersectionObserver' in window)){videos.forEach(v=>v.play().catch(()=>{}));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const video=entry.target;if(entry.isIntersecting)video.play().catch(()=>{});else video.pause()}),{rootMargin:'160px'});videos.forEach(video=>observer.observe(video))})();</script>\n</body>`);
  }
  fs.writeFileSync(pageFile, page, "utf8");
}

const serviceProjects = new Map([
  ["website-design", ["/assets/projects/codemind-icon.png", "CodeMind"]],
  ["website-development", ["/assets/projects/sterling-industrial.png", "MECELFAB Industrial Solutions"]],
  ["e-commerce", ["/assets/projects/yazh.png", "Yazh Creations"]],
  ["interactive-3d", ["/assets/projects/resqverse.png", "ResQVerse AI"]],
  ["brand-kits-identity", ["/assets/projects/youthfest.png", "YouthFest 2026"]],
  ["apps-saas", ["/assets/projects/ledgeros.png", "LedgerOS"]],
  ["ai-automation", ["/assets/projects/cybershield.png", "CyberShield AI"]],
  ["digital-strategy", ["/assets/projects/atmosyn.png", "Atmosyn"]],
]);

html = html.replace(/<article class="svc-frame\b[\s\S]*?<\/article>/gi, (article) => {
  const id = /\bid="([^"]+)"/i.exec(article)?.[1];
  const [image, title] = serviceProjects.get(id) || [];
  if (!image) return article;
  article = article.replace(/<img\b[^>]*>/gi, (tag) => tag
    .replace(/\bsrc="[^"]+"/i, `src="${image}"`)
    .replace(/\bsrcset="[^"]*"/i, "")
    .replace(/\balt="[^"]*"/i, `alt="${title} project preview"`));
  const slug = title === "MECELFAB Industrial Solutions" ? "mecelfab"
    : title === "YouthFest 2026" ? "youthfest-2026"
      : title === "ResQVerse AI" ? "resqverse-ai"
        : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  article = article.replace(/href="\.\.\/projects\/[^\"]+"/g, `href="/projects/${slug}/"`);
  article = article.replace(/aria-label="View project: [^\"]+"/g, `aria-label="View project: ${title}"`);
  article = article.replace(/aria-label="[^"]+ · [^"]+"/g, `aria-label="${title}"`);
  article = article.replace(/(<span class="roll" aria-hidden="true"><span>)[^<]*(<\/span><span>)[^<]*(<\/span><\/span>)/g, `$1${title}$2${title}$3`);
  article = article.replace(/<video\b[\s\S]*?<\/video>/gi, "");
  return article;
});

let kitIndex = 0;
html = html.replace(/<article class="bk-kit\b[\s\S]*?<\/article>/gi, (article) => {
  const project = kitIndex++ === 0 ? ["/assets/projects/youthfest.png", "YouthFest 2026"] : ["/assets/projects/nritya-laya.png", "Nritya Laya Academy"];
  article = article.replace(/<video\b[\s\S]*?<\/video>/gi, "");
  article = article.replace(/<img\b[^>]*>/gi, (tag) => tag
    .replace(/\bsrc="[^"]+"/i, `src="${project[0]}"`)
    .replace(/\bsrcset="[^"]*"/i, "")
    .replace(/\balt="[^"]*"/i, `alt="${project[1]} project preview"`));
  article = article.replace(/href="\.\.\/assets\/supplied\/[^\"]+"/g, `href="${project[0]}"`);
  article = article.replace(/aria-label="[^"]+"(?= data-zoom)/g, `aria-label="${project[1]} project preview"`);
  article = article.replace(/<p class="bk-kit__kind">[\s\S]*?<\/p>/, `<p class="bk-kit__kind">${kitIndex === 1 ? "Event platform &amp; campus experience" : "Academy website &amp; operations portal"}</p>`);
  article = article.replace(/<p class="bk-kit__about">[\s\S]*?<\/p>/, `<p class="bk-kit__about">${kitIndex === 1 ? "A high-traffic festival platform built for Yuvenza at Chennai Institute of Technology." : "A Bharatanatyam academy website with a five-role portal for day-to-day operations."}</p>`);
  article = article.replace(/<p class="bk-kit__idea">[\s\S]*?<\/p>/, `<p class="bk-kit__idea">${kitIndex === 1 ? "Event information, registration and QR passes come together in one clear digital experience." : "Public programme discovery and academy workflows are brought together in one responsive platform."}</p>`);
  article = article.replace(/<ul class="bk-kit__facts"[\s\S]*?<\/ul>/, `<ul class="bk-kit__facts" role="list">${kitIndex === 1 ? "<li>Event information and registration</li><li>QR pass generation and verification</li><li>High-traffic ready platform</li>" : "<li>Public performing arts showcase</li><li>Five role-based portal experiences</li><li>Timetables and attendance workflows</li>"}</ul>`);
  article = article.replace(/<ul class="bk-pal"[\s\S]*?<\/ul>/, "");
  article = article.replace(/href="\.\.\/projects\/[^\"]+"/g, `href="/projects/${kitIndex === 1 ? "youthfest-2026" : "nritya-laya"}/"`);
  return article;
});

for (const [from, to] of [
  ["MODU", "CodeMind"],
  ["ed10", "MECELFAB"],
  ["OBSCURA", "ResQVerse AI"],
  ["India Kids Casting", "YouthFest 2026"],
  ["Hidden Stories", "Nritya Laya Academy"],
  ["Veda Aura", "Yazh Creations"],
  ["veda-aura", "yazh-creations"],
  ["hidden-stories", "nritya-laya"],
]) html = html.replaceAll(from, to);

const copy = [
  ["From raw numbers to a clear brief", "Compiler-grade codebase intelligence"],
  ["your resume, as one live link", "industrial systems, connected and clear"],
  ["eSIM for modern travelers", "Real-time disaster response"],
  ["A career is bigger than a resume", "Engineering for real-world operations"],
];
for (const [from, to] of copy) html = html.replaceAll(from, to);

const correctedServices = new Map([
  ["website-design", { image: "/assets/projects/codemind-icon.png", title: "CodeMind", slug: "codemind" }],
  ["website-development", { image: "/assets/projects/sterling-industrial.png", title: "MECELFAB Industrial Solutions", slug: "mecelfab" }],
  ["e-commerce", { image: "/assets/projects/yazh.png", title: "Yazh Creations", slug: "yazh-creations" }],
  ["interactive-3d", { image: "/assets/projects/snap-booth.png", title: "SnapBooth", slug: "snap-booth" }],
  ["brand-kits-identity", { image: "/assets/projects/sterling-industrial.png", title: "MECELFAB Industrial Solutions", slug: "mecelfab", sectionTitle: "Platform Engineering" }],
  ["platform-engineering", { image: "/assets/projects/sterling-industrial.png", title: "MECELFAB Industrial Solutions", slug: "mecelfab", sectionTitle: "Platform Engineering" }],
  ["apps-saas", { image: "/assets/projects/codemind-icon.png", title: "CodeMind", slug: "codemind" }],
  ["ai-automation", { image: "/assets/projects/cybershield.png", title: "CyberShield AI", slug: "cybershield-ai" }],
  ["digital-strategy", { image: "/assets/projects/atmosyn.png", title: "Atmosyn", slug: "atmosyn" }],
]);

html = html.replace(/<article class="svc-frame\b[\s\S]*?<\/article>/gi, (article) => {
  let id = /\bid="([^"]+)"/i.exec(article)?.[1];
  const project = correctedServices.get(id);
  if (!project) return article;
  if (id === "brand-kits-identity") {
    article = article.replaceAll("brand-kits-identity", "platform-engineering");
    id = "platform-engineering";
  }
  article = article.replace(/<img\b[^>]*>/gi, (tag) => tag
    .replace(/\bsrc="[^"]+"/i, `src="${project.image}"`)
    .replace(/\bsrcset="[^"]*"/i, "")
    .replace(/\balt="[^"]*"/i, `alt="${project.title} project preview"`));
  article = article.replace(/href="(?:\.\.\/|\/)projects\/[^\"]+"/g, `href="/projects/${project.slug}/"`);
  article = article.replace(/aria-label="View project: [^\"]+"/g, `aria-label="View project: ${project.title}"`);
  article = article.replace(/(<span class="svc-cap__title">)[\s\S]*?(<\/span><span class="svc-cap__icon">)/g, `$1<span class="roll" aria-hidden="true"><span>${project.title}</span><span>${project.title}</span></span>$2`);
  article = article.replace(/(<span class="svc-cta__label"><span class="roll"[^>]*><span>)[^<]*(<\/span><span>)[^<]*(<\/span><\/span><\/span>)/g, "$1Start a Project$2Start a Project$3");
  if (id === "platform-engineering") {
    article = replaceElementInner(article, "svc-info__title", "Platform Engineering");
    article = replaceElementInner(article, "svc-info__desc", '<span class="svc-lead">Build systems that keep teams moving.</span> Production websites, secure admin workspaces, client portals and operational software.');
    article = article.replace(/href="\.\.\/contact\/\?service=[^"]+"/g, 'href="../contact/?service=platform-engineering"');
    article = article.replace(/aria-label="Start a Project: [^"]+"/g, 'aria-label="Start a Project: Platform Engineering"');
    article = article.replace(/href="\.\.\/what-we-create\/#brand-kits"/g, 'href="../what-we-create/#platform-work"');
    article = article.replace(/(<a class="svc-more"[^>]*>)[\s\S]*?(<span class="svc-more__icon")/, "$1Explore platform work$2");
  }
  return article;
});

html = html.replaceAll("brand-kits-identity", "platform-engineering");
html = html.replaceAll("#brand-kits", "#platform-work");
html = html.replaceAll('id="brand-kits"', 'id="platform-work"');
html = html.replaceAll('id="brand-kits-title"', 'id="platform-work-title"');
html = html.replaceAll("Brand Kits &amp; Identity", "Platform Engineering");
html = html.replaceAll("Brand Kits & Identity", "Platform Engineering");
html = html.replaceAll("<span>Brand Kits</span>", "<span>Platform Work</span>");
html = html.replaceAll('"Brand Kits"', '"Platform Engineering"');
html = html.replaceAll('"Brand Kits & Identity"', '"Platform Engineering"');
html = html.replaceAll('"Logo Design","Brand Kits","Brand Guidelines","Colour Systems","Typography","Logo Animation","Digital Identity"', '"Admin Dashboards","Client Portals","AI Systems","Workflow Automation","Data Platforms","Secure Applications","Digital Products"');
html = html.replaceAll("Your brand should feel consistent everywhere. We design your logo and build the brand kit around it: every logo file, your colours, your typefaces and the guidelines that keep them consistent.", "Build systems that keep teams moving. Production websites, secure admin workspaces, client portals and operational software.");
html = replaceElementInner(html, "create-bk__title", "Platforms built for real operations.");
html = replaceElementInner(html, "create-bk__lead", "Public websites and internal systems, designed to work together.");
html = replaceAllElementInners(html, "create-bk__text", [
  "We connect service discovery, secure administration and day-to-day operations in one dependable platform.",
  "From client access to approvals and reporting, each workflow is designed around the people who use it.",
]);
html = replaceElementInner(html, "create-bk__label", "Core Platform Capabilities");
html = replaceAllElementInners(html, "create-bk__item-title", ["Public Websites", "Admin Workspaces", "Client Portals", "Role-Based Access", "Workflow Automation", "Operational Reporting"]);
html = replaceAllElementInners(html, "create-bk__item-text", [
  "Clear service and project experiences built for customers.",
  "Secure tools for managing content, enquiries and projects.",
  "Focused spaces for client updates and collaboration.",
  "Permissions shaped around real team responsibilities.",
  "Less repetitive work across enquiries and internal tasks.",
  "Useful information for day-to-day decisions.",
]);
html = replaceElementInner(html, "create-bk__label--kits", "Platform Projects");

let platformProjectIndex = 0;
html = html.replace(/<article class="bk-kit\b[\s\S]*?<\/article>/gi, (article) => {
  const project = platformProjectIndex++ === 0
    ? { image: "/assets/projects/sterling-industrial.png", title: "MECELFAB Industrial Solutions", slug: "mecelfab", kind: "Production corporate platform &amp; internal CRM", about: "A production company platform bringing public service pages, a secure admin CMS and internal CRM together.", idea: "Operational teams need a clear public presence and dependable tools behind it.", facts: ["Public services and project showcase", "Role-based admin workspace", "Enquiry and operations workflows"] }
    : { image: "/assets/projects/ledgeros.png", title: "LedgerOS", slug: "ledgeros", kind: "Freelance operations &amp; client portal", about: "A private workspace for freelance operations and tenant-isolated client collaboration.", idea: "Project delivery works better when records, tasks and client updates stay connected.", facts: ["Client collaboration portal", "Private operations workspace", "Structured project and finance workflows"] };
  article = article.replace(/<video\b[\s\S]*?<\/video>/gi, "");
  article = article.replace(/<img\b[^>]*>/gi, (tag) => tag
    .replace(/\bsrc="[^"]+"/i, `src="${project.image}"`)
    .replace(/\bsrcset="[^"]*"/i, "")
    .replace(/\balt="[^"]*"/i, `alt="${project.title} project preview"`));
  article = article.replace(/href="\.\.\/assets\/supplied\/[^\"]+"/g, `href="${project.image}"`);
  article = article.replace(/aria-label="[^"]+"(?= data-zoom)/g, `aria-label="${project.title} project preview"`);
  article = replaceElementInner(article, "bk-kit__name", project.title);
  article = replaceElementInner(article, "bk-kit__kind", project.kind);
  article = replaceElementInner(article, "bk-kit__about", project.about);
  article = replaceElementInner(article, "bk-kit__idea", project.idea);
  article = article.replace(/<ul class="bk-kit__facts"[\s\S]*?<\/ul>/, `<ul class="bk-kit__facts" role="list">${project.facts.map((fact) => `<li>${fact}</li>`).join("")}</ul>`);
  article = article.replace(/<ul class="bk-pal"[\s\S]*?<\/ul>/, "");
  article = article.replace(/href="\.\.\/projects\/[^\"]+"/g, `href="/projects/${project.slug}/"`);
  article = article.replace(/href="\/projects\/[^\"]+"/g, `href="/projects/${project.slug}/"`);
  return article;
});

fs.writeFileSync(pagePath, html, "utf8");
loadImageFitStyles(pagePath);
const importedDir = path.join(root, "public", "teseract-import");
function loadStylesForProjectPages(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) loadStylesForProjectPages(filename);
    else if (entry.isFile() && filename.endsWith(".html")) loadImageFitStyles(filename);
  }
}
loadStylesForProjectPages(importedDir);
const homePath = path.join(importedDir, "index.html");
let home = fs.readFileSync(homePath, "utf8");
home = home.replace(/<video class="idea-slide__video media-video"[\s\S]*?<\/video>|<img class="idea-slide__img"[^>]*>/i, '<video class="idea-slide__video media-video" autoplay muted loop playsinline preload="metadata" aria-label="MECELFAB project preview" style="width:100%;height:100%;object-fit:cover"><source src="/assets/media/vyrn/laptop-1920.mp4" type="video/mp4"></video>');
fs.writeFileSync(homePath, home, "utf8");
addLicensedVideoProjects(path.join(importedDir, "work", "index.html"));
console.log("Updated What We Create previews and project references.");
