/* ==========================================================================
   Pra você, Tia — Palco Fixo Travado (Zero scroll nativo)
   Navegação: Swipe touch + Mouse wheel/trackpad + Teclado + Botões ‹ › e ↓
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof gsap !== "undefined";

  const progressFill = document.getElementById("player-progress-fill");
  const counterEl = document.getElementById("scene-counter");
  const hudPrevBtn = document.getElementById("hud-prev");
  const hudNextBtn = document.getElementById("hud-next");
  const sceneUIs = Array.from(document.querySelectorAll(".scene-ui"));
  const totalScenes = 7;

  // =========================================================================
  // 1. CONTROLES INTERATIVOS DAS CENAS (02, 03, 05, 06)
  // =========================================================================

  // --- Cena 02: Alternador O Tipo de Pelo ---
  const coatTexts = {
    pitbull:
      "<strong>Fios curtos e durinhos</strong> (Pitbull e Rottweiler) irritam a pele sensível do rosto e abrem caminho pra saliva.",
    poodle:
      "Os <strong>cachos macios do Poodle</strong> não arranham e ainda seguram a descamação presa no pelo, longe do seu rosto.",
    viralata:
      "E o <strong>vira-lata de pelo curto</strong>? Fios mais macios, pele menos oleosa ou carinho só com a mão bastam pra não dar crise."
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

  // --- Cena 05: Carrossel Horizontal Nativo + Bolinhas + Setas ---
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
  const summaryCard = document.getElementById("s6-summary-card");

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
    if (summaryCard) summaryCard.scrollTop = 0;

    if (hasGSAP && !prefersReducedMotion) {
      gsap.fromTo(
        showPanel,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, ease: "power2.out", overwrite: "auto" }
      );
    }
  };

  sumTabs.forEach((tab) => tab.addEventListener("click", () => selectSummaryTab(tab.dataset.tab)));

  // =========================================================================
  // 2. MASTER TIMELINE PAUSADA (COREOGRAFIA CONTÍNUA DAS 7 CENAS)
  // =========================================================================
  if (!hasGSAP) return;

  const memoryPath = document.getElementById("memory-path");
  const memoryGlow = document.getElementById("memory-path-glow");
  let pathLength = 380;
  if (memoryPath && typeof memoryPath.getTotalLength === "function") {
    pathLength = memoryPath.getTotalLength();
  }

  // Estados iniciais determinísticos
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

  // Pontos exatos de parada de cada cena na timeline (0 -> 23.0)
  const sceneTimes = [0, 3.6, 7.4, 12.2, 15.8, 19.2, 23.0];
  const totalTimelineDuration = sceneTimes[sceneTimes.length - 1];

  const masterTl = gsap.timeline({
    paused: true,
    defaults: { ease: "power1.inOut" },
    onUpdate: () => {
      if (progressFill) {
        const p = Math.max(0, Math.min(1, masterTl.time() / totalTimelineDuration));
        progressFill.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    }
  });

  // --- TRANSIÇÃO 01 -> 02 (0.0 -> 3.6) ---
  masterTl
    .to("#s1-cue", { autoAlpha: 0, y: 10, duration: 0.8 }, 0.0)
    .to("#ui-s1", { y: 20, autoAlpha: 0, duration: 1.2 }, 0.1)
    .to("#fg-left", { xPercent: -68, yPercent: 8, autoAlpha: 0, duration: 2.2 }, 0.0)
    .to("#fg-right", { xPercent: 68, yPercent: 8, autoAlpha: 0, duration: 2.2 }, 0.0)
    .to("#title-01", { yPercent: 28, scale: 0.94, autoAlpha: 0, duration: 2.0 }, 0.2)
    .to("#dog-s1", { xPercent: -14, scale: 1.06, autoAlpha: 0, duration: 2.0 }, 0.3)

    .to("#bg-sharp", { scale: 1.03, duration: 3.6 }, 0.0)
    .to("#title-02", { y: 0, autoAlpha: 1, duration: 2.2 }, 1.1)
    .to("#s2-split", { autoAlpha: 1, duration: 1.0 }, 1.2)
    .to("#dog-s2-pitbull", { xPercent: -23, yPercent: 9, scale: 1.04, duration: 2.2 }, 1.2)
    .to("#dog-s2-poodle", { xPercent: 22, yPercent: 9, scale: 1.04, duration: 2.2 }, 1.2)
    .to("#s2-divider", { scaleY: 1, autoAlpha: 1, duration: 1.5 }, 2.0)
    .to("#ui-s2", { y: 0, autoAlpha: 1, duration: 1.5 }, 2.1)

    // --- TRANSIÇÃO 02 -> 03 (3.8 -> 7.4) ---
    .to("#ui-s2", { y: 20, autoAlpha: 0, duration: 1.3 }, 3.8)
    .to("#s2-divider", { scaleY: 0, autoAlpha: 0, duration: 1.3 }, 3.8)
    .to("#title-02", { y: -22, autoAlpha: 0, duration: 1.6 }, 3.8)
    .to("#dog-s2-poodle", { xPercent: 40, duration: 1.9 }, 4.0)
    .to("#dog-s2-pitbull", { xPercent: -8, scale: 1.1, duration: 1.9 }, 4.0)
    .to("#s2-split", { autoAlpha: 0, duration: 1.2 }, 4.6)

    .to("#bg-blur", { opacity: 0.22, duration: 2.2 }, 4.5)
    .to("#golden-particles", { opacity: 0.88, duration: 2.2 }, 4.5)

    .to("#title-03", { y: 0, autoAlpha: 1, duration: 2.0 }, 5.0)
    .to("#dog-s3", { yPercent: 0, scale: 1, autoAlpha: 1, duration: 2.1 }, 5.0)
    .to("#ui-s3", { y: 0, autoAlpha: 1, duration: 1.6 }, 5.8)

    // --- TRANSIÇÃO 03 -> 04 (7.6 -> 12.2) ---
    .to("#ui-s3", { y: 20, autoAlpha: 0, duration: 1.3 }, 7.6)
    .to("#title-03", { y: -20, autoAlpha: 0, duration: 1.5 }, 7.6)
    .to("#dog-s3", { xPercent: -10, scale: 1.05, autoAlpha: 0, duration: 1.8 }, 7.8)

    .to("#bg-blur", { opacity: 0.12, duration: 2.2 }, 8.2)
    .to("#bg-sunset-wash", { opacity: 0.62, duration: 2.4 }, 8.2)
    .to("#golden-particles", { opacity: 0.18, duration: 2.2 }, 8.2)

    .to("#title-04", { y: 0, autoAlpha: 1, duration: 2.0 }, 8.6)
    .to("#dog-s4", { xPercent: 0, scale: 1, autoAlpha: 1, duration: 2.0 }, 8.6)
    .to("#ui-s4", { y: 0, autoAlpha: 1, duration: 1.6 }, 9.0);

  if (memoryPath && memoryGlow) {
    masterTl.to(
      [memoryPath, memoryGlow],
      { strokeDashoffset: 0, duration: 3.2, ease: "none" },
      9.0
    );
  }

  masterTl
    .to(["#node-c1", "#lbl-c1"], { autoAlpha: 1, scale: 1, duration: 0.7 }, 9.5)
    .to(["#node-c2", "#lbl-c2"], { autoAlpha: 1, scale: 1, duration: 0.7 }, 10.5)
    .to(["#node-c3", "#lbl-c3"], { autoAlpha: 1, scale: 1, duration: 0.8 }, 11.4)

    // --- TRANSIÇÃO 04 -> 05 (12.4 -> 15.8) ---
    .to("#ui-s4", { y: 20, autoAlpha: 0, duration: 1.4 }, 12.4)
    .to("#title-04", { y: -18, autoAlpha: 0, duration: 1.4 }, 12.4)
    .to("#dog-s4", { scale: 1.05, autoAlpha: 0, duration: 1.6 }, 12.4)

    .to("#bg-sunset-wash", { opacity: 0.12, duration: 2.0 }, 12.8)
    .to("#bg-blur", { opacity: 0.56, duration: 2.0 }, 12.8)
    .to("#golden-particles", { opacity: 0, duration: 1.6 }, 12.8)

    .to("#title-05", { y: 0, autoAlpha: 1, duration: 1.9 }, 13.7)
    .to("#ui-s5", { y: 0, autoAlpha: 1, duration: 1.9 }, 13.9)

    // --- TRANSIÇÃO 05 -> 06 (16.0 -> 19.2) ---
    .to("#ui-s5", { y: 20, autoAlpha: 0, duration: 1.4 }, 16.0)
    .to("#title-05", { y: -18, autoAlpha: 0, duration: 1.4 }, 16.0)
    .to("#bg-blur", { opacity: 0.48, duration: 1.8 }, 16.4)
    .to("#bg-sunset-wash", { opacity: 0.08, duration: 1.8 }, 16.4)

    // Reposiciona #dog-s1 enquanto invisível antes da Cena 07
    .to("#dog-s1", { xPercent: 0, yPercent: 8, scale: 0.96, autoAlpha: 0, duration: 0.05 }, 18.0)

    .to("#title-06", { y: 0, autoAlpha: 1, duration: 1.8 }, 17.3)
    .to("#ui-s6", { y: 0, autoAlpha: 1, duration: 1.8 }, 17.4)

    // --- TRANSIÇÃO 06 -> 07 (19.4 -> 23.0) ---
    .to("#ui-s6", { y: 20, autoAlpha: 0, duration: 1.4 }, 19.4)
    .to("#title-06", { y: -18, autoAlpha: 0, duration: 1.4 }, 19.4)
    .to("#bg-blur", { opacity: 0, duration: 2.0 }, 19.8)
    .to("#bg-sunset-wash", { opacity: 0, duration: 2.0 }, 19.8)
    .to("#bg-sharp", { scale: 1, duration: 2.0 }, 19.8)

    .to("#title-07", { y: 0, autoAlpha: 1, duration: 2.0 }, 20.6)
    .to("#dog-s1", { xPercent: 0, yPercent: 0, scale: 1, autoAlpha: 1, duration: 2.2 }, 20.6)
    .to("#fg-left", { xPercent: 0, yPercent: 0, autoAlpha: 0.45, duration: 2.2 }, 20.6)
    .to("#fg-right", { xPercent: 0, yPercent: 0, autoAlpha: 0.45, duration: 2.2 }, 20.6)
    .to("#ui-s7", { y: 0, autoAlpha: 1, duration: 1.9 }, 21.1);

  // =========================================================================
  // 3. CONTROLADOR DE CENAS (TRANSIÇÃO SUAVE, ZERO PULINHO, IGUAL PC/MOBILE)
  // =========================================================================
  let currentIndex = 0;
  let isTransitioning = false;
  let playheadTween = null;
  let wheelLockUntil = 0;

  const updateSceneHUD = (idx) => {
    const sceneStr = String(idx + 1).padStart(2, "0");
    if (counterEl) counterEl.textContent = `${sceneStr} / 07`;
    if (hudPrevBtn) hudPrevBtn.disabled = idx === 0;
    if (hudNextBtn) hudNextBtn.disabled = idx === totalScenes - 1;
    sceneUIs.forEach((el) => {
      el.classList.toggle("is-interactive", el.dataset.scene === sceneStr);
    });
  };

  const goToScene = (nextIdx) => {
    const targetIdx = Math.max(0, Math.min(totalScenes - 1, nextIdx));
    if (targetIdx === currentIndex || isTransitioning) return;

    const prevIdx = currentIndex;
    currentIndex = targetIdx;
    isTransitioning = true;
    updateSceneHUD(targetIdx);

    if (playheadTween) playheadTween.kill();

    const stepDist = Math.abs(targetIdx - prevIdx);
    let duration = prefersReducedMotion ? 0.12 : 0.82;
    if (!prefersReducedMotion) {
      if (targetIdx === 3 && prevIdx === 2) duration = 1.05; // Desenho suave da curva
      if (stepDist > 1) duration = Math.min(1.25, 0.55 + stepDist * 0.12);
    }

    playheadTween = gsap.to(masterTl, {
      time: sceneTimes[targetIdx],
      duration,
      ease: "power2.inOut",
      onComplete: () => {
        isTransitioning = false;
      }
    });
  };

  const nextScene = () => goToScene(currentIndex + 1);
  const prevScene = () => goToScene(currentIndex - 1);

  // =========================================================================
  // 4. TODOS OS MODOS DE NAVEGAÇÃO (BOTÕES, TOUCH, WHEEL, TECLADO)
  // =========================================================================

  // A) Botões do HUD (‹ ›), setas ↓ de cada cena e "Voltar ao começo ↑"
  if (hudPrevBtn) hudPrevBtn.addEventListener("click", prevScene);
  if (hudNextBtn) hudNextBtn.addEventListener("click", nextScene);

  document.querySelectorAll('[data-action="next"]').forEach((btn) => {
    btn.addEventListener("click", nextScene);
  });

  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => goToScene(0));
  }

  // Helper: checa se o card de resumo da Cena 06 tem espaço pra rolar internamente
  const canSummaryScroll = (directionDown) => {
    if (!summaryCard || currentIndex !== 5) return false;
    const maxScroll = summaryCard.scrollHeight - summaryCard.clientHeight;
    if (maxScroll <= 4) return false;
    if (directionDown) return summaryCard.scrollTop < maxScroll - 4;
    return summaryCard.scrollTop > 4;
  };

  // B) Touch no Celular (1 swipe curto = 1 cena | Swipe horizontal livre na Cena 05)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchAxis = null;
  let touchStartedInScroller = false;
  let touchStartedInSummary = false;

  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchAxis = null;
      touchStartedInScroller = Boolean(e.target.closest("#s5-scroller"));
      touchStartedInSummary = Boolean(e.target.closest("#s6-summary-card"));
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;

      if (!touchAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        touchAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }

      // Na Cena 05, gesto horizontal pertence 100% ao carrossel nativo
      if (touchStartedInScroller && touchAxis === "x") return;

      // Na Cena 06, se o resumo tiver scroll interno sobrando, deixa rolar
      if (touchStartedInSummary && touchAxis === "y" && canSummaryScroll(dy < 0)) return;

      // Qualquer outro gesto vertical bloqueia pull-to-refresh e barra de endereço
      if (touchAxis === "y") {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  window.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;

      if (touchStartedInScroller && touchAxis === "x") return;
      if (touchStartedInSummary && touchAxis === "y" && canSummaryScroll(dy < 0)) return;

      if (Math.abs(dy) >= 36 && Math.abs(dy) > Math.abs(dx) * 1.15) {
        if (dy < 0) nextScene();
        else prevScene();
      }
    },
    { passive: true }
  );

  // C) Rodinha do Mouse e Trackpad no PC (com proteção contra inércia do trackpad)
  let wheelDeltaAccum = 0;
  let wheelResetTimer = null;

  window.addEventListener(
    "wheel",
    (e) => {
      const inScroller = Boolean(e.target.closest("#s5-scroller"));
      const inSummary = Boolean(e.target.closest("#s6-summary-card"));

      if (inScroller && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (inSummary && canSummaryScroll(e.deltaY > 0)) return;

      e.preventDefault();

      const now = Date.now();
      if (isTransitioning || now < wheelLockUntil) return;

      wheelDeltaAccum += e.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        wheelDeltaAccum = 0;
      }, 140);

      if (Math.abs(wheelDeltaAccum) >= 28) {
        const goNext = wheelDeltaAccum > 0;
        wheelDeltaAccum = 0;
        wheelLockUntil = now + 760;
        if (goNext) nextScene();
        else prevScene();
      }
    },
    { passive: false }
  );

  // D) Teclado (Setas, PageUp/PageDown, Espaço, Home/End)
  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      nextScene();
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      prevScene();
    } else if (e.key === " " && tag !== "BUTTON") {
      e.preventDefault();
      nextScene();
    } else if (e.key === "Home") {
      e.preventDefault();
      goToScene(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToScene(totalScenes - 1);
    } else if (currentIndex === 4 && e.key === "ArrowRight") {
      e.preventDefault();
      scrollToCard(activeCardIndex + 1);
    } else if (currentIndex === 4 && e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToCard(activeCardIndex - 1);
    }
  });

  updateSceneHUD(0);
})();