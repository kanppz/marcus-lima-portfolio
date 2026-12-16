const select = selector => document.querySelector(selector);

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

export function renderSkills(copy, filter) {
  const grid = select('#skills');
  if (!grid) return;
  grid.replaceChildren(...copy.skills.flatMap(([index, title, description], i) => {
    if (filter !== -1 && filter !== i) return [];
    const article = element('article', undefined, 'skill');
    article.append(element('span', index, 'index'), element('h3', title), element('p', description));
    const details = element('details');
    details.append(element('summary', copy.details), element('p', copy.examples[i]));
    article.append(details);
    return [article];
  }));
}
export function renderFilters(copy, filter, onFilter) {
  const filters = select('#filters');
  if (!filters) return;
  filters.replaceChildren(...[copy.all, ...copy.skills.map(skill => skill[1])].map((label, index) => {
    const button = element('button', label);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(filter === index - 1));
    button.addEventListener('click', () => {
      onFilter(index - 1);
      filters.querySelectorAll('button').forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    });
    return button;
  }));
}
export function renderStack(id, rows) {
  const container = select(id);
  if (!container) return;
  container.replaceChildren(...rows.map(([title, description]) => {
    const article = element('article');
    article.append(element('h3', title), element('p', description));
    return article;
  }));
}
