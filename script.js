/* ==========================================================================
   Pra você, Tia — Palco Fixo Único (#stage) + Master Timeline GSAP
   (Sem pin fixo de seções · ignoreMobileResize · Swipe 05 nativo)
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  const progressFill = document.getElementById("player-progress-fill");
  const counterEl = document.getElementById("scene-counter");
  const sceneUIs = Array.from(document.querySelectorAll(".scene-ui"));

  // =========================================================================
  // 1. CONTROLES INTERATIVOS INDEPENDENTES (FUNCIONAM COM OU SEM GSAP)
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
          duration: 0.24,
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

  // --- Cena 03: 3 Hotspots + Clicáveis ---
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
          duration: 0.24,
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

  // --- Cena 05: Carrossel Horizontal Híbrido (Swipe Nativo + Bolinhas + Setas) ---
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
        { opacity: 1, y: 0, duration: 0.24, ease: "power2.out", overwrite: "auto" }
      );
    }
  };

  sumTabs.forEach((tab) => tab.addEventListener("click", () => selectSummaryTab(tab.dataset.tab)));

  // --- Botão Voltar ao começo ↑ (rebobina o filme suavemente até scrollY: 0) ---
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      if (hasGSAP && !prefersReducedMotion && typeof ScrollToPlugin !== "undefined") {
        gsap.to(window, { scrollTo: 0, duration: 1.0, ease: "power2.inOut" });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  }

  // =========================================================================
  // 2. MASTER TIMELINE ÚNICA EM #stage (DIRIGIDA POR #scroll-track)
  // =========================================================================
  if (!hasGSAP || prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const memoryPath = document.getElementById("memory-path");
  const memoryGlow = document.getElementById("memory-path-glow");
  let pathLength = 380;
  if (memoryPath && typeof memoryPath.getTotalLength === "function") {
    pathLength = memoryPath.getTotalLength();
  }

  let currentScene = "01";
  const resolveSceneFromTime = (t) => {
    if (t < 3.4) return "01";
    if (t < 10.2) return "02";
    if (t < 17.4) return "03";
    if (t < 24.8) return "04";
    if (t < 32.0) return "05";
    if (t < 38.6) return "06";
    return "07";
  };

  const applyInteractiveScene = (sceneNum) => {
    if (sceneNum === currentScene) return;
    currentScene = sceneNum;
    if (counterEl) counterEl.textContent = `${sceneNum} / 07`;
    sceneUIs.forEach((el) => {
      el.classList.toggle("is-interactive", el.dataset.scene === sceneNum);
    });
  };

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Estados iniciais determinísticos (CSS não aplica transform em alvos GSAP)
    gsap.set("#bg-sharp", { opacity: 1, scale: 1 });
    gsap.set("#bg-blur", { opacity: 0 });
    gsap.set("#bg-sunset-wash", { opacity: 0 });
    gsap.set("#golden-particles", { opacity: 0 });

    gsap.set("#title-01", { autoAlpha: 1, y: 0, yPercent: 0, scale: 1 });
    gsap.set(["#title-02", "#title-03", "#title-04", "#title-05", "#title-06", "#title-07"], {
      autoAlpha: 0,
      y: -20,
      yPercent: 0,
      scale: 1
    });

    gsap.set("#dog-s1", { autoAlpha: 1, xPercent: 0, yPercent: 0, scale: 1 });
    gsap.set("#s2-split", { autoAlpha: 0 });
    gsap.set("#dog-s2-pitbull", { xPercent: -33, yPercent: 9, scale: 1.04 });
    gsap.set("#dog-s2-poodle", { xPercent: 32, yPercent: 9, scale: 1.04 });
    gsap.set("#s2-divider", { xPercent: -50, scaleY: 0, autoAlpha: 0 });
    gsap.set("#dog-s3", { autoAlpha: 0, xPercent: 0, yPercent: 5, scale: 0.94 });
    gsap.set("#dog-s4", { autoAlpha: 0, xPercent: 8, yPercent: 0, scale: 0.97 });

    gsap.set("#fg-left", { autoAlpha: 0.48, xPercent: 0, yPercent: 0, scale: 1 });
    gsap.set("#fg-right", { autoAlpha: 0.48, xPercent: 0, yPercent: 0, scale: 1 });

    gsap.set("#ui-s1", { autoAlpha: 1, y: 0 });
    gsap.set("#s1-cue", { autoAlpha: 1, y: 0 });
    gsap.set(["#ui-s2", "#ui-s3", "#ui-s4", "#ui-s5", "#ui-s6", "#ui-s7"], {
      autoAlpha: 0,
      y: 16
    });

    if (memoryPath && memoryGlow) {
      gsap.set([memoryPath, memoryGlow], {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength
      });
    }
    gsap.set(["#node-c1", "#lbl-c1", "#node-c2", "#lbl-c2", "#node-c3", "#lbl-c3"], {
      autoAlpha: 0,
      scale: 0.85
    });

    let masterTl = null;
    const syncTimelineState = () => {
      if (!masterTl) return;
      applyInteractiveScene(resolveSceneFromTime(masterTl.time()));
    };

    masterTl = gsap.timeline({
      defaults: { ease: "power1.inOut" },
      onUpdate: syncTimelineState,
      scrollTrigger: {
        trigger: "#scroll-track",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressFill) {
            progressFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
          }
        }
      }
    });

    // =======================================================================
    // TIMELINE ÚNICA (0 -> 42 unidades sobre #scroll-track)
    // Apenas .to() encadeados: avançar e voltar rebobina exatamente igual
    // =======================================================================

    // --- CENA 01 DWELL (0.0 -> 1.4) ---
    masterTl
      .addLabel("scene-01", 0)
      .to("#bg-sharp", { scale: 1.02, duration: 1.4 }, 0)
      .to("#dog-s1", { scale: 1.02, duration: 1.4 }, 0)
      .to("#fg-left", { xPercent: -6, duration: 1.4 }, 0)
      .to("#fg-right", { xPercent: 6, duration: 1.4 }, 0)

      // --- TRANSIÇÃO 01 -> 02 (1.4 -> 5.6) ---
      .to("#s1-cue", { autoAlpha: 0, y: 10, duration: 1.0 }, 1.4)
      .to("#ui-s1", { y: 22, autoAlpha: 0, duration: 1.4 }, 1.5)
      .to("#fg-left", { xPercent: -68, yPercent: 8, autoAlpha: 0, duration: 2.6 }, 1.4)
      .to("#fg-right", { xPercent: 68, yPercent: 8, autoAlpha: 0, duration: 2.6 }, 1.4)
      .to("#title-01", { yPercent: 28, scale: 0.94, autoAlpha: 0, duration: 2.4 }, 1.6)
      .to("#dog-s1", { xPercent: -14, scale: 1.06, autoAlpha: 0, duration: 2.5 }, 1.8)

      .to("#title-02", { y: 0, autoAlpha: 1, duration: 2.6 }, 2.4)
      .to("#s2-split", { autoAlpha: 1, duration: 1.2 }, 2.6)
      .to("#dog-s2-pitbull", { xPercent: -23, yPercent: 9, scale: 1.04, duration: 2.7 }, 2.6)
      .to("#dog-s2-poodle", { xPercent: 22, yPercent: 9, scale: 1.04, duration: 2.7 }, 2.6)
      .to("#s2-divider", { scaleY: 1, autoAlpha: 1, duration: 1.8 }, 3.6)
      .to("#ui-s2", { y: 0, autoAlpha: 1, duration: 1.8 }, 3.8)

      // --- CENA 02 PLATEAU (5.6 -> 8.2) ---
      .addLabel("scene-02", 6.8)
      .to("#bg-sharp", { scale: 1.04, duration: 2.6 }, 5.6)

      // --- TRANSIÇÃO 02 -> 03 (8.2 -> 12.2) ---
      .to("#ui-s2", { y: 20, autoAlpha: 0, duration: 1.6 }, 8.2)
      .to("#s2-divider", { scaleY: 0, autoAlpha: 0, duration: 1.6 }, 8.2)
      .to("#title-02", { y: -22, autoAlpha: 0, duration: 2.0 }, 8.2)
      .to("#dog-s2-poodle", { xPercent: 40, duration: 2.2 }, 8.4)
      .to("#dog-s2-pitbull", { xPercent: -8, scale: 1.1, duration: 2.2 }, 8.4)
      .to("#s2-split", { autoAlpha: 0, duration: 1.4 }, 9.2)

      .to("#bg-blur", { opacity: 0.22, duration: 2.6 }, 9.0)
      .to("#golden-particles", { opacity: 0.88, duration: 2.6 }, 9.0)

      .to("#title-03", { y: 0, autoAlpha: 1, duration: 2.4 }, 9.4)
      .to("#dog-s3", { yPercent: 0, scale: 1, autoAlpha: 1, duration: 2.5 }, 9.4)
      .to("#ui-s3", { y: 0, autoAlpha: 1, duration: 1.8 }, 10.4)

      // --- CENA 03 PLATEAU (12.2 -> 15.2) ---
      .addLabel("scene-03", 13.6)
      .to("#dog-s3", { scale: 1.03, duration: 3.0 }, 12.2)

      // --- TRANSIÇÃO 03 -> 04 (15.2 -> 20.4) ---
      .to("#ui-s3", { y: 20, autoAlpha: 0, duration: 1.6 }, 15.2)
      .to("#title-03", { y: -20, autoAlpha: 0, duration: 1.8 }, 15.2)
      .to("#dog-s3", { xPercent: -10, scale: 1.05, autoAlpha: 0, duration: 2.2 }, 15.4)

      .to("#bg-blur", { opacity: 0.12, duration: 2.6 }, 16.0)
      .to("#bg-sunset-wash", { opacity: 0.60, duration: 2.8 }, 16.0)
      .to("#golden-particles", { opacity: 0.18, duration: 2.6 }, 16.0)

      .to("#title-04", { y: 0, autoAlpha: 1, duration: 2.4 }, 16.4)
      .to("#dog-s4", { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.4 }, 16.4)
      .to("#ui-s4", { y: 0, autoAlpha: 1, duration: 1.8 }, 16.8);

    if (memoryPath && memoryGlow) {
      masterTl.to(
        [memoryPath, memoryGlow],
        { strokeDashoffset: 0, duration: 3.6, ease: "none" },
        16.8
      );
    }

    masterTl
      .to(["#node-c1", "#lbl-c1"], { autoAlpha: 1, scale: 1, duration: 0.7 }, 17.4)
      .to(["#node-c2", "#lbl-c2"], { autoAlpha: 1, scale: 1, duration: 0.7 }, 18.5)
      .to(["#node-c3", "#lbl-c3"], { autoAlpha: 1, scale: 1, duration: 0.8 }, 19.6)

      // --- CENA 04 PLATEAU (20.4 -> 22.8) ---
      .addLabel("scene-04", 21.6)
      .to("#bg-sunset-wash", { opacity: 0.64, duration: 2.4 }, 20.4)

      // --- TRANSIÇÃO 04 -> 05 (22.8 -> 26.8) ---
      .to("#ui-s4", { y: 20, autoAlpha: 0, duration: 1.8 }, 22.8)
      .to("#title-04", { y: -18, autoAlpha: 0, duration: 1.8 }, 22.8)
      .to("#dog-s4", { scale: 1.05, autoAlpha: 0, duration: 2.0 }, 22.8)

      .to("#bg-sunset-wash", { opacity: 0.12, duration: 2.4 }, 23.2)
      .to("#bg-blur", { opacity: 0.56, duration: 2.4 }, 23.2)
      .to("#golden-particles", { opacity: 0, duration: 2.0 }, 23.2)

      .to("#title-05", { y: 0, autoAlpha: 1, duration: 2.2 }, 24.2)
      .to("#ui-s5", { y: 0, autoAlpha: 1, duration: 2.2 }, 24.4)

      // --- CENA 05 PLATEAU (26.8 -> 30.2) ---
      .addLabel("scene-05", 28.5)
      .to("#bg-sharp", { scale: 1.02, duration: 3.4 }, 26.8)

      // --- TRANSIÇÃO 05 -> 06 (30.2 -> 33.8) ---
      .to("#ui-s5", { y: 22, autoAlpha: 0, duration: 1.8 }, 30.2)
      .to("#title-05", { y: -18, autoAlpha: 0, duration: 1.8 }, 30.2)
      .to("#bg-blur", { opacity: 0.48, duration: 2.2 }, 30.6)
      .to("#bg-sunset-wash", { opacity: 0.08, duration: 2.2 }, 30.6)

      // Reposiciona #dog-s1 enquanto autoAlpha === 0 antes da Cena 07
      .to("#dog-s1", { xPercent: 0, yPercent: 8, scale: 0.96, autoAlpha: 0, duration: 0.04 }, 32.4)

      .to("#title-06", { y: 0, autoAlpha: 1, duration: 2.0 }, 31.6)
      .to("#ui-s6", { y: 0, autoAlpha: 1, duration: 2.0 }, 31.8)

      // --- CENA 06 PLATEAU (33.8 -> 36.8) ---
      .addLabel("scene-06", 35.3)
      .to("#bg-sharp", { scale: 1.01, duration: 3.0 }, 33.8)

      // --- TRANSIÇÃO 06 -> 07 (36.8 -> 40.4) ---
      .to("#ui-s6", { y: 22, autoAlpha: 0, duration: 1.6 }, 36.8)
      .to("#title-06", { y: -18, autoAlpha: 0, duration: 1.6 }, 36.8)
      .to("#bg-blur", { opacity: 0, duration: 2.4 }, 37.2)
      .to("#bg-sunset-wash", { opacity: 0, duration: 2.4 }, 37.2)
      .to("#bg-sharp", { scale: 1, duration: 2.4 }, 37.2)

      .to("#title-07", { y: 0, autoAlpha: 1, duration: 2.2 }, 37.8)
      .to("#dog-s1", { xPercent: 0, yPercent: 0, scale: 1, autoAlpha: 1, duration: 2.4 }, 37.8)
      .to("#fg-left", { xPercent: 0, yPercent: 0, autoAlpha: 0.45, duration: 2.4 }, 37.8)
      .to("#fg-right", { xPercent: 0, yPercent: 0, autoAlpha: 0.45, duration: 2.4 }, 37.8)
      .to("#ui-s7", { y: 0, autoAlpha: 1, duration: 2.0 }, 38.4)

      // --- CENA 07 PLATEAU (40.4 -> 42.0) ---
      .addLabel("scene-07", 41.4)
      .to("#dog-s1", { scale: 1.015, duration: 1.6 }, 40.4);

    syncTimelineState();
  });

  const refreshAfterReady = () => ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshAfterReady);
  }
  window.addEventListener("load", refreshAfterReady);
})();
