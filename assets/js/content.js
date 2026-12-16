export const content = {
  pt: {
    navAbout:'Sobre', navSkills:'Competências', navContact:'Contato',
    location:'Petrópolis, Brasil · Tecnologia & operações',
    headline:'Tecnologia que mantém\nnegócios em movimento.',
    intro:'Atuo na sustentação de sistemas, infraestrutura e resolução de incidentes. Gosto de entender a causa de um problema, não apenas corrigir seus sintomas.',
    explore:'Conheça minha atuação', aboutTitle:'Sobre mim',
    aboutText:'Minha experiência está na interseção entre pessoas, sistemas e infraestrutura. Trabalho com diagnóstico técnico, bancos de dados e suporte a aplicações que precisam estar disponíveis no dia a dia.',
    aboutMore:'Busco evoluir em operações de TI, redes e cloud, conectando conhecimento técnico à capacidade de resolver problemas reais.',
    skillsTitle:'Minha atuação', learningLabel:'EM DESENVOLVIMENTO',
    learningText:'Cloud Operations · NOC · Redes · Automação assistida por IA',
    contactTitle:'Vamos conversar.', contactText:'Aberto a conexões, desafios técnicos e oportunidades em tecnologia.',
    skills:[
      ['01 / SYSTEMS','Infraestrutura','Diagnóstico de Windows, serviços, conectividade, instalação de aplicações e suporte a ambientes operacionais.'],
      ['02 / DATA','Bancos de dados','Consultas SQL Server, investigação de inconsistências, backup, restauração e diagnóstico de falhas.'],
      ['03 / OPERATIONS','Sustentação de aplicações','Resolução de incidentes, análise de logs e suporte a sistemas de ponto de venda e aplicações fiscais.'],
      ['04 / AUTOMATION','Automação aplicada','Exploração de soluções assistidas por IA para reduzir atividades repetitivas e organizar fluxos técnicos.']
    ]
  },
  en: {
    navAbout:'About', navSkills:'Expertise', navContact:'Contact',
    location:'Petrópolis, Brazil · Technology & operations',
    headline:'Technology that keeps\nbusiness moving.',
    intro:'I work with application support, infrastructure and incident resolution. I like understanding the cause of a problem, not just fixing its symptoms.',
    explore:'Explore my expertise', aboutTitle:'About me',
    aboutText:'My experience sits at the intersection of people, systems and infrastructure. I work with technical troubleshooting, databases and support for applications that need to stay available.',
    aboutMore:'I am developing my skills in IT operations, networking and cloud, connecting technical knowledge with practical problem-solving.',
    skillsTitle:'What I do', learningLabel:'CURRENTLY LEARNING',
    learningText:'Cloud Operations · NOC · Networking · AI-assisted automation',
    contactTitle:'Let’s connect.', contactText:'Open to professional connections, technical challenges and opportunities in technology.',
    skills:[
      ['01 / SYSTEMS','Infrastructure','Windows troubleshooting, services, connectivity, application installation and operational environment support.'],
      ['02 / DATA','Databases','SQL Server queries, data inconsistency investigation, backup, restoration and failure diagnosis.'],
      ['03 / OPERATIONS','Application support','Incident resolution, log analysis and support for point-of-sale systems and fiscal applications.'],
      ['04 / AUTOMATION','Applied automation','Exploring AI-assisted solutions to reduce repetitive tasks and organize technical workflows.']
    ]
  }
};
Object.assign(content.pt, {
  home:'Início', backTop:'Voltar ao topo ↑', approach:'Como trabalho', expertiseIntro:'Da infraestrutura à aplicação, com foco em continuidade operacional.', method:'Do incidente à solução.', readMore:'Conheça minha trajetória ↗', linkedinText:'Conecte-se comigo profissionalmente.', githubText:'Explore meus repositórios públicos.', copyLink:'Copiar link do portfólio', copied:'Link copiado.', copyFailed:'Não foi possível copiar. Use o endereço da página.', all:'Todas', details:'Ver aplicações práticas', theme:'Alternar tema', menu:'Menu',
  examples:['Diagnóstico de serviços, configuração de sistemas e análise de conectividade.','Investigação de registros, recuperação de bancos e análise de integridade.','Análise de logs, identificação de falhas e recuperação de aplicações.','Experimentação com ferramentas de IA para apoiar rotinas de suporte.'],
  principles:[['Entender antes de agir','Investigar o contexto, os sintomas e o impacto antes de aplicar alterações.'],['Preservar a operação','Considerar riscos, backups e continuidade antes de intervir em produção.'],['Aprender com o incidente','Documentar o problema e transformar a investigação em conhecimento.']],
  steps:[['01 — Identificar','Entender os sintomas e delimitar o impacto.'],['02 — Investigar','Analisar logs, serviços, conectividade e dados.'],['03 — Resolver','Aplicar uma correção proporcional ao risco.'],['04 — Validar','Confirmar o funcionamento e registrar o resultado.']]
});
Object.assign(content.en, {
  home:'Home', backTop:'Back to top ↑', approach:'How I work', expertiseIntro:'From infrastructure to applications, focused on operational continuity.', method:'From incident to resolution.', readMore:'Explore my background ↗', linkedinText:'Connect with me professionally.', githubText:'Explore my public repositories.', copyLink:'Copy portfolio link', copied:'Link copied.', copyFailed:'Unable to copy. Use the page address.', all:'All', details:'See practical applications', theme:'Switch theme', menu:'Menu',
  examples:['Service diagnostics, system configuration and connectivity analysis.','Record investigation, database recovery and integrity analysis.','Log analysis, fault identification and application recovery.','Exploring AI tools to support technical workflows.'],
  principles:[['Understand before acting','Investigate context, symptoms and impact before making changes.'],['Protect operations','Consider risks, backups and continuity before changing production systems.'],['Learn from incidents','Document the issue and turn investigation into knowledge.']],
  steps:[['01 — Identify','Understand symptoms and determine impact.'],['02 — Investigate','Analyze logs, services, connectivity and data.'],['03 — Resolve','Apply a correction proportionate to risk.'],['04 — Validate','Confirm functionality and document results.']]
});
Object.assign(content.pt, {
  profileLabel:'01 / PERFIL', expertiseLabel:'02 / COMPETÊNCIAS',
  contactLabel:'03 / CONTATO', methodLabel:'02.1 / MÉTODO',
  networkLabel:'01 / CONEXÕES', codeLabel:'02 / CÓDIGO',
  systemsLabel:'ML / SISTEMAS', operationsLabel:'OPERAÇÕES', source:'Código-fonte ↗',
  themeLight:'Ativar tema claro', themeDark:'Ativar tema escuro',
  filterLabel:'Filtrar competências', description:'Marcus Lima — operações de TI, infraestrutura e sustentação de aplicações.',
  titles:{home:'Operações de TI',about:'Sobre',expertise:'Competências',contact:'Contato'}
});
Object.assign(content.en, {
  profileLabel:'01 / PROFILE', expertiseLabel:'02 / EXPERTISE',
  contactLabel:'03 / CONTACT', methodLabel:'02.1 / METHOD',
  networkLabel:'01 / NETWORK', codeLabel:'02 / CODE',
  systemsLabel:'ML / SYSTEMS', operationsLabel:'OPERATIONS', source:'Source code ↗',
  themeLight:'Switch to light theme', themeDark:'Switch to dark theme',
  filterLabel:'Filter expertise', description:'Marcus Lima — IT operations, infrastructure and application support.',
  titles:{home:'IT Operations',about:'About',expertise:'Expertise',contact:'Contact'}
});
content.pt.skills.forEach((skill, i) => {
  skill[0] = ['01 / SISTEMAS', '02 / DADOS', '03 / OPERAÇÕES', '04 / AUTOMAÇÃO'][i];
});
content.pt.learningText = 'Operações em nuvem · NOC · Redes · Automação assistida por IA';

Object.assign(content.pt, {
  "navCareer": "Trajetória",
  "careerLabel": "04 / TRAJETÓRIA",
  "careerTitle": "Minha trajetória.",
  "careerIntro": "Da gestão de operações de TI à engenharia de software.",
  "experienceTitle": "Experiência profissional",
  "microworkPeriod": "Jun 2024 — atual",
  "microworkRole": "Analista de Suporte Técnico",
  "microworkSummary": "Sustentação de sistemas críticos, investigação de incidentes e implantação de soluções de automação comercial.",
  "responsibilities": "Principais responsabilidades",
  "micro1": "Atendimento N1–N3, análise de logs e serviços Windows.",
  "micro2": "Diagnóstico SQL Server, consultas, validação, backups e recuperação.",
  "micro3": "Implantação e suporte a Colibri, DigiSat, Hiper e Datahex.",
  "micro4": "Ferramentas internas, automações e comunicação técnica com clientes.",
  "armyPeriod": "Mar 2017 — fev 2024",
  "armyRole": "Gestor de TI / Cabo",
  "armyOrg": "Exército Brasileiro",
  "armySummary": "Sete anos de trajetória militar, com gestão da seção de TI e foco na continuidade operacional.",
  "army1": "Suporte institucional e manutenção de equipamentos, redes e servidores.",
  "army2": "Referência técnica em operações e resposta a incidentes.",
  "army3": "Coordenação de rotinas de suporte e definição de prioridades.",
  "educationTitle": "Formação",
  "educationStatus": "Bacharelado · Em andamento",
  "educationCourse": "Engenharia de Software",
  "initiativeTitle": "Além do suporte",
  "initiativeText": "Também desenvolvo ferramentas internas e exploro soluções de software para problemas de negócio, com interesse em automação, interfaces, integração de dados e regras de negócio.",
  "careerLink": "Explore minha trajetória ↗",
  "careerPreview": "Desde 2017, minha trajetória reúne operações de TI, infraestrutura, sustentação de aplicações e desenvolvimento de ferramentas."
});
Object.assign(content.en, {
  "navCareer": "Career",
  "careerLabel": "04 / CAREER",
  "careerTitle": "My career journey.",
  "careerIntro": "From IT operations management to software engineering.",
  "experienceTitle": "Professional experience",
  "microworkPeriod": "Jun 2024 — Present",
  "microworkRole": "Technical Support Analyst",
  "microworkSummary": "Business-critical application support, incident investigation and deployment of retail automation solutions.",
  "responsibilities": "Key responsibilities",
  "micro1": "L1–L3 support, log analysis and Windows service troubleshooting.",
  "micro2": "SQL Server diagnostics, queries, validation, backups and recovery.",
  "micro3": "Deployment and support of Colibri, DigiSat, Hiper and Datahex.",
  "micro4": "Internal tools, automation and technical communication with customers.",
  "armyPeriod": "Mar 2017 — Feb 2024",
  "armyRole": "IT Operations / Corporal",
  "armyOrg": "Brazilian Army",
  "armySummary": "Seven years of military service, managing IT section operations with a focus on service continuity.",
  "army1": "Institutional support and maintenance of equipment, networks and servers.",
  "army2": "Technical point of reference during operations and incident response.",
  "army3": "Coordination of support routines and prioritization.",
  "educationTitle": "Education",
  "educationStatus": "Bachelor’s degree · In progress",
  "educationCourse": "Software Engineering",
  "initiativeTitle": "Beyond support",
  "initiativeText": "I also build internal tools and explore software solutions for business problems, with an interest in automation, interfaces, data integration and business logic.",
  "careerLink": "Explore my career ↗",
  "careerPreview": "Since 2017, my background has combined IT operations, infrastructure, application support and internal tool development."
});
content.pt.titles.career = 'Trajetória';
content.en.titles.career = 'Career';
