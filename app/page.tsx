import ContactForm from "@/components/ContactForm";
import SiteBehavior from "@/components/SiteBehavior";

const clients = [
  { name: "Super Sam", file: "super-sam.png" },
  { name: "PHC Locações", file: "phc-locacoes.png" },
  { name: "Grupo Support", file: "grupo-support.png" },
  { name: "StepPhysio", file: "stepphysio.png" },
  { name: "ABLB", file: "ablb.png" },
  { name: "Grupo RJC", file: "grupo-rjc.png" },
];

const services = [
  {
    title: "UX/UI Design",
    desc: "Digital interfaces, user experiences, prototypes and design systems.",
    plate: "grid",
  },
  {
    title: "Web Development",
    desc: "Institutional websites, landing pages and digital platforms.",
    plate: "orbit",
  },
  {
    title: "Digital Solutions",
    desc: "Custom systems, ERP, dashboards, internal tools and integrations.",
    plate: "bars",
  },
  {
    title: "Automation & Technology",
    desc: "APIs, process automation and technology-driven optimization.",
    plate: "line",
  },
];

const steps = [
  { title: "Discover", desc: "Understand the business and its challenges." },
  { title: "Define", desc: "Establish strategy, scope and direction." },
  { title: "Design", desc: "Create the experience and visual language." },
  { title: "Develop", desc: "Transform concepts into functional solutions." },
  { title: "Evolve", desc: "Improve, optimize and scale." },
];

// Pontos do processo em um viewBox 1000×400 (y cresce para baixo).
const nodes = [
  { x: 0, y: 340 },
  { x: 250, y: 280 },
  { x: 500, y: 200 },
  { x: 750, y: 120 },
  { x: 1000, y: 40 },
];

// Curva que passa pelos nós com tangente horizontal em cada um.
function curvePath() {
  let d = `M${nodes[0].x} ${nodes[0].y}`;
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    const mid = (b.x - a.x) / 2;
    d += ` C${a.x + mid} ${a.y} ${b.x - mid} ${b.y} ${b.x} ${b.y}`;
  }
  return d;
}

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

      <header className="topbar" id="topbar">
        <a className="brand" href="#" aria-label="SORA, início">
          <img src="/assets/sora-logo.svg" alt="SORA®" width={41} height={50} />
        </a>
        <nav aria-label="Principal">
          <a href="#trabalhos">Work</a>
          <a href="#servicos">Services</a>
          <a href="#manifesto">About</a>
          <a href="#contato">Contact</a>
        </nav>
        <a className="talk" href="#contato">
          Let&apos;s talk
        </a>
        <button className="menu-open" id="menuOpen" aria-expanded="false" aria-controls="menu">
          Menu
        </button>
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
        {/* Hero */}
        <section className="hero" data-tone="dark" aria-labelledby="hero-title">
          <picture className="hero-bg" aria-hidden="true">
            <source media="(max-width: 760px)" srcSet="/assets/hero-mobile.webp" />
            <img src="/assets/hero-desktop.webp" alt="" />
          </picture>
          <span className="hero-mark" aria-hidden="true">
            空
          </span>
          <div className="hero-content">
            <h1 id="hero-title">
              <span className="l1">Seek order.</span>
              <span className="l2">Resist</span>
              <span className="l3">anything.</span>
            </h1>
            <div className="hero-foot">
              <div className="hero-copy">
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
          <span className="horizon" aria-hidden="true" />
        </section>

        {/* Manifesto */}
        <section className="manifesto" id="manifesto" data-tone="light" aria-labelledby="manifesto-title">
          <h2 id="manifesto-title" className="m-title reveal">
            The world doesn&apos;t need more of the same.
          </h2>
          <div className="m-lines">
            <p className="m-a reveal">Businesses don&apos;t need more noise.</p>
            <p className="m-b reveal">They need clarity.</p>
            <p className="m-c reveal">Websites that communicate.</p>
            <p className="m-d reveal">Systems that simplify.</p>
            <p className="m-e reveal">Technology that creates possibilities.</p>
          </div>
          <p className="m-close reveal">
            We believe good design is more than appearance. It is structure, intention and function. We turn
            challenges into experiences and ideas into products.
          </p>
          <span className="horizon" aria-hidden="true" />
        </section>

        {/* Rotas */}
        <section className="routes-section" data-tone="dark" aria-label="Escolha seu caminho">
          <a className="route reveal" href="#contato">
            <span className="route-kicker">I need a</span>
            <span className="route-word">Website</span>
            <span className="route-text">Site institucional, landing page, plataforma ou presença digital.</span>
          </a>
          <a className="route reveal" href="#contato">
            <span className="route-kicker">I need a</span>
            <span className="route-word">Solution</span>
            <span className="route-text">Sistemas, dashboards, automações, integrações ou ferramentas internas.</span>
          </a>
        </section>

        {/* Serviços */}
        <section className="services" id="servicos" data-tone="dark" aria-labelledby="services-title">
          <h2 id="services-title" className="sr-only">
            Services
          </h2>
          <p className="services-intro reveal">Think. Design. Build.</p>
          {services.map((s) => (
            <article className="service reveal" key={s.title}>
              <div className="service-name">
                <h3>{s.title}</h3>
              </div>
              <p className="service-desc">{s.desc}</p>
              <div className={`plate plate-${s.plate}`} aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </article>
          ))}
        </section>

        {/* Trabalhos e parceiros */}
        <section className="work" id="trabalhos" data-tone="light" aria-labelledby="work-title">
          <div className="work-head reveal">
            <p className="label">Selected work</p>
            <h2 id="work-title">Built with purpose.</h2>
            <p>Empresas com quem trabalhamos em UX/UI, sites, sistemas e dashboards.</p>
          </div>
          <ul className="clients">
            {clients.map((c, i) => (
              <li className="client reveal" key={c.name}>
                <span className="client-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <img src={`/assets/clients/${c.file}`} alt={c.name} />
              </li>
            ))}
          </ul>
        </section>

        {/* Processo */}
        <section className="process" data-tone="dark" aria-labelledby="process-title">
          <div className="process-head reveal">
            <p className="label">Process</p>
            <h2 id="process-title">From complexity to clarity.</h2>
          </div>
          <div className="process-stage">
            <svg className="curve" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
              <path className="curve-track" d={curvePath()} pathLength={1} vectorEffect="non-scaling-stroke" />
              <path className="curve-fill" d={curvePath()} pathLength={1} vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="steps">
              {steps.map((step, i) => (
                <li
                  className="step"
                  key={step.title}
                  style={{ left: `${nodes[i].x / 10}%`, top: `${nodes[i].y / 4}%` }}
                >
                  <span className="dot" aria-hidden="true" />
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Por que SORA */}
        <section className="why" data-tone="light" aria-labelledby="why-title">
          <h2 id="why-title" className="reveal">
            Design with intention. Technology with purpose.
          </h2>
          <div className="why-grid">
            {reasons.map((r) => (
              <div className="why-item reveal" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" data-tone="dark" aria-labelledby="faq-title">
          <h2 id="faq-title" className="reveal">
            Perguntas frequentes
          </h2>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="reveal" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contato */}
        <section className="contact" id="contato" data-tone="dark" aria-labelledby="contact-title">
          <h2 id="contact-title" className="reveal">
            Let&apos;s build what&apos;s next.
          </h2>
          <p className="contact-lead reveal">
            Have a challenge in mind? Let&apos;s turn it into something meaningful.
          </p>
          <div className="reveal">
            <ContactForm />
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
