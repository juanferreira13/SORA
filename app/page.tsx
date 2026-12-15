import type { CSSProperties } from "react";
import SiteBehavior from "@/components/SiteBehavior";

const RED: CSSProperties = { color: "var(--red)" };
const WHITE: CSSProperties = { color: "white" };
const GREY: CSSProperties = { color: "#aaa" };
const TOP_GAP: CSSProperties = { marginTop: 8 };

export default function Home() {
  return (
    <>
      <div className="progress" id="progress" aria-hidden="true" />
      <div className="cursor-dot" id="cursor" aria-hidden="true" />

      <div className="topbar">
        <a className="brand" href="#top" aria-label="SORA, início">
          S O R A<span>®</span>
        </a>
        <button className="menu-trigger" id="menuOpen" aria-label="Abrir menu" aria-controls="menu" aria-expanded="false">
          MENU <i />
        </button>
      </div>

      <nav className="menu" id="menu" aria-label="Navegação principal">
        <div className="menu-info">
          <div className="kanji">空</div>
          <p>
            Estúdio digital independente. Transformamos ideias em experiências digitais relevantes, com clareza, intenção
            e um pouco de resistência.
          </p>
          <small>© SORA® — SEEK ORDER, RESIST ANYTHING.</small>
        </div>
        <div className="menu-links">
          <a href="#top">
            <span className="jp">空</span>
            <small>INÍCIO</small>
            <b>01</b>
          </a>
          <a href="#work">
            <span className="jp">空</span>
            <small>PROJETOS</small>
            <b>02</b>
          </a>
          <a href="#studio">
            <span className="jp">空</span>
            <small>ESTÚDIO</small>
            <b>03</b>
          </a>
          <a href="#faq">
            <span className="jp">空</span>
            <small>DÚVIDAS</small>
            <b>04</b>
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="grid" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <header className="hero-top reveal">
          <div>
            <div className="brand">
              S O R A<span style={RED}>®</span>
            </div>
            <div className="micro">Digital design studio</div>
          </div>
          <nav className="nav" aria-label="Atalhos">
            <a href="#work">PROJETOS</a>
            <a href="#studio">ESTÚDIO</a>
            <a href="#faq">DÚVIDAS</a>
            <a href="#contact">CONTATO</a>
          </nav>
          <div className="field micro">
            <span className="redtag">SORA®</span>
            <br />
            Estúdio digital
            <br />
            Brasil · Remoto
          </div>
        </header>

        <main className="hero-main">
          <div className="copy">
            <div className="eyebrow reveal">Design with intention. Build with purpose.</div>
            <h1 className="reveal">
              <span>WE BUILD</span>
              <span>DIGITAL</span>
              <span className="last">
                EXPERIENCES<span className="period" />
              </span>
            </h1>
            <p className="sub reveal">Transformamos ideias complexas em produtos digitais, interfaces e experiências claras.</p>
          </div>
          <aside className="side reveal">
            <span className="kanji">空</span>
            <span>Seek order / resist anything</span>
          </aside>
        </main>

        <footer className="hero-bottom reveal">
          <div className="micro">
            <span className="accent">DISCIPLINE</span>
            <strong>UX/UI DESIGN · DIGITAL PRODUCTS · DEVELOPMENT</strong>
          </div>
          <div className="micro">
            <span className="accent">MANIFESTO</span>
            <strong>SEEK ORDER, RESIST ANYTHING.</strong>
          </div>
          <div className="micro right">
            <a className="scroll-cue" href="#work">
              <span>Role para explorar</span>
              <i aria-hidden="true" />
            </a>
          </div>
        </footer>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          SORA® — SEEK ORDER, RESIST ANYTHING <span>✳</span> DIGITAL EXPERIENCES BUILT WITH PURPOSE <span>✳</span> SORA® —
          SEEK ORDER, RESIST ANYTHING <span>✳</span> DIGITAL EXPERIENCES BUILT WITH PURPOSE <span>✳</span>
        </div>
      </div>

      {/* ───────────── Projetos ───────────── */}
      <section className="section work" id="work">
        <div className="section-head">
          <div className="section-label">
            <em>02 /</em> Selected work
          </div>
          <div className="section-note">
            A selection of systems, interfaces and digital experiences shaped around real business needs.
          </div>
        </div>
        <h2 className="section-title reveal">
          SELECTED
          <br />
          <span className="outline">WORK.</span>
        </h2>

        <div className="project-list">
          <a className="project reveal" href="#case-super">
            <div className="project-num">01</div>
            <h3>
              SUPER SAM
              <br />
              BI
            </h3>
            <p>Dashboard financeiro e conciliação bancária para transformar dados complexos em uma visão operacional clara.</p>
            <div className="project-meta">
              <span>CONCEITO VISUAL</span>
              <br />
              UX/UI · DASHBOARDS <b className="project-arrow">↗</b>
            </div>
          </a>
          <a className="project reveal" href="#case-nordgas">
            <div className="project-num">02</div>
            <h3>NORDGAS</h3>
            <p>Conceito de ERP para revendas de GLP, conectando estoque, vendas, entregas e gestão financeira.</p>
            <div className="project-meta">
              <span>PROTÓTIPO</span>
              <br />
              PRODUTO · SISTEMAS <b className="project-arrow">↗</b>
            </div>
          </a>
          <a className="project reveal" href="#case-support">
            <div className="project-num">03</div>
            <h3>
              GRUPO
              <br />
              SUPPORT
            </h3>
            <p>Integração SIGA × SGA para conectar dados operacionais e organizar fluxos de trabalho.</p>
            <div className="project-meta">
              <span>CONCEITO VISUAL</span>
              <br />
              INTEGRAÇÃO · UX <b className="project-arrow">↗</b>
            </div>
          </a>
          <a className="project reveal" href="#case-ablb">
            <div className="project-num">04</div>
            <h3>ABLB</h3>
            <p>Redesign da experiência digital com foco em arquitetura da informação, identidade e interface responsiva.</p>
            <div className="project-meta">
              <span>CONCEITO VISUAL</span>
              <br />
              EXPERIÊNCIA · UI <b className="project-arrow">↗</b>
            </div>
          </a>
        </div>

        <div className="case-strip">
          <article className="case-card reveal" id="case-super">
            <div className="card-top">
              <span>01 — DASHBOARD FINANCEIRO</span>
              <span>CONCEITO VISUAL</span>
            </div>
            <div className="mock-ui">
              <div>
                <div className="block red">
                  <small style={WHITE}>FINANCIAL OVERVIEW</small>
                  <h2 style={{ font: "30px Anton", margin: "8px 0", color: "white" }}>DRE / BI</h2>
                </div>
                <div className="block" style={TOP_GAP}>
                  <small>BANK TRANSACTIONS</small>
                  <div className="bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div>
                <div className="block">
                  <small>ACCOUNTS</small>
                  <h2 style={{ font: "28px Anton", margin: "8px 0" }}>OFX</h2>
                </div>
                <div className="block" style={TOP_GAP}>
                  <small>RECONCILIATION</small>
                  <h2 style={{ font: "24px Anton", margin: "8px 0", color: "#aaa" }}>MATCH</h2>
                </div>
              </div>
            </div>
            <div>
              <h3>SUPER SAM BI</h3>
              <small>FINANCIAL DATA, MADE CLEAR.</small>
            </div>
          </article>

          <article className="case-card reveal" id="case-nordgas">
            <div className="card-top">
              <span>02 — ERP PARA GLP</span>
              <span>PROTÓTIPO CONCEITUAL</span>
            </div>
            <div className="mock-ui">
              <div>
                <div className="block">
                  <small>INVENTORY CONTROL</small>
                  <h2 style={{ font: "30px Anton", margin: "8px 0" }}>GLP</h2>
                </div>
                <div className="block red" style={TOP_GAP}>
                  <small style={WHITE}>SALES &amp; DELIVERIES</small>
                  <h2 style={{ font: "28px Anton", margin: "8px 0", color: "white" }}>ERP</h2>
                </div>
              </div>
              <div>
                <div className="block">
                  <small>STOCK FLOW</small>
                  <h2 style={{ font: "28px Anton", margin: "8px 0" }}>FULL / EMPTY</h2>
                </div>
                <div className="block" style={TOP_GAP}>
                  <small>FINANCIAL</small>
                  <div className="bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3>NORDGAS</h3>
              <small>ONE SYSTEM. EVERY OPERATION.</small>
            </div>
          </article>

          <article className="case-card reveal" id="case-support">
            <div className="card-top">
              <span>03 — SIGA × SGA</span>
              <span>CONCEITO VISUAL</span>
            </div>
            <div className="mock-ui">
              <div>
                <div className="block red">
                  <small style={WHITE}>CONNECTED SYSTEMS</small>
                  <h2 style={{ font: "30px Anton", margin: "8px 0", color: "white" }}>SIGA ↔ SGA</h2>
                </div>
                <div className="block" style={TOP_GAP}>
                  <small>EVENTS / CLAIMS</small>
                  <h2 style={{ font: "25px Anton", margin: "8px 0" }}>SYNC FLOW</h2>
                </div>
              </div>
              <div>
                <div className="block">
                  <small>DATA OUTPUT</small>
                  <h2 style={{ font: "27px Anton", margin: "8px 0" }}>SHEETS</h2>
                </div>
                <div className="block" style={TOP_GAP}>
                  <small>PROCESS</small>
                  <div className="bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3>GRUPO SUPPORT</h3>
              <small>BRINGING OPERATIONAL DATA TOGETHER.</small>
            </div>
          </article>

          <article className="case-card reveal" id="case-ablb">
            <div className="card-top">
              <span>04 — REDESIGN DIGITAL</span>
              <span>CONCEITO VISUAL</span>
            </div>
            <div className="mock-ui">
              <div>
                <div className="block">
                  <small>INFORMATION ARCHITECTURE</small>
                  <h2 style={{ font: "29px Anton", margin: "8px 0" }}>CONTENT</h2>
                </div>
                <div className="block red" style={TOP_GAP}>
                  <small style={WHITE}>VISUAL DIRECTION</small>
                  <h2 style={{ font: "26px Anton", margin: "8px 0", color: "white" }}>ABLB</h2>
                </div>
              </div>
              <div>
                <div className="block">
                  <small>EXPERIENCE</small>
                  <h2 style={{ font: "27px Anton", margin: "8px 0" }}>RESPONSIVE</h2>
                </div>
                <div className="block" style={TOP_GAP}>
                  <small>INTERFACE</small>
                  <div className="bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3>ABLB</h3>
              <small>A CLEARER DIGITAL PRESENCE.</small>
            </div>
          </article>
        </div>

        <div className="section-label" style={{ marginTop: 26, color: "#aaa" }}>
          As apresentações visuais são conceituais; não representam capturas de produtos em produção.
        </div>
      </section>

      {/* ───────────── Dúvidas ───────────── */}
      <section className="section faq" id="faq">
        <div className="section-head">
          <div className="section-label">
            <em>03 /</em> Perguntas frequentes
          </div>
          <div className="section-note">Informações diretas para dar forma ao próximo projeto.</div>
        </div>
        <div className="faq-grid">
          <div>
            <h2 className="section-title reveal">
              DÚVIDAS
              <br />
              <span className="outline">COMUNS.</span>
            </h2>
            <p className="faq-intro reveal">Da primeira conversa à entrega: veja como a SORA pode ajudar.</p>
          </div>
          <div className="faq-list reveal">
            <details className="faq-item">
              <summary>O que a SORA faz?</summary>
              <div className="faq-answer">
                A SORA transforma problemas de negócio em experiências digitais mais claras: pesquisa e estratégia, UX/UI,
                produtos digitais, sites e desenvolvimento.
              </div>
            </details>
            <details className="faq-item">
              <summary>Que tipos de projetos vocês atendem?</summary>
              <div className="faq-answer">
                Atendemos dashboards, sistemas internos, produtos digitais, sites e experiências de marca. O escopo é
                definido conforme o desafio e as necessidades de cada equipe.
              </div>
            </details>
            <details className="faq-item">
              <summary>Vocês trabalham com produtos existentes?</summary>
              <div className="faq-answer">
                Sim. Podemos revisar um produto existente, identificar pontos de atrito e propor melhorias na experiência,
                no fluxo e na interface.
              </div>
            </details>
            <details className="faq-item">
              <summary>A SORA faz design e desenvolvimento?</summary>
              <div className="faq-answer">
                Sim. A SORA pode conduzir estratégia, design e desenvolvimento, ou colaborar com a equipe técnica do cliente
                na implementação.
              </div>
            </details>
            <details className="faq-item">
              <summary>Como começa um projeto?</summary>
              <div className="faq-answer">
                Começamos com uma conversa sobre objetivos, público e contexto. Depois alinhamos escopo, etapas, prazos e
                entregáveis antes de iniciar.
              </div>
            </details>
            <details className="faq-item">
              <summary>Como funciona o orçamento?</summary>
              <div className="faq-answer">
                O orçamento é preparado após entendermos o escopo, as prioridades e as entregas. A proposta descreve etapas,
                investimento e condições para aprovação.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* ───────────── Estúdio ───────────── */}
      <section className="section" id="studio">
        <div className="section-head">
          <div className="section-label">
            <em>04 /</em> O que fazemos
          </div>
          <div className="section-note">Da estratégia à interação final, design e tecnologia em um processo conectado.</div>
        </div>
        <div className="capabilities">
          <div>
            <h2 className="section-title reveal">
              MENOS RUÍDO.
              <br />
              <span className="outline">MAIS</span>
              <br />
              SENTIDO.
            </h2>
            <p className="cap-intro reveal">
              Experiências digitais bem resolvidas tornam a complexidade mais simples. Damos estrutura às ideias, intenção às
              interfaces e função a cada detalhe.
            </p>
          </div>
          <div className="cap-list">
            <div className="cap reveal">
              <small>01</small>
              <strong>UX/UI Design</strong>
              <span>↗</span>
            </div>
            <div className="cap reveal">
              <small>02</small>
              <strong>Produtos Digitais</strong>
              <span>↗</span>
            </div>
            <div className="cap reveal">
              <small>03</small>
              <strong>Desenvolvimento Web</strong>
              <span>↗</span>
            </div>
            <div className="cap reveal">
              <small>04</small>
              <strong>Experiência de Marca</strong>
              <span>↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Manifesto ───────────── */}
      <section className="section manifesto">
        <div className="section-head">
          <div className="section-label">
            <em>05 /</em> O princípio SORA
          </div>
          <div className="section-note">
            Nosso nome nos lembra de buscar estrutura, questionar convenções e seguir em movimento.
          </div>
        </div>
        <div className="manifesto-copy reveal">
          <p>SEEK ORDER. RESIST ANYTHING.</p>
          <h2>
            ESTRUTURE
            <br />
            O CAOS<span>.</span>
            <br />
            QUESTIONE
            <br />
            O ESPERADO<span>.</span>
          </h2>
        </div>
        <div className="manifesto-bottom">
          <p>
            Acreditamos que o melhor trabalho nasce quando clareza encontra curiosidade. Cada decisão tem intenção. Cada
            detalhe tem seu lugar.
          </p>
          <b>SORA® — EST. 2026</b>
        </div>
      </section>

      {/* ───────────── Contato ───────────── */}
      <section className="section contact" id="contact">
        <div className="section-head">
          <div className="section-label">
            <em>06 /</em> Vamos conversar
          </div>
          <div className="section-note">
            Tem um problema complexo, uma ideia ousada ou um produto por nascer? Vamos dar forma a isso.
          </div>
        </div>
        <div className="contact-grid">
          <h2 className="reveal">
            LET&apos;S
            <br />
            MAKE
            <br />
            <span>IT</span>
            <br />
            REAL.
          </h2>
          <div className="contact-action reveal">
            <p>Colaboramos com pessoas que estão construindo coisas úteis. Conte um pouco do que você está planejando.</p>
            <a
              className="contact-link"
              href="https://www.instagram.com/sora.pov/"
              target="_blank"
              rel="noopener noreferrer"
            >
              INICIAR UM PROJETO <b>↗</b>
            </a>
            <a className="contact-link" href="#work">
              VER PROJETOS <b>↗</b>
            </a>
          </div>
        </div>
        <footer className="footer">
          <div>© SORA® 2026</div>
          <div>SEEK ORDER, RESIST ANYTHING.</div>
          <div>BUILT WITH INTENTION ↗</div>
        </footer>
      </section>

      <SiteBehavior />
    </>
  );
}
