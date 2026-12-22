"use client";

import { useEffect } from "react";

/**
 * Comportamento interativo do site (menu, revelação ao rolar, barra de
 * progresso, cursor e contraste da topbar). Não renderiza nada: apenas liga
 * os listeners aos elementos que já existem na página.
 */
export default function SiteBehavior() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const on = (
      target: Window | Document | Element,
      type: string,
      handler: (event: never) => void,
      options?: AddEventListenerOptions | boolean,
    ) => {
      (target as EventTarget).addEventListener(type, handler as EventListener, options);
      cleanups.push(() => (target as EventTarget).removeEventListener(type, handler as EventListener, options));
    };

    const menu = document.getElementById("menu") as HTMLElement | null;
    const openBtn = document.getElementById("menuOpen") as HTMLButtonElement | null;
    const topbar = document.querySelector<HTMLElement>(".topbar");
    const progress = document.getElementById("progress");
    const cursor = document.getElementById("cursor");

    // 1. Topbar muda para texto escuro sobre seções claras (data-tone="light")
    const lightSections = new Set<Element>();
    if (topbar && "IntersectionObserver" in window) {
      const contrastObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? lightSections.add(e.target) : lightSections.delete(e.target)));
          topbar.classList.toggle("on-light", lightSections.size > 0);
        },
        { threshold: 0.001 },
      );
      document.querySelectorAll('[data-tone="light"]').forEach((s) => contrastObserver.observe(s));
      cleanups.push(() => contrastObserver.disconnect());
    }

    // 2. Menu de navegação (abrir/fechar, Esc, foco preso)
    if (menu && openBtn) {
      const setBodyScroll = (locked: boolean) => {
        document.body.style.overflow = locked ? "hidden" : "";
      };
      const closeMenu = () => {
        menu.classList.remove("open");
        setBodyScroll(false);
        openBtn.setAttribute("aria-expanded", "false");
        openBtn.focus();
      };
      const menuLinks = () => Array.from(menu.querySelectorAll<HTMLAnchorElement>("a"));

      on(openBtn, "click", () => {
        const expanded = !menu.classList.contains("open");
        menu.classList.toggle("open", expanded);
        setBodyScroll(expanded);
        openBtn.setAttribute("aria-expanded", String(expanded));
        if (expanded) menuLinks()[0]?.focus();
      });

      menuLinks().forEach((a) =>
        on(a, "click", () => {
          menu.classList.remove("open");
          setBodyScroll(false);
          openBtn.setAttribute("aria-expanded", "false");
        }),
      );

      on(document, "keydown", (e: KeyboardEvent) => {
        if (!menu.classList.contains("open")) return;
        if (e.key === "Escape") {
          closeMenu();
          return;
        }
        if (e.key === "Tab") {
          const links = menuLinks();
          const first = links[0];
          const last = links[links.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    // 3. Revelação de elementos ao entrar na tela
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.12 },
      );
      revealItems.forEach((el) => observer.observe(el));
      cleanups.push(() => observer.disconnect());
    } else {
      revealItems.forEach((el) => el.classList.add("visible"));
    }

    // 4. Barra de progresso de rolagem
    if (progress) {
      const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      };
      on(window, "scroll", updateProgress, { passive: true });
      on(window, "resize", updateProgress, { passive: true });
      updateProgress();
    }

    // 5. Progresso da linha do processo, conforme a seção entra e sai da tela
    const processEl = document.querySelector<HTMLElement>(".process-steps");
    if (processEl) {
      const updateProcess = () => {
        const rect = processEl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.8 - rect.top) / (rect.height + window.innerHeight * 0.2)));
        processEl.style.setProperty("--p", String(p));
      };
      on(window, "scroll", updateProcess, { passive: true });
      on(window, "resize", updateProcess, { passive: true });
      updateProcess();
    }

    // 6. Cursor personalizado (apenas com ponteiro fino)
    if (cursor) {
      if (window.matchMedia("(pointer:fine)").matches) {
        on(
          window,
          "mousemove",
          (e: MouseEvent) => {
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
          },
          { passive: true },
        );
      } else {
        cursor.style.display = "none";
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
