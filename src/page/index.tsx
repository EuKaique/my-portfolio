import { useEffect, useState } from 'react';
import { FiArrowDown, FiArrowUpRight, FiDownload, FiMoon, FiSun } from 'react-icons/fi';
import { experience, projects, stack } from './content';
import './portfolio.css';

const resume = process.env.PUBLIC_URL + '/curriculo-kaique-oliveira-santos.pdf';

export function Page() {
  const [english, setEnglish] = useState(() => new URLSearchParams(window.location.search).get('lang') === 'en');
  const [light, setLight] = useState(() => localStorage.getItem('portfolio-theme') === 'light');
  const language = english ? 1 : 0;
  const t = (pt: string, en: string) => english ? en : pt;

  useEffect(() => {
    document.documentElement.lang = english ? 'en' : 'pt-BR';
    document.title = 'Kaique Oliveira Santos | ' + (english ? 'Front-end Developer' : 'Desenvolvedor Front-end');
  }, [english]);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', light ? 'light' : 'dark');
  }, [light]);

  function changeLanguage() {
    const url = new URL(window.location.href);
    if (english) url.searchParams.delete('lang');
    else url.searchParams.set('lang', 'en');
    window.history.replaceState(null, '', url);
    setEnglish(!english);
  }

  const resumeLink = <a className="button" href={resume} download>{t('Baixar currículo', 'Download résumé (PT)')} <FiDownload aria-hidden="true" /></a>;

  return (
    <>
      <a className="skip" href="#conteudo">{t('Pular para o conteúdo', 'Skip to content')}</a>
      <header id="inicio">
        <div className="wrap header-inner">
          <a className="profile-link" href="#inicio" aria-label={t('Kaique Oliveira Santos, início', 'Kaique Oliveira Santos, home')}>
            <img src={process.env.PUBLIC_URL + '/perfil-sem-fundo.png'} alt="" width="46" height="46" />
          </a>
          <nav aria-label={t('Navegação principal', 'Main navigation')}>
            <a href="#sobre">{t('Sobre', 'About')}</a>
            <a href="#experiencia">{t('Experiência', 'Experience')}</a>
            <a href="#projetos">{t('Projetos', 'Projects')}</a>
          </nav>
          <div className="controls">
            <button type="button" onClick={changeLanguage} lang={t('en', 'pt-BR')} aria-label={t('View in English', 'Ver em português')}>{t('EN', 'PT')}</button>
            <button type="button" onClick={() => setLight(!light)} aria-label={light ? t('Ativar tema escuro', 'Use dark theme') : t('Ativar tema claro', 'Use light theme')}>
              {light ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1} className="wrap">
        <section className="hero" aria-labelledby="name">
          <div>
            <p className="eyebrow">{t('Desenvolvedor front-end', 'Front-end developer')}</p>
            <h1 id="name">Kaique Oliveira<br /> Santos<span>.</span></h1>
            <p className="lead">{t('Construo aplicações web modernas, escaláveis e confiáveis.', 'I build modern, scalable and reliable web applications.')}</p>
            <p>{t('React, Next.js, TypeScript e arquitetura de micro-frontends.', 'React, Next.js, TypeScript and micro-frontend architecture.')}</p>
            <div className="actions">
              <a className="button primary" href="#projetos">{t('Conheça meus projetos', 'Explore my projects')} <FiArrowDown aria-hidden="true" /></a>
              {resumeLink}
            </div>
          </div>
          <figure className="architecture">
            <figcaption>{t('Arquitetura de micro-frontends', 'Micro-frontend architecture')}</figcaption>
            <div className="host">{t('Aplicação host', 'Host application')}</div>
            <div className="branch" aria-hidden="true" />
            <ul>{['A', 'B', 'C'].map(module => <li key={module}>{t('Módulo', 'Module')} {module}</li>)}</ul>
          </figure>
        </section>
        <dl className="stats">
          <div><dt>{t('Início da carreira', 'Career start')}</dt><dd>2021</dd></div>
          <div><dt>{t('Empresas', 'Companies')}</dt><dd>{experience.length}</dd></div>
          <div><dt>{t('Projetos na galeria', 'Projects in the gallery')}</dt><dd>11</dd></div>
        </dl>

        <section className="section split" id="sobre">
          <h2>{t('Sobre mim', 'About me')}</h2>
          <div>
            <p>{t('Comecei minha trajetória profissional em 2021. Trabalho com React, Next.js e TypeScript em aplicações corporativas, com foco em micro-frontends, integração de APIs, testes automatizados e interfaces reutilizáveis.', 'I started my professional career in 2021. I work with React, Next.js and TypeScript on enterprise applications, focusing on micro-frontends, API integrations, automated tests and reusable interfaces.')}</p>
            <p>{t('Na BASF, contribuo para a evolução de aplicações digitais. Também desenvolvo produtos SaaS e ferramentas para empresas e desenvolvedores.', 'At BASF, I help evolve digital applications. I also build SaaS products and tools for businesses and developers.')}</p>
          </div>
        </section>

        <section className="section" id="experiencia">
          <h2>{t('Experiência profissional', 'Professional experience')}</h2>
          {experience.map(job => (
            <article className="job split" key={job.company}>
              <div><h3>{job.company}</h3><p className="period">{job.period[language]}</p></div>
              <div><h4>{job.role[language]}</h4><ul>{job.details.map(detail => <li key={detail[0]}>{detail[language]}</li>)}</ul></div>
            </article>
          ))}
        </section>

        <section className="section" id="projetos">
          <div className="section-heading">
            <h2>{t('Projetos em destaque', 'Selected projects')}</h2>
            <a className="text-link" href="https://my-projects-psi-black.vercel.app">{t('Ver galeria completa', 'View full gallery')} <FiArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="projects">
            {projects.map(project => (
              <article className="project" id={project.id} key={project.id}>
                <p className="eyebrow">{project.category[language]}</p>
                <h3>{project.name}</h3>
                <p>{project.problem[language]}</p>
                <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                <details>
                  <summary>{t('Estudo de caso', 'Case study')} <span className="sr-only">{project.name}</span></summary>
                  <h4>{t('Abordagem', 'Approach')}</h4><p>{project.approach[language]}</p>
                  <h4>{t('Desafio técnico', 'Technical challenge')}</h4><p>{project.challenge[language]}</p>
                </details>
                <a className="text-link" href={project.href}>
                  {t('Acessar', 'Open')} {project.name} <FiArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="stack">
          <h2>{t('Stack tecnológica', 'Technology stack')}</h2>
          <div className="stack">{stack.map(group => <article key={group.title[0]}><h3>{group.title[language]}</h3><ul className="tags">{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></article>)}</div>
        </section>

        <section className="section split" id="formacao">
          <h2>{t('Formação acadêmica', 'Education')}</h2>
          <div><h3>{t('Ciência da Computação', 'Computer Science')}</h3><p>Universidade Paulista (UNIP) · 2014–2017</p></div>
        </section>

        <section className="section contact" id="contato">
          <h2>{t('Vamos conversar?', 'Let’s talk')}</h2>
          <a className="text-link email" href="mailto:kaiqueols75@gmail.com">kaiqueols75@gmail.com <FiArrowUpRight aria-hidden="true" /></a>
          <div className="actions">
            <a className="button" href="https://www.linkedin.com/in/kaique-oliveira-santos-0806a6a3/">LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
            <a className="button" href="https://github.com/EuKaique">GitHub <FiArrowUpRight aria-hidden="true" /></a>
            {resumeLink}
          </div>
        </section>
      </main>
      <footer className="wrap footer"><span>Kaique Oliveira Santos</span><a href="#inicio">{t('Voltar ao topo', 'Back to top')} ↑</a></footer>
    </>
  );
}
