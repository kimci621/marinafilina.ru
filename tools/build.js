#!/usr/bin/env node
/* Сборка статического HTML из content.js: поисковики и нейросети получают готовый текст без JS.
   Запуск из корня репозитория: node tools/build.js  (проверка без записи: --check)
   Пишет: index.html, work/<slug>/index.html, sitemap.xml, llms.txt.
   Шаблоны страниц - templates/*.html: пустые контейнеры с id заполняются отсюда, <!--SEO--> - блок шапки. */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://marinafilina.ru';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
// --check: ничего не пишет, падает, если собранные файлы устарели (забыли пересобрать после правки)
const CHECK = process.argv.includes('--check');
const stale = [];
const write = (f, s) => {
  const file = path.join(ROOT, f);
  if (CHECK) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== s) stale.push(f);
    return;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, s);
};

// content.js и brand-mark.js пишут в window.*: выполняем их в песочнице с пустым window
const sandbox = { window: {} };
vm.createContext(sandbox);
['content.js', 'brand-mark.js'].forEach((f) => vm.runInContext(read(f), sandbox, { filename: f }));
const C = sandbox.window.SITE_CONTENT;
const MARK = sandbox.window.BRAND_MARK_SVG;
const projects = C.work.projects;
// «Внештатный арт-директор бренда» из заголовка hero
const HERO_TEXT = C.hero.lines.flat().map((w) => (typeof w === 'string' ? w : w.text)).join(' ').replace(/\.$/, '');

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const asset = (src) => `/${src}`;
const plain = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
const caseUrl = (p) => `/work/${p.slug}/`;

// ---- общие куски ----
function navHTML(prefix) {
  return C.nav.links.map((l) =>
    `<a href="${prefix}${l.href}" class="${l.cta ? 'nav__cta' : ''}" data-cursor-label="${l.cursorLabel}"${prefix && l.href === '#work' ? ' aria-current="true"' : ''}>${l.label}</a>`
  ).join('');
}

function contactActionsHTML(c) {
  return `
      <div class="contact__email-row">
        <a href="mailto:${c.email}" class="contact__link" data-cursor-label="ПИСЬМО">${c.email}</a>
        <button type="button" class="btn-outline contact__copy" aria-live="polite">${c.copyLabel}</button>
      </div>
      <p class="contact__alt">
        <a href="${c.telegram.href}" target="_blank" rel="noopener" data-cursor-label="TELEGRAM">Telegram ${c.telegram.handle}</a>
        <a href="tel:${c.phone.replace(/[^\d+]/g, '')}">${c.phone}</a>
      </p>`;
}

function projectCardHTML(p) {
  return `
      <article class="project-card" data-reveal>
        <a href="${caseUrl(p)}" data-cursor-label="ОТКРЫТЬ">
          <div class="project-card__image project-card__image--${p.color}">
            <img class="project-card__photo" data-fallback src="${asset(p.covers[0])}" alt="" loading="lazy">
            <span class="project-card__index">${p.index}</span>
            <span class="project-card__mark"></span>
          </div>
          <div class="project-card__meta">
            <h3>${p.title}</h3>
            <p>${p.subtitle}</p>
          </div>
        </a>
      </article>`;
}

const footerCredit = () =>
  C.footer.credit.replace(/@\S+/, `<a href="${C.footer.creditHref}" target="_blank" rel="noopener">$&</a>`);

// ---- главная ----
function homeInner() {
  const A = C.about;
  const T = C.terms;
  const heroTitle = C.hero.lines.map((line) => {
    const words = line.map((w) => {
      const text = typeof w === 'string' ? w : w.text;
      const accent = typeof w === 'object' && w.accent;
      return `<span class="${accent ? 'word accent-word' : 'word'}">${accent ? `<span class="accent">${text}</span>` : text}</span>`;
    }).join(' ');
    return `<span class="line">${words}</span>`;
  }).join('\n');
  const strip = C.strip.map((s) => `<span>${s}</span><span class="tick">/</span>`).join('');

  const workGrid = projects.map(projectCardHTML).join('') + `
      <article class="project-card project-card--cta" data-reveal>
        <a href="#contact" data-cursor-label="НАПИСАТЬ">
          <div class="project-card__image">
            <span class="project-card__index">P.${pad(projects.length + 1)}</span>
            <span class="project-card__mark"></span>
            <span class="cta-slots" aria-hidden="true">${projects.map((p) => `<span class="project-card__image--${p.color}"></span>`).join('')}<span></span></span>
          </div>
          <div class="project-card__meta">
            <h3>${C.work.cta.title}</h3>
            <p><span class="cta-link">${C.work.cta.linkText}</span>${C.work.cta.suffix}</p>
          </div>
        </a>
      </article>` + ((projects.length + 1) % 2 === 1 ? '<div class="project-card__spacer" aria-hidden="true"></div>' : '');

  return {
    navLogo: `${MARK}<span>${C.brand.name}</span>`,
    navLinks: navHTML(''),
    heroTitle,
    heroSub: C.hero.sub,
    heroScrollLabel: C.hero.scrollLabel,
    stripTrack: strip + strip, // дублируем для бесшовной прокрутки
    workIndex: C.work.eyebrowIndex,
    workLabel: C.work.eyebrowLabel,
    workIntro: C.work.intro,
    workGrid,
    aboutIndex: A.eyebrowIndex,
    aboutLabel: A.eyebrowLabel,
    aboutTitle: A.title,
    aboutLead: A.lead.map((p) => `<p>${p}</p>`).join(''),
    aboutName: A.profile.name,
    aboutRole: A.profile.role,
    aboutAgenciesLabel: A.profile.agenciesLabel,
    aboutAgencies: A.profile.agencies.map((a) => `<li><strong>${a.name}</strong><span>${a.years}</span></li>`).join(''),
    aboutAgenciesNote: A.profile.agenciesNote,
    stepsTitle: A.stepsTitle,
    processList: A.steps.map((s, i) => `
      <li data-reveal>
        <span class="process__num">${pad(i + 1)}</span>
        <div><p class="process__action">${s.action}</p><p class="process__result">${s.result}</p></div>
      </li>`).join(''),
    termsIndex: T.eyebrowIndex,
    termsLabel: T.eyebrowLabel,
    termsTitle: T.title,
    termsOffers: T.offers.map((o) => `
      <div class="terms__offer">
        <span class="terms__price-label">${o.label}</span>
        <strong class="terms__price-value">${o.value}</strong>
        <span class="terms__price-unit">${o.unit}</span>
        <p class="terms__price-note">${o.note}</p>
      </div>`).join(''),
    termsList: T.rows.map((r) => `<div><dt>${r.label}</dt><dd>${r.text}</dd></div>`).join(''),
    contactIndex: C.contact.eyebrowIndex,
    contactLabel: C.contact.eyebrowLabel,
    contactTitle: C.contact.title,
    contactSubtitle: C.contact.subtitle,
    contactActions: contactActionsHTML(C.contact),
    contactSocial: `<span class="contact__social-label">${C.contact.socialsLabel}</span>` +
      C.contact.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" data-cursor-label="ОТКРЫТЬ">${s.label}</a>`).join(''),
    footerCopyright: C.footer.copyright,
    footerCredit: footerCredit(),
  };
}

function homeOuter() {
  const p = projects[0];
  const A = C.about;
  return {
    // первый проект в hero; дальше main.js листает остальные
    heroReel: `<a class="project-card hero__reel" id="heroReel" data-cursor-label="ОТКРЫТЬ" href="${caseUrl(p)}">
      <div class="project-card__image project-card__image--${p.color}">
        <img class="project-card__photo" data-fallback src="${asset(p.covers[0])}" alt="${esc(p.title)}">
        <span class="project-card__mark"></span>
      </div>
      <div class="project-card__meta"><span class="hero__reel-index">${p.index} / ${pad(projects.length)}</span><b>${p.title}</b><p>${p.subtitle}</p></div></a>`,
    aboutPhoto: `<img class="about__photo" src="${asset(A.photo.src)}" alt="${esc(A.photo.alt)}" width="640" height="640" loading="lazy">`,
  };
}

// ---- страница кейса ----
function caseInner(p) {
  const at = projects.indexOf(p);
  // по порядку и по кругу: после P.03 идут P.04 и P.05, после P.05 снова P.01
  const next = [1, 2].map((k) => projects[(at + k) % projects.length]).filter((x) => x !== p);
  const normalCount = p.photos.filter((ph) => !ph.wide).length;
  return {
    navLogo: `${MARK}<span>${C.brand.name}</span>`,
    navLinks: navHTML('/'),
    projectIndex: `${p.index} / ${pad(projects.length)}`,
    projectTitle: p.title.split(' ').map((w) => `<span>${w}</span>`).join(' '),
    projectSubtitle: p.subtitle,
    projectServices: p.services.map((s) => `<span>${s}</span>`).join(''),
    descriptionLabel: C.caseLabels.description,
    projectDescription: p.description,
    // горизонтальные исходники (wide) на всю ширину, вертикальные по два в ряд
    projectGallery: p.photos.map((ph, i) => `
      <figure class="project-card__image project-card__image--${p.color} ${ph.wide ? 'is-wide' : ''}" data-reveal>
        <picture>
          ${ph.mobile ? `<source media="(max-width: 720px)" srcset="${asset(ph.mobile)}">` : ''}
          <img class="project-card__photo" data-fallback src="${asset(ph.src)}" alt="${esc(p.title)} — фото ${i + 1}" loading="lazy">
        </picture>
        <span class="project-card__index">${pad(i + 1)}</span>
      </figure>`).join('') + (normalCount % 2 === 1 ? '<div class="project-gallery__spacer" aria-hidden="true"></div>' : ''),
    caseContactLabel: C.caseLabels.contact,
    caseContactTitle: C.contact.caseTitle,
    caseContactSubtitle: C.contact.subtitle,
    contactActions: contactActionsHTML(C.contact),
    nextLabel: C.caseLabels.next,
    projectNext: next.map(projectCardHTML).join(''),
    footerCopyright: C.footer.copyright,
    footerCredit: footerCredit(),
  };
}

function caseOuter(p) {
  return {
    // та же обложка и цвет, что на карточке, по которой кликнули
    projectCover: `<div class="project-card__image project-hero__cover project-card__image--${p.color}" id="projectCover"><img class="project-card__photo" data-fallback src="${asset(p.covers[0])}" alt="${esc(p.title)}, обложка"></div>`,
  };
}

// ---- SEO-шапка и Schema.org ----
const PERSON_ID = `${SITE}/#person`;
const price = (v) => Number(v.replace(/\D/g, ''));

function person() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: C.brand.name,
    alternateName: C.brand.pseudonym,
    jobTitle: C.brand.role,
    description: C.meta.description,
    url: `${SITE}/`,
    image: `${SITE}${asset(C.about.photo.src)}`,
    email: `mailto:${C.contact.email}`,
    telephone: C.contact.phone.replace(/[^\d+]/g, ''),
    knowsAbout: C.strip,
    sameAs: [C.contact.telegram.href, ...C.contact.socials.map((s) => s.href)],
  };
}

function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: `${C.brand.name} · ${C.brand.pseudonym}`, inLanguage: 'ru', publisher: { '@id': PERSON_ID } },
      person(),
      {
        '@type': 'Service',
        '@id': `${SITE}/#service`,
        name: HERO_TEXT,
        serviceType: C.strip,
        description: C.hero.sub,
        provider: { '@id': PERSON_ID },
        offers: C.terms.offers.map((o) => ({
          '@type': 'Offer',
          name: o.label,
          description: `${o.unit}. ${o.note}`,
          // «от 80 000 ₽» - нижняя граница; «50 000 ₽ / 20 часов в месяц» - цена за единицу
          priceSpecification: o.value.trim().startsWith('от')
            ? { '@type': 'PriceSpecification', priceCurrency: 'RUB', minPrice: price(o.value) }
            : { '@type': 'UnitPriceSpecification', priceCurrency: 'RUB', price: price(o.value), unitText: plain(o.unit) },
        })),
      },
      {
        '@type': 'ItemList',
        name: C.work.eyebrowLabel,
        itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${caseUrl(p)}`, name: p.title })),
      },
    ],
  };
}

function caseSchema(p) {
  const url = `${SITE}${caseUrl(p)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        url,
        name: `${p.title}: ${p.subtitle}`,
        headline: p.title,
        abstract: p.cardDescription,
        description: p.description,
        keywords: p.services.join(', '),
        inLanguage: 'ru',
        image: p.photos.map((ph) => `${SITE}${asset(ph.src)}`),
        creator: { '@type': 'Person', '@id': PERSON_ID, name: C.brand.name, url: `${SITE}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: C.brand.name, item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: C.work.eyebrowLabel, item: `${SITE}/#work` },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
    ],
  };
}

function seoHead({ title, description, url, type, schema }) {
  // </ внутри JSON закрыл бы тег script раньше времени
  const json = JSON.stringify(schema, null, 2).replace(/</g, '\\u003c');
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="${esc(C.brand.name)} · ${esc(C.brand.pseudonym)}">
<meta property="og:locale" content="ru_RU">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/images/og-image.png">
<meta property="og:image:width" content="1512">
<meta property="og:image:height" content="795">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${json}
</script>`;
}

// ---- подстановка в шаблон ----
function fill(template, head, inner, outer) {
  let html = template;
  const once = (re, replacer, id) => {
    const matches = html.match(new RegExp(re.source, 'g')) || [];
    if (matches.length !== 1) throw new Error(`контейнер #${id}: найдено ${matches.length}, нужно ровно 1 пустой`);
    html = html.replace(re, replacer);
  };
  // контейнеры в шаблоне пустые: <tag ... id="x" ...></tag>
  const emptyEl = (id) => new RegExp(`(<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>)(</\\2>)`);
  Object.entries(inner).forEach(([id, value]) => once(emptyEl(id), (_, open, tag, close) => `${open}${value}${close}`, id));
  Object.entries(outer).forEach(([id, value]) => once(emptyEl(id), () => value, id));
  once(/<!--SEO-->/, () => `<!-- Собрано tools/build.js из templates/ и content.js. Руками не править. -->\n${head}`, 'SEO');
  return html;
}

// ---- llms.txt: выжимка для нейросетевых поисковиков ----

function llmsTxt() {
  const A = C.about;
  const lines = [
    `# ${C.brand.name} (${C.brand.pseudonym}) — ${HERO_TEXT.toLowerCase()}`,
    '',
    `> ${plain(C.meta.description)}`,
    '',
    plain(C.hero.sub),
    '',
    `## ${A.title}`,
    '',
    A.lead.map(plain).join('\n\n'),
    '',
    `${plain(A.profile.agenciesLabel)}: ${A.profile.agencies.map((a) => `${a.name} (${a.years})`).join(', ')}. ${plain(A.profile.agenciesNote)}`,
    '',
    `## ${C.terms.eyebrowLabel}`,
    '',
    ...C.terms.offers.map((o) => `- ${o.label}: ${o.value}, ${o.unit}. ${plain(o.note)}`),
    ...C.terms.rows.map((r) => `- ${r.label}: ${plain(r.text)}`),
    '',
    `## ${A.stepsTitle}`,
    '',
    ...A.steps.map((s) => `- ${plain(s.action)}. Результат: ${plain(s.result)}`),
    '',
    `## ${C.work.eyebrowLabel}`,
    '',
    ...projects.map((p) => `- [${p.title}](${SITE}${caseUrl(p)}): ${plain(p.subtitle)}. ${plain(p.cardDescription)}`),
    '',
    `## ${C.contact.eyebrowLabel}`,
    '',
    `- Почта: ${C.contact.email}`,
    `- Telegram: ${C.contact.telegram.handle} (${C.contact.telegram.href})`,
    `- Телефон: ${C.contact.phone}`,
    ...C.contact.socials.map((s) => `- ${s.label}: ${s.href}`),
    '',
  ];
  return plain(lines.join('\n'));
}

// ---- сборка ----
const homeTpl = read('templates/index.html');
const caseTpl = read('templates/project.html');

write('index.html', fill(homeTpl, seoHead({
  title: C.meta.title,
  description: C.meta.description,
  url: `${SITE}/`,
  type: 'website',
  schema: homeSchema(),
}), homeInner(), homeOuter()));

projects.forEach((p) => {
  if (!p.seoTitle) throw new Error(`у проекта ${p.slug} нет seoTitle в content.js`);
  write(`work/${p.slug}/index.html`, fill(caseTpl, seoHead({
    title: p.seoTitle,
    description: plain(p.cardDescription),
    url: `${SITE}${caseUrl(p)}`,
    type: 'article',
    schema: caseSchema(p),
  }), caseInner(p), caseOuter(p)));
});

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc></url>
${projects.map((p) => `  <url><loc>${SITE}${caseUrl(p)}</loc></url>`).join('\n')}
</urlset>
`);

write('llms.txt', llmsTxt());

// кейс убрали из content.js: его старая страница не должна остаться на сайте
const workDir = path.join(ROOT, 'work');
fs.readdirSync(workDir).filter((d) => !projects.some((p) => p.slug === d)).forEach((d) => {
  if (CHECK) stale.push(`work/${d}/ (лишняя)`);
  else fs.rmSync(path.join(workDir, d), { recursive: true });
});

if (stale.length) {
  console.error(`устарело, запустите node tools/build.js: ${stale.join(', ')}`);
  process.exit(1);
}
console.log(`ok${CHECK ? ' (check)' : ''}: index.html, ${projects.length} кейсов в work/, sitemap.xml, llms.txt`);
