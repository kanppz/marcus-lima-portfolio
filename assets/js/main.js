import { renderExplorer } from './explorer.js';
import { content } from './content.js';
import { renderSkills, renderFilters, renderStack } from './components.js';

const select = selector => document.querySelector(selector);
const read = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
let language = read('portfolio-language', 'pt') === 'en' ? 'en' : 'pt';
let theme = read('portfolio-theme', matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') === 'light' ? 'light' : 'dark';
let filter = -1;
const toggle = select('#language');
const menu = select('#menu');
const nav = select('#nav');
const systemTheme = matchMedia('(prefers-color-scheme: light)');
systemTheme.addEventListener('change', event => {
  if (!read('portfolio-theme', '')) { theme = event.matches ? 'light' : 'dark'; applyTheme(); }
});

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const control = select('#theme');
  const label = theme === 'dark' ? content[language].themeLight : content[language].themeDark;
  control.textContent = theme === 'dark' ? '☀' : '☾';
  control.setAttribute('aria-label', label);
  control.title = label;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0d1420' : '#f4f7fb';
}
function render() {
  const copy = content[language];
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-t]').forEach(node => {
    const value = copy[node.dataset.t];
    if (typeof value === 'string') node.textContent = value;
  });
  document.querySelectorAll('[data-t-alt]').forEach(node => {
    const value = copy[node.dataset.tAlt];
    if (typeof value === 'string') node.alt = value;
  });
  toggle.textContent = language === 'pt' ? 'EN' : 'PT';
  toggle.setAttribute('aria-label', language === 'pt' ? 'Switch to English' : 'Mudar para português');
  applyTheme();
  const page = document.body.dataset.page;
  document.title = copy.titles[page] + ' | Marcus Lima';
  document.querySelector('meta[name="description"]').content = copy.pageDescriptions[page] || copy.description;
  select('#filters')?.setAttribute('aria-label', copy.filterLabel);
  menu.setAttribute('aria-label', copy.menu);
  nav.setAttribute('aria-label', language === 'pt' ? 'Principal' : 'Main navigation');
  select('.skip').textContent = language === 'pt' ? 'Ir para conteúdo' : 'Skip to content';
  if (select('#copy-status')) select('#copy-status').textContent = '';
  renderExplorer(language);
  renderSkills(copy, filter);
  renderFilters(copy, filter, next => { filter = next; renderSkills(copy, filter); });
  renderStack('#principles', copy.principles);
  renderStack('#steps', copy.steps);
}
toggle.addEventListener('click', () => { language = language === 'pt' ? 'en' : 'pt'; save('portfolio-language', language); render(); });
select('#theme').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; save('portfolio-theme', theme); applyTheme(); });
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
nav.querySelectorAll('a').forEach(link => {
  const page = document.body.dataset.page;
  const projectDetail = ['central-fiscal', 'rede-solidaria'].includes(page);
  if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
  else if (projectDetail && link.dataset.nav === 'projects') link.setAttribute('aria-current', 'true');
  link.addEventListener('click', closeMenu);
});
select('#top').addEventListener('click', () => window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
select('#copy')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(new URL('index.html', location.href).href); select('#copy-status').textContent = content[language].copied; }
  catch { select('#copy-status').textContent = content[language].copyFailed; }
});
function progress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  select('.progress').style.width = (height > 0 ? Math.min(100, Math.max(0, scrollY / height * 100)) : 0) + '%';
}
addEventListener('scroll', progress, {passive:true});
addEventListener('resize', progress);
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold:0.08});
  document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
}
render();
document.documentElement.classList.add('js');
progress();

