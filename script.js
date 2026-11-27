/* ==========================================================================
   Pra você, Tia — Scrollytelling Cinematográfico Dourado (7 Cenas + GSAP)
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const backToTopBtn = document.getElementById("back-to-top");

  if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const progressFill = document.getElementById("player-progress-fill");
  const counterEl = document.getElementById("scene-counter");
  const uiS3 = document.getElementById("ui-s3");
  const uiS5 = document.getElementById("ui-s5");
  const uiS6 = document.getElementById("ui-s6");
  const uiS7 = document.getElementById("ui-s7");
  const hotspots = Array.from(document.querySelectorAll("#ui-s3 .hotspot"));
  const s5Viewport = document.getElementById("s5-viewport");
  const s5Track = document.getElementById("s5-track");
  const s5Cards = Array.from(document.querySelectorAll("#s5-track .test-card"));
  const s5Dots = Array.from(document.querySelectorAll("#s5-dots .s5-dot"));
  const sumTabs = Array.from(document.querySelectorAll("#s6-tabs .summary-tab"));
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

  const getSlideX = (index) => {
    if (!s5Viewport || !s5Cards.length) return 0;
    const card = s5Cards[index];
    const vw = s5Viewport.clientWidth;
    const cw = card.offsetWidth;
    const centerLeft = (vw - cw) / 2;
    return -(card.offsetLeft - centerLeft);
  };

  let masterTl = null;
  let lastSceneNum = "01";
  let lastSlideIndex = 0;
  let lastSummaryTab = "sum-tab-1";

  const setActiveHotspot = (activeId) => {
    hotspots.forEach((btn) => {
      btn.classList.toggle("is-active", btn.id === activeId);
    });
  };

  const setActiveSlide = (idx) => {
    if (idx === lastSlideIndex) return;
    lastSlideIndex = idx;
    s5Cards.forEach((card, i) => card.classList.toggle("is-active", i === idx));
    s5Dots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
  };

  const setActiveSummaryTab = (activeId) => {
    if (activeId === lastSummaryTab) return;
    lastSummaryTab = activeId;
    sumTabs.forEach((tab) => {
      const isAct = tab.id === activeId;
      tab.classList.toggle("is-active", isAct);
      tab.setAttribute("aria-selected", isAct ? "true" : "false");
    });
  };

  const buildMasterTimeline = () => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("#title-01", { autoAlpha: 1, yPercent: 0, scale: 1 });
      gsap.set(["#title-02", "#title-03", "#title-04", "#title-05", "#title-06", "#title-07"], {
        autoAlpha: 0,
        yPercent: 18,
        scale: 0.98
      });

      gsap.set("#dog-s1", { autoAlpha: 1, xPercent: 0, yPercent: 0, scale: 1 });
      gsap.set("#dog-s2-pitbull", { autoAlpha: 0, xPercent: -12, yPercent: 9, scale: 1.04 });
      gsap.set("#dog-s2-poodle", { autoAlpha: 0, xPercent: 52, yPercent: 9, scale: 1.04 });
      gsap.set("#dog-s3", { autoAlpha: 0, xPercent: 0, yPercent: 2, scale: 0.94 });
      gsap.set("#dog-s4", { autoAlpha: 0, xPercent: -6, yPercent: 0, scale: 1.03 });

      gsap.set("#s2-divider", { autoAlpha: 0, scaleY: 0 });
      gsap.set("#fg-left", { autoAlpha: 0.45, xPercent: -18, yPercent: 2, scale: 1 });
      gsap.set("#fg-right", { autoAlpha: 0.45, xPercent: 18, yPercent: 2, scale: 1 });
      gsap.set("#bg-sharp", { autoAlpha: 1, scale: 1.0, yPercent: 0 });
      gsap.set("#bg-blur", { autoAlpha: 0, scale: 1.02 });
      gsap.set("#bg-sunset-wash", { opacity: 0 });
      gsap.set("#golden-particles", { autoAlpha: 0 });

      gsap.set(
        [
          "#s1-hook",
          "#s2-tag-pitbull",
          "#s2-tag-poodle",
          "#s2-card",
          "#s3-card",
          "#s4-curve-wrap",
          "#s4-card",
          "#s4-alert",
          "#s5-rule-wrap",
          "#s5-viewport",
          "#s5-dots",
          "#s6-tabs",
          "#s6-summary-card",
          "#s7-card",
          "#back-to-top"
        ],
        { autoAlpha: 0, y: 18 }
      );
      gsap.set(["#s2-down", "#s3-down", "#s4-down", "#s5-down", "#s6-down"], { autoAlpha: 0 });
      gsap.set(["#ui-s3 .hotspot", ".curve-node", ".glass-pill--curve", ".care-pill"], {
        autoAlpha: 0,
        scale: 0.9
      });
      gsap.set(".beat-slide", { autoAlpha: 0, y: 10 });

      const syncTimelineState = () => {
        if (!masterTl) return;
        const t = masterTl.time();
        const L = masterTl.labels;

        let sceneNum = "01";
        if (t >= L["enter-07"] + 0.3) sceneNum = "07";
        else if (t >= L["enter-06"] + 0.3) sceneNum = "06";
        else if (t >= L["enter-05"] + 0.3) sceneNum = "05";
        else if (t >= L["enter-04"] + 0.3) sceneNum = "04";
        else if (t >= L["enter-03"] + 0.3) sceneNum = "03";
        else if (t >= L["enter-02"] + 0.3) sceneNum = "02";

        if (sceneNum !== lastSceneNum) {
          lastSceneNum = sceneNum;
          if (counterEl) counterEl.textContent = `${sceneNum} / 07`;
          uiS3?.classList.toggle("is-interactive", sceneNum === "03");
          uiS5?.classList.toggle("is-interactive", sceneNum === "05");
          uiS6?.classList.toggle("is-interactive", sceneNum === "06");
          uiS7?.classList.toggle("is-interactive", sceneNum === "07");
        }

        if (sceneNum === "03") {
          if (t >= L["s3-polen"] - 0.25) setActiveHotspot("hs-polen");
          else if (t >= L["s3-perfume"] - 0.25) setActiveHotspot("hs-perfume");
          else if (t >= L["s3-saliva"] - 0.25) setActiveHotspot("hs-saliva");
          else setActiveHotspot("");
        } else {
          setActiveHotspot("");
        }

        if (sceneNum === "05") {
          let idx = 0;
          for (let i = 5; i >= 1; i--) {
            if (t >= L[`s5-card-${i}`] - 0.28) {
              idx = i;
              break;
            }
          }
          setActiveSlide(idx);
        }

        if (sceneNum === "06") {
          if (t >= L["s6-actions"] - 0.28) setActiveSummaryTab("sum-tab-2");
          else setActiveSummaryTab("sum-tab-1");
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1 },
        onUpdate: syncTimelineState,
        scrollTrigger: {
          trigger: "#scroll-track",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFill) {
              progressFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
          }
        }
      });

      masterTl = tl;

      // =====================================================================
      // CENA 01 — ABERTURA LIMPA -> GANCHO DA TRANSIÇÃO -> CORTINAS ABREM
      // =====================================================================
      tl.addLabel("scene-01", 0);
      tl.to("#s1-cue", { autoAlpha: 0, y: -12, duration: 0.45 }, 0.15);
      tl.to("#bg-sharp", { scale: 1.03, duration: 0.9, ease: "none" }, 0.2);

      tl.to("#s1-hook", { autoAlpha: 1, y: 0, duration: 0.5 }, 0.55);
      tl.to("#title-01", { yPercent: 14, autoAlpha: 0.9, duration: 0.7 }, 0.55);
      tl.to("#dog-s1", { scale: 1.04, duration: 0.7 }, 0.55);
      tl.addLabel("s1-hook", 1.15);
      tl.to({}, { duration: 0.45 }, 1.15);

      // =====================================================================
      // CENA 02 — O TIPO DE PELO (PITBULL 3/4 ESQ + POODLE CREME DIR)
      // =====================================================================
      tl.addLabel("enter-02");
      tl.to("#s1-hook", { autoAlpha: 0, y: 16, duration: 0.4 }, "enter-02");
      tl.to("#title-01", { yPercent: 38, autoAlpha: 0, duration: 0.55 }, "enter-02");
      tl.to("#fg-left", { xPercent: -98, autoAlpha: 0, duration: 0.8 }, "enter-02");
      tl.to("#fg-right", { xPercent: 98, autoAlpha: 0, duration: 0.8 }, "enter-02");

      tl.to("#bg-sharp", { scale: 1.05, duration: 0.95 }, "enter-02+=0.1");
      tl.to("#dog-s1", { autoAlpha: 0, xPercent: -18, scale: 1.06, duration: 0.75 }, "enter-02+=0.05");
      tl.to("#dog-s2-pitbull", { autoAlpha: 1, xPercent: -23, yPercent: 9, scale: 1.04, duration: 0.85 }, "enter-02+=0.12");
      tl.to("#dog-s2-poodle", { autoAlpha: 1, xPercent: 22, yPercent: 9, scale: 1.04, duration: 0.85 }, "enter-02+=0.12");
      tl.to("#s2-divider", { autoAlpha: 1, scaleY: 1, duration: 0.65 }, "enter-02+=0.25");
      tl.to("#title-02", { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.75 }, "enter-02+=0.25");

      tl.to(["#s2-card", "#s2-down"], { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-02+=0.55");
      tl.to("#s2-tag-pitbull", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-02+=0.55");
      tl.to("#s2-b1", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-02+=0.6");
      tl.addLabel("scene-02", "enter-02+=1.1");
      tl.to({}, { duration: 0.55 });

      tl.to("#s2-b1", { autoAlpha: 0, y: -8, duration: 0.35 });
      tl.to("#s2-tag-pitbull", { autoAlpha: 0.78, duration: 0.35 }, "<");
      tl.to("#s2-tag-poodle", { autoAlpha: 1, y: 0, duration: 0.45 }, "<0.15");
      tl.to("#s2-b2", { autoAlpha: 1, y: 0, duration: 0.45 }, "<");
      tl.addLabel("s2-poodle");
      tl.to({}, { duration: 0.55 });

      tl.to("#s2-b2", { autoAlpha: 0, y: -8, duration: 0.35 });
      tl.to("#s2-tag-poodle", { autoAlpha: 0.82, duration: 0.35 }, "<");
      tl.to("#s2-b3", { autoAlpha: 1, y: 0, duration: 0.45 }, "<0.15");
      tl.addLabel("s2-viralata");
      tl.to({}, { duration: 0.55 });

      // =====================================================================
      // CENA 03 — O QUE VEM NO PELO (CLOSE-UP + 3 HOTSPOTS +)
      // =====================================================================
      tl.addLabel("enter-03");
      tl.to(["#s2-tag-pitbull", "#s2-tag-poodle", "#s2-card", "#s2-down"], { autoAlpha: 0, y: 16, duration: 0.4 }, "enter-03");
      tl.to("#s2-divider", { autoAlpha: 0, scaleY: 0, duration: 0.35 }, "enter-03");
      tl.to("#title-02", { autoAlpha: 0, yPercent: 18, duration: 0.45 }, "enter-03");
      tl.to("#dog-s2-poodle", { autoAlpha: 0, xPercent: 58, duration: 0.65 }, "enter-03");
      tl.to("#dog-s2-pitbull", { autoAlpha: 0, xPercent: -6, duration: 0.65 }, "enter-03");

      tl.to("#bg-blur", { autoAlpha: 0.18, duration: 0.85 }, "enter-03+=0.1");
      tl.to("#golden-particles", { autoAlpha: 0.85, duration: 0.75 }, "enter-03+=0.18");
      tl.to("#dog-s3", { autoAlpha: 1, xPercent: 0, yPercent: 0, scale: 1.0, duration: 0.85 }, "enter-03+=0.14");
      tl.to("#title-03", { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.75 }, "enter-03+=0.2");

      tl.to(["#s3-card", "#s3-down"], { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-03+=0.5");
      tl.to("#s3-b0", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-03+=0.52");
      tl.to(["#hs-perfume", "#hs-saliva", "#hs-polen"], {
        autoAlpha: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.45
      }, "enter-03+=0.5");
      tl.addLabel("scene-03", "enter-03+=1.05");
      tl.to({}, { duration: 0.45 });

      tl.to("#s3-b0", { autoAlpha: 0, y: -8, duration: 0.28 });
      tl.to("#s3-b1", { autoAlpha: 1, y: 0, duration: 0.38 }, "<0.16");
      tl.addLabel("s3-saliva");
      tl.to({}, { duration: 0.55 });

      tl.to("#s3-b1", { autoAlpha: 0, y: -8, duration: 0.28 });
      tl.to("#s3-b2", { autoAlpha: 1, y: 0, duration: 0.38 }, "<0.16");
      tl.addLabel("s3-perfume");
      tl.to({}, { duration: 0.55 });

      tl.to("#s3-b2", { autoAlpha: 0, y: -8, duration: 0.28 });
      tl.to("#s3-b3", { autoAlpha: 1, y: 0, duration: 0.38 }, "<0.16");
      tl.addLabel("s3-polen");
      tl.to({}, { duration: 0.55 });

      // =====================================================================
      // CENA 04 — A SENSIBILIDADE PODE AUMENTAR (ORELHA INTEIRA + CURVA)
      // =====================================================================
      tl.addLabel("enter-04");
      tl.to(["#hs-perfume", "#hs-saliva", "#hs-polen"], { autoAlpha: 0, scale: 0.85, duration: 0.38 }, "enter-04");
      tl.to(["#s3-card", "#s3-down"], { autoAlpha: 0, y: 16, duration: 0.38 }, "enter-04");
      tl.to("#title-03", { autoAlpha: 0, yPercent: 18, duration: 0.42 }, "enter-04");
      tl.to("#golden-particles", { autoAlpha: 0, duration: 0.45 }, "enter-04");
      tl.to("#bg-blur", { autoAlpha: 0.1, duration: 0.75 }, "enter-04");
      tl.to("#bg-sunset-wash", { opacity: 0.55, duration: 0.8 }, "enter-04");

      tl.to("#dog-s3", { autoAlpha: 0, xPercent: 18, scale: 0.86, duration: 0.72 }, "enter-04");
      tl.to("#dog-s4", { autoAlpha: 1, xPercent: 0, yPercent: 0, scale: 1.0, duration: 0.85 }, "enter-04+=0.12");
      tl.to("#title-04", { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.72 }, "enter-04+=0.18");

      tl.to("#s4-curve-wrap", { autoAlpha: 1, y: 0, duration: 0.38 }, "enter-04+=0.35");
      tl.to(["#s4-card", "#s4-down"], { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-04+=0.4");
      tl.to("#s4-b1", { autoAlpha: 1, y: 0, duration: 0.42 }, "enter-04+=0.45");

      if (memoryPath && memoryGlow) {
        tl.to([memoryPath, memoryGlow], {
          strokeDashoffset: 0,
          duration: 1.45,
          ease: "power1.inOut"
        }, "enter-04+=0.45");
      }

      tl.to(["#node-c1", "#lbl-c1"], { autoAlpha: 1, scale: 1, duration: 0.35 }, "enter-04+=0.6");
      tl.to(["#node-c2", "#lbl-c2"], { autoAlpha: 1, scale: 1, duration: 0.35 }, "enter-04+=1.0");
      tl.to(["#node-c3", "#lbl-c3"], { autoAlpha: 1, scale: 1, duration: 0.35 }, "enter-04+=1.4");
      tl.addLabel("scene-04", "enter-04+=1.75");
      tl.to({}, { duration: 0.35 });

      tl.to("#s4-b1", { autoAlpha: 0, y: -8, duration: 0.32 });
      tl.to("#s4-b2", { autoAlpha: 1, y: 0, duration: 0.42 }, "<0.15");
      tl.to("#s4-alert", { autoAlpha: 1, y: 0, duration: 0.5 }, "<0.1");
      tl.addLabel("s4-alert");
      tl.to({}, { duration: 0.65 });

      // =====================================================================
      // CENA 05 — TESTES QUE VOCÊ PODE FAZER (6 CARDS CENTRALIZADOS)
      // =====================================================================
      tl.addLabel("enter-05");
      tl.to(["#s4-curve-wrap", "#s4-card", "#s4-alert", "#s4-down"], { autoAlpha: 0, y: 16, duration: 0.42 }, "enter-05");
      tl.to("#title-04", { autoAlpha: 0, yPercent: 18, duration: 0.42 }, "enter-05");
      tl.to("#dog-s4", { autoAlpha: 0, xPercent: 12, duration: 0.6 }, "enter-05");
      tl.to("#bg-sunset-wash", { opacity: 0, duration: 0.75 }, "enter-05");
      tl.to("#bg-blur", { autoAlpha: 0.5, duration: 0.8 }, "enter-05");

      tl.to("#title-05", { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.68 }, "enter-05+=0.2");
      tl.to("#s5-rule-wrap", { autoAlpha: 1, y: 0, duration: 0.48 }, "enter-05+=0.3");
      tl.to("#s5-viewport", { autoAlpha: 1, y: 0, duration: 0.5 }, "enter-05+=0.38");
      tl.to(["#s5-dots", "#s5-down"], { autoAlpha: 1, duration: 0.42 }, "enter-05+=0.45");
      tl.to(s5Track, { x: () => getSlideX(0), duration: 0.35, ease: "none" }, "enter-05+=0.5");

      tl.addLabel("scene-05", "enter-05+=0.92");
      tl.addLabel("s5-card-0", "enter-05+=0.92");
      tl.to({}, { duration: 0.45 });

      tl.to(s5Track, { x: () => getSlideX(1), duration: 0.56, ease: "none" });
      tl.addLabel("s5-card-1");
      tl.to({}, { duration: 0.45 });

      tl.to(s5Track, { x: () => getSlideX(2), duration: 0.56, ease: "none" });
      tl.addLabel("s5-card-2");
      tl.to({}, { duration: 0.45 });

      tl.to(s5Track, { x: () => getSlideX(3), duration: 0.56, ease: "none" });
      tl.addLabel("s5-card-3");
      tl.to({}, { duration: 0.45 });

      tl.to(s5Track, { x: () => getSlideX(4), duration: 0.56, ease: "none" });
      tl.addLabel("s5-card-4");
      tl.to({}, { duration: 0.45 });

      tl.to(s5Track, { x: () => getSlideX(5), duration: 0.56, ease: "none" });
      tl.addLabel("s5-card-5");
      tl.to({}, { duration: 0.55 });

      // =====================================================================
      // CENA 06 — EM RESUMO (2 ABAS INTERATIVAS SOBRE O CAMPO CREMOSO)
      // =====================================================================
      tl.addLabel("enter-06");
      tl.to(s5Track, { x: () => getSlideX(5) - 180, duration: 0.45 }, "enter-06");
      tl.to(["#s5-viewport", "#s5-dots", "#s5-rule-wrap", "#s5-down"], { autoAlpha: 0, y: 16, duration: 0.42 }, "enter-06");
      tl.to("#title-05", { autoAlpha: 0, yPercent: 18, duration: 0.42 }, "enter-06");
      tl.to("#bg-blur", { autoAlpha: 0.45, duration: 0.6 }, "enter-06");

      tl.to("#title-06", { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.68 }, "enter-06+=0.2");
      tl.to("#s6-tabs", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-06+=0.32");
      tl.to(["#s6-summary-card", "#s6-down"], { autoAlpha: 1, y: 0, duration: 0.5 }, "enter-06+=0.4");
      tl.to("#sum-panel-1", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-06+=0.45");
      tl.addLabel("scene-06", "enter-06+=0.95");
      tl.addLabel("s6-causes", "enter-06+=0.95");
      tl.to({}, { duration: 0.65 });

      // Aba 2: Como descobrir e aliviar
      tl.to("#sum-panel-1", { autoAlpha: 0, y: -10, duration: 0.35 });
      tl.to("#sum-panel-2", { autoAlpha: 1, y: 0, duration: 0.45 }, "<0.16");
      tl.addLabel("s6-actions");
      tl.to({}, { duration: 0.65 });

      // =====================================================================
      // CENA 07 — SEM PERDER O CARINHO + FECHAMENTO PESSOAL
      // =====================================================================
      tl.addLabel("enter-07");
      tl.to(["#s6-tabs", "#s6-summary-card", "#s6-down"], { autoAlpha: 0, y: 16, duration: 0.42 }, "enter-07");
      tl.to("#title-06", { autoAlpha: 0, yPercent: 18, duration: 0.42 }, "enter-07");
      tl.to("#bg-blur", { autoAlpha: 0, duration: 0.8 }, "enter-07+=0.05");
      tl.to("#bg-sharp", { scale: 1.0, yPercent: 0, duration: 0.8 }, "enter-07+=0.05");

      tl.to("#fg-left", { xPercent: -18, autoAlpha: 0.45, duration: 0.8 }, "enter-07+=0.15");
      tl.to("#fg-right", { xPercent: 18, autoAlpha: 0.45, duration: 0.8 }, "enter-07+=0.15");
      tl.to("#dog-s1", { xPercent: 0, yPercent: 4, scale: 0.96, duration: 0.06 }, "enter-07+=0.26");
      tl.to("#dog-s1", { autoAlpha: 1, yPercent: 0, scale: 1.0, duration: 0.78 }, "enter-07+=0.34");
      tl.to("#title-07", { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.72 }, "enter-07+=0.28");

      tl.to("#s7-card", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-07+=0.6");
      tl.to("#s7-b1", { autoAlpha: 1, y: 0, duration: 0.45 }, "enter-07+=0.65");
      tl.to([".care-pill--1", ".care-pill--2", ".care-pill--3"], {
        autoAlpha: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.45
      }, "enter-07+=0.65");
      tl.addLabel("scene-07", "enter-07+=1.15");
      tl.addLabel("s7-tips", "enter-07+=1.15");
      tl.to({}, { duration: 0.5 });

      tl.to("#s7-b1", { autoAlpha: 0, y: -8, duration: 0.35 });
      tl.to("#s7-b2", { autoAlpha: 1, y: 0, duration: 0.45 }, "<0.15");
      tl.to([".care-pill--4", ".care-pill--5"], {
        autoAlpha: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.45
      }, "<");
      tl.to({}, { duration: 0.55 });

      tl.to([".care-pill--4", ".care-pill--5"], { autoAlpha: 0, scale: 0.9, duration: 0.35 });
      tl.to("#s7-b2", { autoAlpha: 0, y: -8, duration: 0.35 }, "<");
      tl.to("#s7-b3", { autoAlpha: 1, y: 0, duration: 0.45 }, "<0.18");
      tl.to("#back-to-top", { autoAlpha: 1, y: 0, duration: 0.45 }, "<");
      tl.addLabel("s7-close");
      tl.to({}, { duration: 0.35 });
    });
  };

  hotspots.forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.dataset.label;
      if (!masterTl || !masterTl.scrollTrigger || !label) return;
      const targetScroll = masterTl.scrollTrigger.labelToScroll(label);
      gsap.to(window, {
        scrollTo: { y: targetScroll, autoKill: false },
        duration: 0.65,
        ease: "power2.out"
      });
    });
  });

  s5Dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide);
      if (!masterTl || !masterTl.scrollTrigger || Number.isNaN(idx)) return;
      const targetScroll = masterTl.scrollTrigger.labelToScroll(`s5-card-${idx}`);
      gsap.to(window, {
        scrollTo: { y: targetScroll, autoKill: false },
        duration: 0.65,
        ease: "power2.out"
      });
    });
  });

  sumTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const label = tab.dataset.label;
      if (!masterTl || !masterTl.scrollTrigger || !label) return;
      const targetScroll = masterTl.scrollTrigger.labelToScroll(label);
      gsap.to(window, {
        scrollTo: { y: targetScroll, autoKill: false },
        duration: 0.6,
        ease: "power2.out"
      });
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      gsap.to(window, {
        scrollTo: { y: 0, autoKill: false },
        duration: 1.5,
        ease: "power2.inOut"
      });
    });
  }

  buildMasterTimeline();

  const refreshAfterReady = () => ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshAfterReady);
  }
  window.addEventListener("load", refreshAfterReady);
})();
