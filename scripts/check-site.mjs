import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const required = Array.of(
  'index.html',
  'style.css',
  'google0ad6223d442a6e87.html',
  'miarka/index.html',
  'local/index.html',
  'agents/index.html',
  'GEMINI.md',
  'WEBSITE_V2_manifest.csv',
  'local/local.js',
  'local/styles.css',
  'miarka/styles.css',
  'miarka/app.js',
  'miarka/sample-a4.jpg',
  'miarka/src/cv/detectA4.js',
  'miarka/src/cv/warp.js',
  'miarka/src/cv/opencv-loader.js',
  'marketing/source/marketing-pack.json',
  'marketing/generated/marketing-pack.md',
  'marketing/generated/review-manifest.json',
  'docs/MARKETING_RECOVERY.md',
  'assets/work_013.jpg',
  'assets/work_167.jpg',
  'assets/work_208.jpg',
  'assets/work_249.jpg',
  'assets/work_101.jpg',
  'assets/work_106.jpg',
  'assets/work_111.jpg',
  'assets/work_151.jpg',
);

const canonicalUrl = 'https://mattmurz.github.io/profito-systems.github.io';
if (fs.existsSync(path.join(root, 'CNAME'))) throw new Error('Custom-domain CNAME must not be set while using free GitHub Pages.');
const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap: ' + canonicalUrl + '/sitemap.xml')) throw new Error('robots.txt sitemap URL differs from canonical domain.');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
for (const canonicalPath of Array.of('/', '/miarka/', '/local/', '/agents/')) {
  if (!sitemap.includes('<loc>' + canonicalUrl + canonicalPath + '</loc>')) throw new Error('Missing canonical sitemap URL: ' + canonicalPath);
}
const marketing = JSON.parse(fs.readFileSync(path.join(root, 'marketing/source/marketing-pack.json'), 'utf8'));
if (marketing.portfolioUrl !== canonicalUrl + '/') throw new Error('Marketing portfolio URL differs from canonical domain.');

const missing = required.filter((relativePath) => !fs.existsSync(path.join(root, relativePath)));
if (missing.length) throw new Error(`Missing required files: ${missing.join(', ')}`);

if (fs.existsSync(path.join(root, 'google0ad6223d442a6e87(1).html'))) {
  throw new Error('Duplicate Google verification file with suffix (1) must not be published.');
}

for (const relativePath of Array.of(
  'miarka/app.js',
  'local/local.js',
  'miarka/src/cv/detectA4.js',
  'miarka/src/cv/warp.js',
  'miarka/src/cv/opencv-loader.js',
)) {
  new vm.Script(fs.readFileSync(path.join(root, relativePath), 'utf8'), { filename: relativePath });
}

for (const htmlPath of Array.of('index.html', 'miarka/index.html', 'local/index.html', 'agents/index.html')) {
  const absoluteHtmlPath = path.join(root, htmlPath);
  const html = fs.readFileSync(absoluteHtmlPath, 'utf8');
  const references = Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), (match) => match[1]);

  for (const reference of references) {
    if (/^(?:https?:|data:|mailto:|tel:|#)/.test(reference)) continue;
    const cleanReference = reference.split(/[?#]/, 1)[0];
    if (cleanReference.startsWith('/')) throw new Error(`${htmlPath} uses a host-root link incompatible with project Pages: ${reference}`);
    let target = path.resolve(path.dirname(absoluteHtmlPath), cleanReference);
    if (target !== root && !target.startsWith(root + path.sep)) throw new Error(`${htmlPath} link escapes site root: ${reference}`);
    if (cleanReference.endsWith('/')) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) throw new Error(`${htmlPath} references missing file: ${reference}`);
  }
}

const galleryManifest = fs.readFileSync(path.join(root, 'WEBSITE_V2_manifest.csv'), 'utf8').trim().split(/\r?\n/);
if (galleryManifest.shift() !== '"rank","asset"') throw new Error('Public gallery manifest must contain public identifiers only.');
const galleryFiles = galleryManifest.map((row) => {
  const match = row.match(/^"(\d+)","(assets\/work_\d{3}\.jpg)"$/);
  if (!match || !fs.existsSync(path.join(root, match[2]))) throw new Error('Invalid public gallery manifest entry.');
  return match[2];
});
const actualGallery = fs.readdirSync(path.join(root, 'assets')).filter(name => /^work_\d{3}\.jpg$/.test(name)).map(name => 'assets/' + name).sort();
if (new Set(galleryFiles).size !== galleryFiles.length || galleryFiles.sort().join('\n') !== actualGallery.join('\n')) throw new Error('Gallery manifest and tracked assets differ.');
const agentHtml = fs.readFileSync(path.join(root, 'agents/index.html'), 'utf8');
if (!agentHtml.includes('rel="canonical" href="' + canonicalUrl + '/agents/"')) throw new Error('Public guide canonical URL is inconsistent.');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const miarkaBrandHtml = fs.readFileSync(path.join(root, 'miarka/index.html'), 'utf8');
if (!indexHtml.includes('<title data-i18n="meta_title">Profito Systems')) throw new Error('Homepage title must use Profito Systems.');
if (!indexHtml.includes('>Profito Systems</a>')) throw new Error('Visible homepage brand must be Profito Systems.');
if (indexHtml.includes('Profito.system')) throw new Error('Legacy Profito.system branding remains.');
if (!indexHtml.includes('href="mailto:profito.systems@gmail.com"')) throw new Error('Direct business contact email is missing.');
if (!indexHtml.includes('property="og:site_name" content="Profito Systems"')) throw new Error('Social site name is inconsistent.');
if (!indexHtml.includes('rel="canonical" href="' + canonicalUrl + '/"')) throw new Error('Homepage canonical link is inconsistent.');
if (!miarkaBrandHtml.includes('<title>Miarka — Profito Systems</title>')) throw new Error('Miarka branding is inconsistent.');
if (!miarkaBrandHtml.includes('rel="canonical" href="' + canonicalUrl + '/miarka/"')) throw new Error('Miarka canonical URL is inconsistent.');
if (marketing.brand !== 'Profito Systems') throw new Error('Marketing brand must be Profito Systems.');

for (const id of Array.of('calcForm', 'areaResult', 'quoteForm', 'quoteStatus', 'quoteOutput', 'copyQuote', 'supplierCountry', 'tradeCountry')) {
  if (!indexHtml.includes(`id="${id}"`)) throw new Error(`Homepage is missing required element: ${id}`);
}
if (/<form[^>]+action=/i.test(indexHtml)) throw new Error('Homepage forms must remain local-only.');
if (/fetch\s*\(|XMLHttpRequest|sendBeacon/i.test(indexHtml)) throw new Error('Homepage must not send form data.');

const inlineScripts = Array.from(indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g), (match) => match[1]);
for (const script of inlineScripts) new vm.Script(script, { filename: 'index.html inline script' });

const localizationScript = inlineScripts.find((script) => script.includes('const translations ='));
if (!localizationScript) throw new Error('Homepage localization script is missing.');
const translationStart = localizationScript.indexOf('const translations =');
const translationEnd = localizationScript.indexOf("let currentLang = 'en';");
if (translationStart < 0 || translationEnd < translationStart) throw new Error('Unable to inspect homepage translations.');
const localizationContext = {};
vm.createContext(localizationContext);
vm.runInContext(
  localizationScript.slice(translationStart, translationEnd) + '\nglobalThis.translationsForCheck = translations;',
  localizationContext,
  { filename: 'index.html translations' },
);
const translationsForCheck = localizationContext.translationsForCheck;
const supportedLanguages = Array.of('en', 'pl', 'de', 'fr', 'es');
const localizationKeys = new Set(Array.from(
  indexHtml.matchAll(/data-i18n(?:-(?:aria|alt|content))?="([^"]+)"/g),
  (match) => match[1],
));
for (const language of supportedLanguages) {
  if (!translationsForCheck[language]) throw new Error(`Homepage is missing ${language} translations.`);
  for (const key of localizationKeys) {
    if (!translationsForCheck[language][key]) throw new Error(`Homepage translation ${language} is missing key: ${key}`);
  }
  if (!indexHtml.includes(`data-lang="${language}"`)) throw new Error(`Homepage language switcher is missing: ${language}`);
}
const emailMarkup = indexHtml.match(/<a id="emailQuote"[^>]*>/);
if (!emailMarkup || !emailMarkup[0].includes(' hidden ') || !emailMarkup[0].includes('data-i18n="quote_email"')) {
  throw new Error('The quote email draft action must start hidden and be translated.');
}
if (!fs.readFileSync(path.join(root, 'style.css'), 'utf8').includes('#emailQuote[hidden]')) {
  throw new Error('The quote email action must be visually hidden before the summary exists.');
}
for (const lang of supportedLanguages) {
  if (!translationsForCheck[lang].quote_email_ready) throw new Error('Missing email draft guidance for ' + lang);
}
if (!localizationScript.includes("document.getElementById('emailQuote').hidden = false;")) {
  throw new Error('Preparing the quote must reveal the email draft action.');
}
const emailHandlerStart = "document.getElementById('emailQuote').addEventListener('click', function (event) {";
const emailStart = localizationScript.indexOf(emailHandlerStart);
const emailEnd = localizationScript.indexOf('\n    });', emailStart);
if (emailStart < 0 || emailEnd < emailStart) throw new Error('Email draft click handler missing.');
const emailSummary = 'Name: Żaneta\nScope: Kitchen & bathroom\nPhone: +44 20 0000 0000';
let emailFormValid = true;
const emailOutput = { textContent: '' };
const emailStatus = { textContent: '' };
const emailElements = {
  quoteForm: { reportValidity: () => emailFormValid },
  quoteOutput: emailOutput,
  quoteStatus: emailStatus,
};
const emailSandbox = {
  document: { getElementById: (id) => emailElements[id] },
  quoteSummary: () => emailSummary,
  t: (key) => key,
};
const emailHandler = vm.runInNewContext(
  '(function (event) {' + localizationScript.slice(emailStart + emailHandlerStart.length, emailEnd) + '\n})',
  emailSandbox,
);
const emailLink = { href: 'mailto:profito.systems@gmail.com' };
let cancelled = false;
emailHandler.call(emailLink, { preventDefault: () => { cancelled = true; } });
if (cancelled || emailOutput.textContent !== emailSummary || emailStatus.textContent !== 'quote_email_ready') {
  throw new Error('A valid form must prepare a current, user-controlled email draft.');
}
if (!emailLink.href.startsWith('mailto:profito.systems@gmail.com?subject=') ||
    !emailLink.href.includes('&body=' + encodeURIComponent(emailSummary))) {
  throw new Error('Email draft must include correctly encoded quote content.');
}
const approvedHref = emailLink.href;
emailFormValid = false;
emailHandler.call(emailLink, { preventDefault: () => { cancelled = true; } });
if (!cancelled || emailLink.href !== approvedHref) {
  throw new Error('Invalid form must block the mailto navigation.');
}

if (!localizationScript.includes('navigator.languages')) throw new Error('Homepage must detect the browser preferred language.');
if (!localizationScript.includes("localStorage.setItem(languageStorageKey")) throw new Error('Homepage must remember a manual language choice.');
if (!localizationScript.includes('setLanguage(detectPreferredLanguage())')) throw new Error('Homepage must initialize from the preferred language.');

const supportedCountries = Array.of('GB', 'PL', 'DE', 'FR', 'ES');
for (const country of supportedCountries) {
  const optionCount = Array.from(indexHtml.matchAll(new RegExp('data-country-label="' + country + '"', 'g'))).length;
  if (optionCount !== 2) throw new Error(`Homepage must expose ${country} in both country selectors.`);
  for (const language of supportedLanguages) {
    if (!translationsForCheck[language]['country_' + country]) throw new Error(`Homepage translation ${language} is missing country label: ${country}`);
  }
}
if (!localizationScript.includes('Intl.DateTimeFormat().resolvedOptions().timeZone')) throw new Error('Homepage must use the browser timezone as a country hint.');
if (!localizationScript.includes("localStorage.setItem(countryStorageKey")) throw new Error('Homepage must remember a manual country choice.');
if (!localizationScript.includes('setCountry(detectPreferredCountry())')) throw new Error('Homepage must initialize the service country.');
if (!localizationScript.includes("category.query + ' near ' + area + ', ' + country.searchName")) throw new Error('Supplier searches must include the selected country.');

const miarkaHtml = fs.readFileSync(path.join(root, 'miarka/index.html'), 'utf8');
if (miarkaHtml.includes('src="https://docs.opencv.org/')) throw new Error('Production Miarka must lazy-load OpenCV.');
for (const id of Array.of('file', 'cameraFile', 'fileName', 'sampleBtn', 'autoDetectBtn', 'manualCornersBtn', 'measurementPanel', 'measureWidthBtn', 'measureHeightBtn', 'sendAreaBtn', 'result', 'inputCanvas', 'warpedCanvas', 'knownLength', 'brickFace', 'zoomInBtn', 'swapReferenceBtn', 'exportPhotoBtn')) {
  if (!miarkaHtml.includes(`id="${id}"`)) throw new Error(`Miarka is missing required element: ${id}`);
}

console.log(`Site check passed with ${required.length} required files.`);
