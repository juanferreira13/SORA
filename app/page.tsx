import ContactForm from "@/components/ContactForm";
import SiteBehavior from "@/components/SiteBehavior";

const services = [
  {
    title: "UX/UI Design",
    desc: "Digital interfaces, user experiences, prototypes and design systems.",
    detail:
      "Pesquisa, arquitetura de informação, fluxos, protótipos e sistemas de design que mantêm a interface consistente.",
    glyph: "square",
  },
  {
    title: "Web Development",
    desc: "Institutional websites, landing pages and digital platforms.",
    detail:
      "Sites institucionais, landing pages e plataformas digitais, com foco em clareza, desempenho e acessibilidade.",
    glyph: "circle",
  },
  {
    title: "Digital Solutions",
    desc: "Custom systems, ERP, dashboards, internal tools and integrations.",
    detail:
      "Sistemas sob medida, ERP, dashboards, ferramentas internas e integrações entre sistemas existentes.",
    glyph: "bars",
  },
  {
    title: "Automation & Technology",
    desc: "APIs, process automation and technology-driven optimization.",
    detail:
      "APIs, automação de processos e otimização de operações com tecnologia, sempre ligada a um problema real.",
    glyph: "diagonal",
  },
];

const steps = [
  { title: "Discover", desc: "Understand the business and its challenges." },
  { title: "Define", desc: "Establish strategy, scope and direction." },
  { title: "Design", desc: "Create the experience and visual language." },
  { title: "Develop", desc: "Transform concepts into functional solutions." },
  { title: "Evolve", desc: "Improve, optimize and scale." },
];

const reasons = [
  { title: "Purposeful Design", desc: "Cada decisão visual possui uma função." },
  { title: "Business Perspective", desc: "Entendemos que tecnologia precisa resolver problemas reais." },
  { title: "Technical Execution", desc: "Do conceito à implementação." },
  { title: "Connected Thinking", desc: "Design, desenvolvimento e estratégia trabalhando juntos." },
];

const faqs = [
  {
    q: "What kind of projects does SORA develop?",
    a: "Sites institucionais, landing pages, plataformas digitais, sistemas, dashboards, automações e integrações.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Sim. Atendemos empreendedores, pequenas empresas e empresas estabelecidas.",
  },
  {
    q: "Can you develop custom systems?",
    a: "Sim. Desenvolvemos sistemas e aplicações sob medida, a partir do problema do negócio.",
  },
  {
    q: "Do you redesign existing websites?",
    a: null,
  },
  {
    q: "How does a project begin?",
    a: "Começa com uma conversa para entender o negócio, os desafios e o escopo. Depois seguimos pelas etapas Discover, Define, Design, Develop e Evolve.",
  },
  {
    q: "How much does a project cost?",
    a: "Cada projeto é orçado depois que entendemos o escopo.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      {/* Topbar e menu mobile */}
      <header className="topbar" id="topbar">
        <span className="label topbar-name">SORA® — Digital Experience Studio</span>
        <a className="brand" href="#" aria-label="SORA, início">
          <img src="/assets/sora-logo.svg" alt="SORA®" width={41} height={50} />
        </a>
        <div className="right">
          <nav aria-label="Principal">
            <a href="#trabalhos">Work</a>
            <a href="#servicos">Services</a>
            <a href="#manifesto">About</a>
            <a href="#contato">Contact</a>
          </nav>
          <a className="btn btn-ghost talk" href="#contato">
            Let&apos;s talk
          </a>
          <button className="menu-open" id="menuOpen" aria-expanded="false" aria-controls="menu">
            Menu
          </button>
        </div>
      </header>

      <nav className="menu" id="menu" aria-label="Menu">
        <a href="#trabalhos">Work</a>
        <a href="#servicos">Services</a>
        <a href="#manifesto">About</a>
        <a href="#contato">Contact</a>
      </nav>

      <div className="progress" id="progress" aria-hidden="true" />
      <div className="cursor" id="cursor" aria-hidden="true" />

      <main id="conteudo">
        {/* 01 — Hero */}
        <section className="hero" data-tone="dark" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true">
            <img src="/assets/sora-sky-reference.png" alt="" />
          </div>
          <span className="hero-mark" aria-hidden="true">
            空
          </span>
          <div className="hero-content">
            <h1 id="hero-title">
              <span>Seek order.</span>
              <span>Resist anything.</span>
            </h1>
            <div className="hero-sub">
              <div>
                <p className="lead">We design what moves businesses forward.</p>
                <p>Digital experiences, intelligent systems and technology built around your business.</p>
              </div>
              <div className="ctas">
                <a className="btn btn-primary" href="#contato">
                  Start a project
                </a>
                <a className="btn btn-ghost" href="#trabalhos">
                  Explore our work
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — Manifesto */}
        <section className="manifesto" id="manifesto" data-tone="light" aria-labelledby="manifesto-title">
          <div className="manifesto-grid">
            <h2 id="manifesto-title" className="reveal">
              The world doesn&apos;t need more of the same.
            </h2>
            <div className="body reveal">
              <p className="lead">Businesses don&apos;t need more noise. They need clarity.</p>
              <p className="lead">Websites that communicate.</p>
              <p className="lead">Systems that simplify.</p>
              <p className="lead">Technology that creates possibilities.</p>
              <p>
                We believe good design is more than appearance. It is structure, intention and function.
                We turn challenges into experiences and ideas into products.
              </p>
            </div>
          </div>
        </section>

        {/* 03 — Rotas comerciais */}
        <section data-tone="dark" aria-label="Escolha seu caminho">
          <div className="routes">
            <a className="route reveal" href="#contato">
              <p className="label">Rota 01</p>
              <h3>I need a website</h3>
              <p>Para site institucional, landing page, plataforma ou presença digital.</p>
            </a>
            <a className="route reveal" href="#contato">
              <p className="label">Rota 02</p>
              <h3>I need a solution</h3>
              <p>Para sistemas, dashboards, automações, integrações ou ferramentas internas.</p>
            </a>
          </div>
        </section>

        {/* 04 — Serviços */}
        <section className="services" id="servicos" data-tone="dark" aria-labelledby="services-title">
          <div className="services-head reveal">
            <p className="label">Services</p>
            <h2 id="services-title">Think. Design. Build.</h2>
          </div>
          {services.map((s) => (
            <article className="service reveal" key={s.title}>
              <div className="service-title">
                <span className={`glyph ${s.glyph}`} aria-hidden="true" />
                <h3>{s.title}</h3>
              </div>
              <p className="desc">{s.desc}</p>
              <details>
                <summary>Saiba mais</summary>
                <p>{s.detail}</p>
              </details>
            </article>
          ))}
        </section>

        {/* 05 — Trabalhos */}
        <section className="work" id="trabalhos" data-tone="light" aria-labelledby="work-title">
          <div className="process-head reveal" style={{ marginBottom: 0 }}>
            <p className="label">Selected work</p>
            <h2 id="work-title">Selected work. Built with purpose.</h2>
          </div>
          <div className="work-grid">
            <article className="case reveal">
              <div className="mock" role="img" aria-label="Mockup NordGas (pendente)">
                Mockup NordGas — pendente
              </div>
              <div className="tags">
                <span>ERP</span>
                <span>UX/UI</span>
                <span>Web development</span>
              </div>
              <h3>NordGas</h3>
              <p>
                Sistema de gestão para revenda de GLP, incluindo controle de estoque, movimentações e
                funcionalidades administrativas.
              </p>
            </article>
            <article className="case reveal">
              <div className="mock" role="img" aria-label="Mockup PJC (pendente)">
                Mockup PJC — pendente
              </div>
              <div className="tags">
                <span>Dashboards</span>
                <span>Data</span>
                <span>Development</span>
              </div>
              <h3>PJC — Business Intelligence</h3>
              <p>
                Projeto de visualização de dados, indicadores e dashboards para apoiar processos de análise
                e gestão.
              </p>
            </article>
            <article className="case case-reserved reveal" aria-label="Espaço reservado para novo projeto">
              Espaço reservado para o próximo projeto
            </article>
          </div>
        </section>

        {/* 06 — Processo */}
        <section className="process" data-tone="dark" aria-labelledby="process-title">
          <div className="process-head reveal">
            <p className="label">Process</p>
            <h2 id="process-title">From complexity to clarity.</h2>
          </div>
          <ol className="process-steps">
            {steps.map((step, i) => (
              <li className="step reveal" key={step.title}>
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 07 — Por que SORA */}
        <section data-tone="light" aria-labelledby="why-title">
          <div className="process-head reveal" style={{ marginBottom: 0 }}>
            <p className="label">Why SORA</p>
            <h2 id="why-title">Design with intention. Technology with purpose.</h2>
          </div>
          <div className="why-grid">
            {reasons.map((r) => (
              <div className="why-item reveal" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 08 — FAQ */}
        <section data-tone="dark" aria-labelledby="faq-title">
          <div className="process-head reveal" style={{ marginBottom: 0 }}>
            <p className="label">FAQ</p>
            <h2 id="faq-title">Perguntas frequentes</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="reveal" key={f.q}>
                <summary>{f.q}</summary>
                {f.a ? (
                  <p>{f.a}</p>
                ) : (
                  <p className="pending">Resposta a confirmar pela SORA.</p>
                )}
              </details>
            ))}
          </div>
        </section>

        {/* 09 — Contato */}
        <section className="contact" id="contato" data-tone="dark" aria-labelledby="contact-title">
          <h2 id="contact-title" className="reveal">
            Let&apos;s build what&apos;s next.
          </h2>
          <div className="contact-grid">
            <div className="contact-info reveal">
              <p>Have a challenge in mind? Let&apos;s turn it into something meaningful.</p>
              <div className="direct">
                <p className="label">Contato direto</p>
                <p className="pending">E-mail a definir</p>
                <p className="pending">WhatsApp a definir</p>
              </div>
            </div>
            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 SORA® — Digital Experience Studio</span>
        <nav aria-label="Rodapé">
          <a href="#trabalhos">Work</a>
          <a href="#servicos">Services</a>
          <a href="#manifesto">About</a>
          <a href="#contato">Contact</a>
        </nav>
      </footer>

      <SiteBehavior />
    </>
  );
}
