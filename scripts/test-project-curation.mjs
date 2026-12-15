import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import ts from 'typescript';

async function dataModule(file, imports = {}) {
  const source = await fs.readFile(new URL(file, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  const content = outputText.replace(/from '([^']+)'/g, (match, path) => {
    if (imports[path]) return `from '${imports[path]}'`;
    throw new Error(`Missing test module for ${match}`);
  });
  return `data:text/javascript;base64,${Buffer.from(content).toString('base64')}`;
}

const [projectModule, productIdentityModule, technicalIdentityModule] = await Promise.all([
  dataModule('../data/projects.ts'),
  dataModule('../data/case-identities-product.ts'),
  dataModule('../data/case-identities-technical.ts'),
]);
const data = await import(projectModule);
const { caseIdentities } = await import(await dataModule('../data/case-identity.ts', {
  './case-identities-product': productIdentityModule,
  './case-identities-technical': technicalIdentityModule,
}));
const featured = ['edy-closet', 'zarah', 'edy-energy', 'colmeia-office', 'edy-crm', 'edy-soc-analytics', 'edy-shadowcat', 'edy-recon', 'war-room'];
assert.deepEqual(data.featuredProjects.map(project => project.slug), featured);
assert.deepEqual(data.projects.slice(0, featured.length).map(project => project.slug), featured);
assert.equal(data.projects.length, 18);
assert.equal(new Set(data.projects.map(project => project.slug)).size, 18);
assert.deepEqual([...data.featuredProjects, ...data.technicalProjects, ...data.clientProjects], data.projects);
assert.deepEqual(data.clientProjects.map(project => project.slug), ['raquel-web', 'cr-fitness', 'assistente-personalizado', 'andrea-tur']);
for (const project of data.projects) assert(project.origin?.length > 60, `${project.slug}: documented origin`);
for (const project of data.projects) {
  const slides = [project.caseImage, ...(project.caseGallery ?? []).map(slide => slide.image)].filter(Boolean);
  const casesWithFourSlides = ['zarah', 'raquel-web', 'edy-crm', 'cr-fitness', 'edy-soc-analytics', 'edy-shadowcat'];
  const expected = project.slug === 'edy-closet' ? 5 : casesWithFourSlides.includes(project.slug) ? 4 : project.slug === 'edy-energy' ? 3 : 2;
  assert.equal(slides.length, expected, `${project.slug}: project images beyond its cover`);
  assert(slides.every(image => image.src !== project.image.src), `${project.slug}: gallery must not repeat the cover`);
}
for (const slug of ['zarah', 'edy-shadowcat', 'assistente-personalizado', 'raquel-web']) assert.deepEqual(data.getProject(slug).links, []);
for (const slug of ['edy-closet', 'zarah']) {
  const { left, right } = data.getProject(slug).comparison;
  assert.notEqual(left.image.src, right.image.src);
  assert.equal(left.image.width / left.image.height, right.image.width / right.image.height);
  for (const { image } of [left, right]) await fs.access(new URL('../public' + image.src, import.meta.url));
}
const closet = data.getProject('edy-closet');
assert.equal(closet.links[0].href, 'https://edy-closet-360.edy-scanurl-family-worker.workers.dev/');
for (const asset of [closet.previewVideo, closet.demo.src, closet.demo.poster, closet.demo.captions]) {
  await fs.access(new URL('../public' + asset, import.meta.url));
}
const raquel = data.getProject('raquel-web');
assert(raquel.demo.src.startsWith('/media/raquel-web/'));
assert.match(raquel.demo.description, /dados fictícios/);
assert(raquel.demo.captions.startsWith('/media/raquel-web/'));
const colmeia = data.getProject('colmeia-office');
assert.match(colmeia.outcome, /dados fictícios/);
assert(colmeia.links.some(link => new URL(link.href).searchParams.get('demo') === '1'));
for (const slug of ['edy-shield', 'edy-siem', 'edy-soc-analytics']) {
  assert(data.getProject(slug).links.some(link => /\/releases\/tag\/v[\d.]+$/.test(link.href)));
}
assert.deepEqual(Object.keys(caseIdentities).sort(), data.projects.map(project => project.slug).sort());
for (const project of data.projects) {
  const identity = caseIdentities[project.slug];
  assert(identity.description && identity.typography, `${project.slug}: visual direction and type documented`);
  assert(identity.details?.length >= 2, `${project.slug}: distinct visual characteristics`);
  assert(identity.colors.length >= 4, `${project.slug}: meaningful color palette`);
  assert(identity.colors.every(color => color.name && /^#[0-9A-F]{6}$/.test(color.value)), `${project.slug}: named HEX swatches`);
  assert.equal(new Set(identity.colors.map(color => color.value)).size, identity.colors.length);
  assert(project.stack.length > 0, `${project.slug}: documented technologies`);
}
assert.equal(caseIdentities['raquel-web'].colors.length, 9);
assert.match(caseIdentities['assistente-personalizado'].paletteNote, /Telegram/);
assert.match(caseIdentities['edy-recon'].paletteNote, /ANSI/);
console.log('PASS: ordered highlights, 18 unique cases, public demos and release links, documented identities and preserved private links');
