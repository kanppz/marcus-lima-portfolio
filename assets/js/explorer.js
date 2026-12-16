const topics = {
  "pt": [
    [
      "Dados e SQL Server",
      "Experiência profissional",
      [
        "Consultas SQL e investigação de inconsistências",
        "Backup, restauração e validação de integridade",
        "Diagnóstico de falhas e scripts controlados"
      ],
      "cases.html#case-1"
    ],
    [
      "Ambientes e conectividade",
      "Experiência profissional",
      [
        "Windows, Windows Server e Linux",
        "Redes, servidores e serviços",
        "Diagnóstico de conectividade, hardware e inicialização"
      ],
      "cases.html#case-3"
    ],
    [
      "Software e automação",
      "Ferramentas internas e projetos pessoais",
      [
        "HTML, CSS e JavaScript",
        "APIs REST, JSON, Postman e Git",
        "Supabase, Vercel e desenvolvimento assistido por IA"
      ],
      "projects.html"
    ],
    [
      "Gestão e operações",
      "Experiência profissional",
      [
        "Coordenação de suporte e prioridades",
        "Análise de incidentes e continuidade operacional",
        "Comunicação técnica e acompanhamento de tratativas"
      ],
      "career.html"
    ],
    [
      "Cloud e NOC",
      "Em desenvolvimento",
      [
        "Fundamentos de operações em nuvem",
        "Fundamentos de redes e SDN",
        "Monitoramento e investigação de serviços"
      ],
      "about.html"
    ]
  ],
  "en": [
    [
      "Data and SQL Server",
      "Professional experience",
      [
        "SQL queries and inconsistency investigation",
        "Backup, restoration and integrity validation",
        "Fault diagnosis and controlled scripts"
      ],
      "cases.html#case-1"
    ],
    [
      "Environments and connectivity",
      "Professional experience",
      [
        "Windows, Windows Server and Linux",
        "Networks, servers and services",
        "Connectivity, hardware and boot troubleshooting"
      ],
      "cases.html#case-3"
    ],
    [
      "Software and automation",
      "Internal tools and personal projects",
      [
        "HTML, CSS and JavaScript",
        "REST APIs, JSON, Postman and Git",
        "Supabase, Vercel and AI-assisted development"
      ],
      "projects.html"
    ],
    [
      "Management and operations",
      "Professional experience",
      [
        "Support coordination and prioritization",
        "Incident analysis and operational continuity",
        "Technical communication and resolution follow-up"
      ],
      "career.html"
    ],
    [
      "Cloud and NOC",
      "Currently learning",
      [
        "Cloud operations fundamentals",
        "Networking and SDN fundamentals",
        "Service monitoring and investigation"
      ],
      "about.html"
    ]
  ]
};

let active = 0;

function make(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function renderExplorer(language) {
  const root = document.querySelector('#explorer');
  if (!root) return;
  const rows = topics[language];
  const controls = make('div', '', 'explorer-controls');
  const panel = make('article', '', 'explorer-panel');
  panel.setAttribute('aria-live', 'polite');
  const buttons = rows.map(([name], index) => {
    const button = make('button', name);
    button.type = 'button';
    button.addEventListener('click', () => {
      active = index;
      update();
    });
    controls.append(button);
    return button;
  });
  function update() {
    const [name, level, items, href] = rows[active];
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
    const list = make('ul');
    items.forEach(item => list.append(make('li', item)));
    const link = make('a', language === 'pt' ? 'Ver contexto e experiência ↗' : 'View context and experience ↗', 'arrow-link');
    link.href = href;
    panel.replaceChildren(make('p', level, 'index'), make('h3', name), list, link);
  }
  root.replaceChildren(controls, panel);
  update();
}
