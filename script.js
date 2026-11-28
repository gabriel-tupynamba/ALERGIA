/* ==========================================================================
   Pra você, Tia — Navegação Mobile Nativa 100svh + Swipe Horizontal (7 Cenas)
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  const progressFill = document.getElementById("player-progress-fill");
  const counterEl = document.getElementById("scene-counter");
  const bgBlur = document.getElementById("bg-blur");
  const bgSunset = document.getElementById("bg-sunset-wash");
  const goldenParticles = document.getElementById("golden-particles");

  // =========================================================================
  // 1. CONTROLES INTERATIVOS INSTANTÂNEOS (FUNCIONAM COM OU SEM GSAP)
  // =========================================================================

  // --- Cena 02: Alternador O Tipo de Pelo ---
  const coatTexts = {
    pitbull: "<strong>Fios curtos e durinhos</strong> (Pitbull e Rottweiler) irritam a pele sensível do rosto e abrem caminho pra saliva.",
    poodle: "Os <strong>cachos macios do Poodle</strong> não arranham e ainda seguram a descamação presa no pelo, longe do seu rosto.",
    viralata: "E o <strong>vira-lata de pelo curto</strong>? Fios mais macios, pele menos oleosa ou carinho só com a mão bastam pra não dar crise."
  };

  const s2Pills = Array.from(document.querySelectorAll(".s2-pill"));
  const s2TagPitbull = document.getElementById("s2-tag-pitbull");
  const s2TagPoodle = document.getElementById("s2-tag-poodle");
  const s2Copy = document.getElementById("s2-copy");

  const selectCoat = (coat) => {
    if (!coatTexts[coat] || !s2Copy) return;
    s2Pills.forEach((btn) => {
      const active = btn.dataset.coat === coat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (s2TagPitbull) s2TagPitbull.classList.toggle("is-active", coat === "pitbull");
    if (s2TagPoodle) s2TagPoodle.classList.toggle("is-active", coat === "poodle");

    if (hasGSAP && !prefersReducedMotion) {
      gsap.fromTo(
        s2Copy,
        { opacity: 0.25, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          ease: "power2.out",
          overwrite: "auto",
          onStart: () => {
            s2Copy.innerHTML = coatTexts[coat];
          }
        }
      );
    } else {
      s2Copy.innerHTML = coatTexts[coat];
    }
  };

  s2Pills.forEach((btn) => btn.addEventListener("click", () => selectCoat(btn.dataset.coat)));
  if (s2TagPitbull) s2TagPitbull.addEventListener("click", () => selectCoat("pitbull"));
  if (s2TagPoodle) s2TagPoodle.addEventListener("click", () => selectCoat("poodle"));

  // --- Cena 03: 3 Hotspots + Clicáveis Imediatos ---
  const topicTexts = {
    saliva:
      "<strong>Saliva e pele:</strong> a alergia quase nunca é ao pelo em si — é à saliva e à pele do cão. Pitbull também tem tendência a dermatite leve ou fungos comuns de pele (como <em>Malassezia</em>), que soltam muito mais partículas.",
    produtos:
      "<strong>Produtos e casa:</strong> pode ser shampoo ou perfume de pet shop, antipulgas na nuca — ou até algum produto de limpeza que você usa na casa e que fica no pelo quando ela deita no chão.",
    quintal:
      "<strong>Quintal, ração e acúmulo:</strong> grama, pólen e poeira do quintal, resíduos da própria ração na saliva, ou simplesmente acúmulo natural no pelo se ela não toma banho com frequência."
  };

  const hotspots = Array.from(document.querySelectorAll("#ui-s3 .hotspot"));
  const s3Copy = document.getElementById("s3-copy");

  const selectTopic = (topic) => {
    if (!topicTexts[topic] || !s3Copy) return;
    hotspots.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.topic === topic));

    if (hasGSAP && !prefersReducedMotion) {
      gsap.fromTo(
        s3Copy,
        { opacity: 0.25, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          ease: "power2.out",
          overwrite: "auto",
          onStart: () => {
            s3Copy.innerHTML = topicTexts[topic];
          }
        }
      );
    } else {
      s3Copy.innerHTML = topicTexts[topic];
    }
  };

  hotspots.forEach((btn) => btn.addEventListener("click", () => selectTopic(btn.dataset.topic)));

  // --- Cena 05: Carrossel Horizontal Nativo (Swipe + Bolinhas + Setas) ---
  const scroller = document.getElementById("s5-scroller");
  const testCards = Array.from(document.querySelectorAll("#s5-scroller .test-card"));
  const s5Dots = Array.from(document.querySelectorAll("#s5-dots .s5-dot"));
  const prevBtn = document.getElementById("s5-prev");
  const nextBtn = document.getElementById("s5-next");
  let activeCardIndex = 0;

  const setActiveCardUI = (idx) => {
    activeCardIndex = idx;
    testCards.forEach((card, i) => card.classList.toggle("is-active", i === idx));
    s5Dots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === testCards.length - 1;
  };

  const scrollToCard = (idx) => {
    if (!scroller || !testCards[idx]) return;
    const clamped = Math.max(0, Math.min(testCards.length - 1, idx));
    const card = testCards[clamped];
    const targetLeft = card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
    scroller.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
    setActiveCardUI(clamped);
  };

  if (scroller && testCards.length) {
    let rafPending = false;
    const syncDotsToScroll = () => {
      rafPending = false;
      const centerX = scroller.scrollLeft + scroller.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;
      testCards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - centerX);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      });
      if (closestIdx !== activeCardIndex) setActiveCardUI(closestIdx);
    };

    scroller.addEventListener(
      "scroll",
      () => {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(syncDotsToScroll);
        }
      },
      { passive: true }
    );

    s5Dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide);
        if (!Number.isNaN(idx)) scrollToCard(idx);
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", () => scrollToCard(activeCardIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollToCard(activeCardIndex + 1));
  }

  // --- Cena 06: 2 Abas do Resumo Final ---
  const sumTabs = Array.from(document.querySelectorAll("#summary-tabs .summary-tab"));
  const sumPanel1 = document.getElementById("sum-panel-1");
  const sumPanel2 = document.getElementById("sum-panel-2");

  const selectSummaryTab = (tabName) => {
    const showCauses = tabName === "causes";
    sumTabs.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (!sumPanel1 || !sumPanel2) return;
    const showPanel = showCauses ? sumPanel1 : sumPanel2;
    const hidePanel = showCauses ? sumPanel2 : sumPanel1;

    hidePanel.hidden = true;
    showPanel.hidden = false;

    if (hasGSAP && !prefersReducedMotion) {
      gsap.fromTo(
        showPanel,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.26, ease: "power2.out", overwrite: "auto" }
      );
    }
  };

  sumTabs.forEach((tab) => tab.addEventListener("click", () => selectSummaryTab(tab.dataset.tab)));

  // --- Botão Voltar ao começo ↑ ---
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      if (hasGSAP && !prefersReducedMotion) {
        gsap.to(window, { scrollTo: 0, duration: 0.9, ease: "power2.inOut" });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  }

  // =========================================================================
  // 2. CLIMA DE FUNDO + CONTADOR + ANIMAÇÕES LEVES POR SEÇÃO (SEM pin: true)
  // =========================================================================
  const sceneMoods = {
    "01": { blur: 0, sunset: 0, particles: 0 },
    "02": { blur: 0, sunset: 0, particles: 0 },
    "03": { blur: 0.18, sunset: 0, particles: 0.85 },
    "04": { blur: 0.1, sunset: 0.55, particles: 0 },
    "05": { blur: 0.52, sunset: 0, particles: 0 },
    "06": { blur: 0.45, sunset: 0, particles: 0 },
    "07": { blur: 0, sunset: 0, particles: 0 }
  };

  let activeScene = "01";
  const applySceneMood = (sceneNum) => {
    if (!sceneMoods[sceneNum]) return;
    if (sceneNum !== activeScene) {
      activeScene = sceneNum;
      if (counterEl) counterEl.textContent = `${sceneNum} / 07`;
    }
    const m = sceneMoods[sceneNum];
    if (hasGSAP && !prefersReducedMotion) {
      if (bgBlur) gsap.to(bgBlur, { opacity: m.blur, duration: 0.55, ease: "power2.out", overwrite: "auto" });
      if (bgSunset) gsap.to(bgSunset, { opacity: m.sunset, duration: 0.55, ease: "power2.out", overwrite: "auto" });
      if (goldenParticles) {
        gsap.to(goldenParticles, { opacity: m.particles, duration: 0.55, ease: "power2.out", overwrite: "auto" });
      }
    } else {
      if (bgBlur) bgBlur.style.opacity = String(m.blur);
      if (bgSunset) bgSunset.style.opacity = String(m.sunset);
      if (goldenParticles) goldenParticles.style.opacity = String(m.particles);
    }
  };

  const sections = Array.from(document.querySelectorAll(".scene"));

  if (!hasGSAP || prefersReducedMotion) {
    // Fallback leve via IntersectionObserver caso GSAP falhe ou movimento reduzido ativo
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) applySceneMood(entry.target.dataset.scene);
          });
        },
        { threshold: 0.52 }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Barra finíssima de progresso no topo (sem scrub em seções)
  ScrollTrigger.create({
    trigger: "#story-flow",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      if (progressFill) progressFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
    }
  });

  // Troca automática do indicador 01 / 07..07 / 07 + clima do cenário fixo
  sections.forEach((sec) => {
    const num = sec.dataset.scene;
    ScrollTrigger.create({
      trigger: sec,
      start: "top 52%",
      end: "bottom 48%",
      onEnter: () => applySceneMood(num),
      onEnterBack: () => applySceneMood(num)
    });
  });

  // Prepara curva SVG da Cena 04 antes de entrar em foco
  const memoryPath = document.getElementById("memory-path");
  const memoryGlow = document.getElementById("memory-path-glow");
  let pathLength = 380;
  if (memoryPath && typeof memoryPath.getTotalLength === "function") {
    pathLength = memoryPath.getTotalLength();
    gsap.set([memoryPath, memoryGlow], {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength
    });
  }

  const mm = gsap.matchMedia();

  // =========================================================================
  // MOBILE (<= 900px): ZERO pin: true, ENTRADAS RÁPIDAS FLUIDAS, ZERO PULINHO
  // =========================================================================
  mm.add("(prefers-reduced-motion: no-preference) and (max-width: 900px)", () => {
    // Cena 01: entrada sutil imediata ao abrir
    gsap.from("#title-01", { y: 18, opacity: 0, duration: 0.75, ease: "power2.out" });
    gsap.from("#dog-s1", { y: 16, scale: 0.98, opacity: 0.6, duration: 0.85, ease: "power2.out" });

    // Cena 02: Pitbull e Poodle entram juntos (~0.7s)
    const tl02 = gsap.timeline({
      scrollTrigger: {
        trigger: "#scene-02",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });
    tl02
      .from("#title-02", { y: 18, opacity: 0, duration: 0.55, ease: "power2.out" })
      .from("#dog-s2-pitbull", { x: -24, opacity: 0, duration: 0.65, ease: "power2.out" }, "<0.05")
      .from("#dog-s2-poodle", { x: 24, opacity: 0, duration: 0.65, ease: "power2.out" }, "<")
      .from("#s2-divider", { scaleY: 0, opacity: 0, duration: 0.5, ease: "power2.out" }, "<0.1")
      .from(["#s2-tag-pitbull", "#s2-tag-poodle"], { opacity: 0, y: 8, stagger: 0.08, duration: 0.45 }, "<0.18");

    // Cena 03: close-up + 3 hotspots ativos de imediato
    const tl03 = gsap.timeline({
      scrollTrigger: {
        trigger: "#scene-03",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });
    tl03
      .from("#title-03", { y: 18, opacity: 0, duration: 0.55, ease: "power2.out" })
      .from("#dog-s3", { scale: 0.96, opacity: 0, duration: 0.65, ease: "power2.out" }, "<0.05")
      .from("#ui-s3 .hotspot", { scale: 0.9, opacity: 0, stagger: 0.09, duration: 0.45, ease: "power2.out" }, "<0.15");

    // Cena 04: curva dourada se desenha sozinha (~1.2s) já com texto e selo legíveis
    const tl04 = gsap.timeline({
      scrollTrigger: {
        trigger: "#scene-04",
        start: "top 72%",
        toggleActions: "play none none reverse"
      }
    });
    tl04
      .from("#title-04", { y: 16, opacity: 0, duration: 0.5, ease: "power2.out" })
      .from("#dog-s4", { x: 18, opacity: 0, duration: 0.6, ease: "power2.out" }, "<0.05");
    if (memoryPath && memoryGlow) {
      tl04.to([memoryPath, memoryGlow], { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" }, "<0.12");
    }
    tl04.from(["#node-c1", "#lbl-c1", "#node-c2", "#lbl-c2", "#node-c3", "#lbl-c3"], {
      scale: 0.85,
      opacity: 0,
      stagger: 0.14,
      duration: 0.4,
      ease: "power2.out"
    }, "<0.18");

    // Cena 05: entrada limpa do cabeçalho + carrossel nativo
    gsap.from(["#title-05", ".s5-rule-wrap", "#s5-scroller"], {
      y: 16,
      opacity: 0,
      stagger: 0.08,
      duration: 0.55,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#scene-05",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    // Cena 06: entrada do Resumo Final
    gsap.from(["#title-06", "#summary-tabs", "#s6-summary-card"], {
      y: 16,
      opacity: 0,
      stagger: 0.08,
      duration: 0.55,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#scene-06",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    // Cena 07: retorno da Pitbull sorrindo + pílulas + recado
    gsap.from(["#title-07", "#dog-s7", ".s7-pills-wrap", ".glass-card--s7", "#back-to-top"], {
      y: 16,
      opacity: 0,
      stagger: 0.08,
      duration: 0.55,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#scene-07",
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });
  });

  // =========================================================================
  // DESKTOP (>= 901px): MESMO FLUXO LIMPO + PARALLAX SUTIL GPU EM Y
  // =========================================================================
  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 901px)", () => {
    sections.forEach((sec) => {
      const title = sec.querySelector(".hero-display");
      if (title) {
        gsap.fromTo(
          title,
          { y: -18 },
          {
            y: 20,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5
            }
          }
        );
      }
    });

    const tl04d = gsap.timeline({
      scrollTrigger: {
        trigger: "#scene-04",
        start: "top 72%",
        toggleActions: "play none none reverse"
      }
    });
    if (memoryPath && memoryGlow) {
      tl04d.to([memoryPath, memoryGlow], { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" });
    }
  });

  const refreshAfterReady = () => ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshAfterReady);
  }
  window.addEventListener("load", refreshAfterReady);
})();
