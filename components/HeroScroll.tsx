"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Hero dirigido pelo scroll. Um cartão panorâmico se expande até a tela cheia.
 * O progresso real do scroll é escrito na variável --e da seção, e o CSS
 * interpola margens, altura, moldura e textos a partir dela. Sem GSAP: o
 * projeto não o utiliza, e a interpolação já é contínua e presa ao scroll.
 * Com prefers-reduced-motion, a composição final é mostrada sem animação.
 */
export default function HeroScroll() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const topbar = document.getElementById("topbar");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const apply = (e: number) => {
      section.style.setProperty("--e", e.toFixed(4));
      if (!topbar) return;
      const rect = section.getBoundingClientRect();
      const inHero = rect.bottom > 80 && rect.top < window.innerHeight;
      topbar.classList.toggle("hero-dark", inHero && e > 0.7);
    };

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        apply(1);
        return;
      }
      const rect = section.getBoundingClientRect();
      const range = section.offsetHeight - window.innerHeight;
      const raw = range > 0 ? clamp(-rect.top / range) : 0;
      apply(smooth(raw));
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onReduce = () => {
      section.classList.toggle("is-static", reduce.matches);
      request();
    };

    onReduce();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduce.addEventListener("change", onReduce);
    update();

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduce.removeEventListener("change", onReduce);
      if (frame) cancelAnimationFrame(frame);
      topbar?.classList.remove("hero-dark");
    };
  }, []);

  return (
    <section ref={ref} className="hero-scroll" data-tone="light" aria-labelledby="hero-title">
      <div className="hero-stage">
        <h1 id="hero-title" className="hero-title">
          Seek order. Resist anything.
        </h1>

        <figure className="hero-frame">
          <img
            src="/assets/hero-cinematic.webp"
            alt="Costa rochosa com mar agitado e raios de luz atravessando as nuvens, com o símbolo 空 e a assinatura SORA"
            width={1672}
            height={941}
            fetchPriority="high"
          />
          <span className="hero-year">2026</span>
        </figure>

        <div className="hero-foot" aria-hidden="true">
          <span className="foot-year">2026</span>
          <span className="foot-line">Seek order. Resist anything.</span>
          <span className="foot-solutions">UX / UI Solutions</span>
        </div>
      </div>
    </section>
  );
}
