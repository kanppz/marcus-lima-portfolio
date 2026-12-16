import { content } from './content.js';

const toggle = document.querySelector('#language');
const skills = document.querySelector('#skills');
let language = 'pt';
try { if (localStorage.getItem('portfolio-language') === 'en') language = 'en'; } catch {}

function render() {
  const copy = content[language];
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-t]').forEach(node => {
    const value = copy[node.dataset.t];
    if (typeof value === 'string') node.textContent = value;
  });
  skills.replaceChildren(...copy.skills.map(([index, title, description]) => {
    const article = document.createElement('article');
    article.className = 'skill';
    const label = document.createElement('span');
    label.className = 'index';
    label.textContent = index;
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    article.append(label, heading, paragraph);
    return article;
  }));
  toggle.textContent = language === 'pt' ? 'EN' : 'PT';
  toggle.setAttribute('aria-label', language === 'pt' ? 'Switch to English' : 'Mudar para português');
  document.querySelector('nav').setAttribute('aria-label', language === 'pt' ? 'Principal' : 'Main navigation');
  document.querySelector('.skip').textContent = language === 'pt' ? 'Ir para conteúdo' : 'Skip to content';
}
toggle.addEventListener('click', () => {
  language = language === 'pt' ? 'en' : 'pt';
  try { localStorage.setItem('portfolio-language', language); } catch {}
  render();
});
render();