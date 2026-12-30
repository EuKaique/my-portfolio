export const experience = [
  {
    company: 'BASF',
    period: ['abr. 2024 – atual', 'Apr 2024 – present'],
    role: ['Desenvolvedor Front-end', 'Front-end Developer'],
    details: [
      ['Desenvolvo aplicações corporativas com React, Next.js e TypeScript, incluindo interfaces reutilizáveis para campanhas, vouchers e programas de fidelidade.', 'I build enterprise applications with React, Next.js and TypeScript, including reusable interfaces for campaigns, vouchers and loyalty programs.'],
      ['Implemento e mantenho micro-frontends, integro APIs REST e fluxos de SSO e gerencio estado com Zustand.', 'I implement and maintain micro-frontends, integrate REST APIs and SSO flows, and manage state with Zustand.'],
      ['Escrevo testes automatizados e contribuo para a evolução de pipelines CI/CD no Azure DevOps.', 'I write automated tests and help improve CI/CD pipelines in Azure DevOps.'],
    ],
  },
  {
    company: 'DuoSystem Inteligência em Saúde',
    period: ['jul. 2022 – fev. 2024', 'Jul 2022 – Feb 2024'],
    role: ['Analista Programador', 'Programmer Analyst'],
    details: [['Corrigi falhas e implementei melhorias no sistema de saúde conforme as necessidades dos clientes.', 'I fixed issues and delivered improvements to the healthcare system based on client needs.']],
  },
  {
    company: 'Tesis Tecnologia e Qualidade em Engenharia',
    period: ['ago. 2021 – mar. 2022', 'Aug 2021 – Mar 2022'],
    role: ['Analista Programador Jr.', 'Junior Programmer Analyst'],
    details: [['Mantive um sistema legado em PHP, com correções, melhorias e extração de dados para clientes.', 'I maintained a legacy PHP system, delivering fixes, improvements and data extracts for clients.']],
  },
];

export const projects = [
  {
    id: 'mfe-debugger',
    name: 'MFE Debugger',
    href: 'https://mfe-debugger.com',
    category: ['Ferramenta de diagnóstico', 'Diagnostics tool'],
    tags: ['Micro-frontends', 'Debugging'],
    problem: ['Investigar falhas em interfaces compostas por micro-frontends.', 'Investigating failures in interfaces composed of micro-frontends.'],
    approach: ['A ferramenta tem como foco o diagnóstico de problemas de integração entre módulos de uma aplicação.', 'The tool focuses on diagnosing integration issues between modules of an application.'],
    challenge: ['Determinar se uma falha vem da composição da interface ou de um módulo individual.', 'Determining whether a failure originates in composition or in an individual module.'],
  },
  {
    id: 'codeatlasrepo',
    name: 'CodeAtlasRepo',
    href: 'https://www.codeatlasrepo.com',
    category: ['Ferramenta para desenvolvedores', 'Developer tool'],
    tags: ['Developer tooling', 'Git'],
    problem: ['Entender a estrutura de um repositório ao conhecer uma base de código.', 'Understanding repository structure when getting to know a codebase.'],
    approach: ['O projeto explora integrações para apoiar a descoberta e a navegação por repositórios.', 'The project explores integrations that help developers discover and navigate repositories.'],
    challenge: ['Organizar informações de um repositório para facilitar a exploração do código.', 'Organizing repository information so the code is easier to explore.'],
  },
  {
    id: 'voorstel',
    name: 'Voorstel',
    category: ['SaaS publicado', 'Live SaaS product'],
    tags: ['SaaS', 'AI'],
    href: 'https://voorstel.com.br/',
    problem: ['Criar, enviar e acompanhar propostas comerciais em um único fluxo.', 'Creating, sending and tracking proposals in one workflow.'],
    approach: ['Um editor por blocos combina modelos e assistência de IA. O cliente recebe um link compartilhável, e o painel registra visualizações e acompanha o estágio da negociação.', 'A block editor combines templates and AI assistance. Clients get a shareable link, and the dashboard records views and tracks deal stages.'],
    challenge: ['Manter o conteúdo gerado editável e conectar a leitura da proposta ao acompanhamento comercial.', 'Keeping generated content editable and connecting proposal views with sales tracking.'],
  },
];

export const stack = [
  { title: ['Front-end', 'Front-end'], tools: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: ['Arquitetura', 'Architecture'], tools: ['Micro-frontends', 'Module Federation', 'Single-SPA', 'SSR', 'SSG', 'SPA'] },
  { title: ['Testes e qualidade', 'Testing and quality'], tools: ['Jest', 'React Testing Library', 'Vitest', 'Cypress', 'Playwright', 'Storybook'] },
  { title: ['Estado e interfaces', 'State and UI'], tools: ['Zustand', 'Redux Toolkit', 'Styled Components', 'Tailwind CSS', 'Material UI', 'Ant Design'] },
  { title: ['DevOps e ferramentas', 'DevOps and tooling'], tools: ['Docker', 'Azure DevOps', 'CI/CD', 'Git', 'GitHub', 'Vercel', 'Webpack'] },
];
