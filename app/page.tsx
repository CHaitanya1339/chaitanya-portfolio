import HeaderActions from '../components/HeaderActions';
import { Reveal, RevealGroup } from '../components/Reveal';

const clients = [
  ['HP — Storefront Architecture & Performance', [
    'Re-architected a legacy 3-step Adobe Commerce checkout into a single-step Next.js flow (est. 5–12% conversion uplift).',
    'Migrated PWA storefront routes to Next.js App Router (Server & Client Components) and configured Akamai CDN routing across coexisting platforms.',
    'Split oversized GraphQL queries to stay under Adobe API Mesh’s 2,048-character limit (est. 30–40% payload reduction).',
    'Built HawkSearch autocomplete with React Query (60s stale cache + on-demand refresh), cutting redundant API calls by est. 45% and speeding up lookups by est. 35%.',
    'Standardized data fetching across 3 React modules via shared API utilities and benchmarked Adobe Edge Delivery Services (EDS) vs. Next.js SSR.']],
  ['Internal Client — Private Local RAG Knowledge Assistant ', [
    'Built a privacy-first, air-gapped local RAG assistant powered by Ollama (qwen2.5) for querying internal PDFs with zero external data transfer.',
    'Implemented semantic PDF chunking, bge-m3 embeddings, ChromaDB vector storage, and a top-10 hybrid vector/BM25/fuzzy ranking pipeline returning grounded inline source citations.']],
  ['Exelon — Enterprise Frontend Modernization', [
    'Upgraded a 12-service enterprise Angular application from v14 to v20, adopting Signals, SSR, and hydration.',
    'Built a multi-tenant Contentstack CMS workflow consolidating 4 repositories into 1 shared codebase across 4 operating companies, and delivered 2 modular frontend apps across 6 operating companies in 4 months.']],
  ['Deloitte Internal — Operational Tooling', ['Built Angular and Node.js internal tools for ~5,000 employees, reducing manual workflow turnaround by est. 25–35%.']]
] as const;
const projects = [
  { name: 'Private Local RAG Knowledge Assistant (2026)', description: 'Local-first document intelligence pipeline using semantic PDF chunking, bge-m3, ChromaDB, hybrid vector/BM25/fuzzy top-10 ranking, and Ollama (qwen2.5) with inline citations.', tags: ['Ollama', 'ChromaDB', 'bge-m3', 'RAG', 'BM25'] },
  { name: 'Solar Rooftop Calculator', description: 'Interactive web app modeling rooftop panel placement, sunlight exposure, installation ROI, and breakeven timelines.', tags: ['Angular', 'Google Solar API'] },
  { name: 'Secure Attendance Management System', description: 'Full-stack role-based attendance tracking platform with access control and streamlined reporting.', tags: ['Node.js', 'MongoDB', 'Redis', 'WebSockets', 'JWT'] }
];
const skills = [['Frontend', 'Next.js, React, Angular (v14–20), TypeScript, JavaScript, React Query, SSR'], ['GenAI / RAG', 'RAG Pipelines, ChromaDB, Ollama, bge-m3, Hybrid Search (Vector + BM25)'], ['Backend & APIs', 'Node.js, GraphQL, Spring Boot, Java, REST APIs, DocumentDB'], ['Platforms', 'Adobe Commerce, Akamai CDN, Contentstack CMS, Git']];

export default function Home() {
  return (
    <>
      <header>
        <div className="shell header-inner">
          <a className="brand" href="#top"><span>~/</span>chaitanya</a>
          <nav aria-label="Main navigation">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </nav>
          <HeaderActions />
        </div>
      </header>
      <main className="shell" id="top">
        <section className="hero" aria-labelledby="name">
          <p className="status"><span className="dot" />Hyderabad, IN · Full Stack &amp; Generative AI Engineer</p>
          <h1 id="name">Allamsetti Chaitanya</h1>
          <p className="summary">Full stack engineer with 4+ years of experience building high-conversion Next.js and React storefronts and modernizing enterprise Angular applications. I also engineer privacy-first local RAG assistants that turn internal documents into grounded, actionable answers.</p>
          <div className="links">
            <a className="primary" href="https://drive.google.com/file/d/13L_iAJRNKUhpuBkrDpdpjp1_rex316gM/view?usp=sharing">Resume PDF ↗</a>
            <a href="https://www.linkedin.com/in/chaitanya-allamsetti">LinkedIn ↗</a>
            <a href="https://github.com/Chaitanya1339">GitHub ↗</a>
            <a href="mailto:a65.chaitanya@gmail.com">Email ↗</a>
          </div>
        </section>

        <RevealGroup>
          <section id="experience">
            <Reveal as="h2">Experience</Reveal>
            <article>
              <Reveal as="h3" step={1}>Software Engineer (DC Analyst) · Deloitte USI</Reveal>
              <Reveal as="p" className="meta" step={2}>Aug 2023 – Present · Hyderabad</Reveal>
              {clients.map(([name, bullets], index) => (
                <Reveal as="div" className="client" key={name} step={index + 1}>
                  <h4>{name}</h4>
                  <ul>{bullets.map(b => <li key={b}>{b}</li>)}</ul>
                </Reveal>
              ))}
            </article>
            <Reveal as="article" className="job" step={1}>
              <h3>Software Engineer · Virtusa</h3>
              <p className="meta">Oct 2022 – Jul 2023 · Hyderabad</p>
              <ul>
                <li>Built responsive React frontend modules and workout tracking views for a fitness application in a 6-person Agile team.</li>
                <li>Designed and implemented Spring Boot REST APIs covering 8 core domain entities.</li>
              </ul>
            </Reveal>
          </section>

          <section id="projects">
            <Reveal as="h2">Projects</Reveal>
            <div className="projects">
              {projects.map((project, index) => (
                <Reveal as="article" className="project" key={project.name} step={index + 1}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="tags" aria-label="Technology stack">
                    {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="skills">
            <Reveal as="h2">Technical Stack</Reveal>
            <Reveal as="table" step={1}>
              <thead><tr><th scope="col">Category</th><th scope="col">Skills</th></tr></thead>
              <tbody>
                {skills.map(([category, items]) => (
                  <tr key={category}><th scope="row">{category}</th><td>{items}</td></tr>
                ))}
              </tbody>
            </Reveal>
          </section>

          <section id="credentials">
            <Reveal as="h2">Recognition &amp; Credentials</Reveal>
            <Reveal as="dl" step={1}>
              <dt>Deloitte Ideation PitchFest Winner</dt>
              <dd>Won in a 2-member team against 20+ teams; advanced prototype to a live client engagement within 3 months.</dd>
              <dt>Certifications</dt>
              <dd>Claude Code in Action (Anthropic) · Oracle Certified Junior Associate — Java SE 8 (Oracle).</dd>
              <dt>Education</dt>
              <dd>B.Tech in Information Technology, ANITS Visakhapatnam (2019–2023 · GPA 8.92/10).</dd>
            </Reveal>
          </section>
        </RevealGroup>
      </main>
      <footer className="shell">© {new Date().getFullYear()} Allamsetti Chaitanya · Hyderabad, IN</footer>
    </>
  );
}
