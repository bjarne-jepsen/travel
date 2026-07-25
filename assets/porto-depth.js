(() => {
  "use strict";

  if (window.__portoDepthLoaded) return;
  window.__portoDepthLoaded = true;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  const areas = [
    {
      id: "foz",
      name: "Foz",
      elevation: 29,
      effort: "Easy",
      effortKey: "easy",
      note: "Flatter waterfront",
      x: -3.25,
      z: -0.15,
      width: 1.7,
      depth: 1.65,
      label: [7, 50],
    },
    {
      id: "cedofeita",
      name: "Cedofeita",
      elevation: 76,
      effort: "Easy–moderate",
      effortKey: "easy",
      note: "Level once uphill",
      x: -1.35,
      z: 0.75,
      width: 1.85,
      depth: 1.55,
      label: [28, 20],
    },
    {
      id: "baixa",
      name: "Baixa",
      elevation: 80,
      effort: "Moderate",
      effortKey: "moderate",
      note: "Long gradual slopes",
      x: 0.45,
      z: 0.72,
      width: 1.45,
      depth: 1.45,
      label: [52, 24],
    },
    {
      id: "bonfim",
      name: "Bonfim",
      elevation: 110,
      effort: "Moderate",
      effortKey: "moderate",
      note: "High, broad avenues",
      x: 2.25,
      z: 0.8,
      width: 1.85,
      depth: 1.6,
      label: [75, 16],
    },
    {
      id: "miragaia",
      name: "Miragaia",
      elevation: 12,
      effort: "Demanding",
      effortKey: "demanding",
      note: "Steep exits",
      x: -1.0,
      z: -0.92,
      width: 1.6,
      depth: 1.15,
      label: [29, 57],
    },
    {
      id: "ribeira",
      name: "Ribeira",
      elevation: 18,
      effort: "Demanding",
      effortKey: "demanding",
      note: "Cobbles and climbs",
      x: 0.45,
      z: -1.05,
      width: 1.35,
      depth: 1.0,
      label: [50, 62],
    },
    {
      id: "se",
      name: "Sé",
      elevation: 67,
      effort: "Demanding",
      effortKey: "demanding",
      note: "Short, steep lanes",
      x: 1.25,
      z: -0.22,
      width: 1.05,
      depth: 1.2,
      label: [63, 45],
    },
    {
      id: "gaia",
      name: "Gaia ridge",
      elevation: 48,
      effort: "Demanding",
      effortKey: "demanding",
      note: "Sharp river ascent",
      x: 0.7,
      z: -2.38,
      width: 2.55,
      depth: 1.15,
      label: [53, 80],
    },
  ];

  const style = document.createElement("style");
  style.dataset.portoDepth = "true";
  style.textContent = `
    .porto-relief {
      width: var(--page);
      min-height: 720px;
      margin: 0 auto;
      border-right: 1px solid var(--ink);
      border-bottom: 1px solid var(--ink);
      border-left: 1px solid var(--ink);
      display: grid;
      grid-template-columns: minmax(360px, .82fr) minmax(0, 1.18fr);
      background: var(--paper-light);
      overflow: hidden;
    }
    .porto-relief-copy {
      position: relative;
      z-index: 3;
      border-right: 1px solid var(--ink);
      padding: clamp(42px, 4.4vw, 72px);
      background:
        linear-gradient(135deg, transparent 0 79%, rgba(22,79,107,.07) 79% 79.5%, transparent 79.5%),
        var(--paper-light);
    }
    .porto-relief-copy h2 {
      max-width: 580px;
      margin: 0;
      font-family: var(--display);
      font-size: clamp(48px, 5vw, 76px);
      font-weight: 400;
      line-height: .94;
      letter-spacing: -.055em;
    }
    .porto-relief-copy > p:not(.eyebrow):not(.porto-relief-source) {
      max-width: 480px;
      margin: 24px 0 0;
      color: var(--ink-soft);
      font-family: var(--display);
      font-size: 18px;
      line-height: 1.45;
    }
    .porto-relief-key {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 16px;
      margin-top: 26px;
      color: var(--ink-soft);
      font-size: 9px;
      font-weight: 800;
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    .porto-relief-key span {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
    .porto-relief-key i,
    .porto-area-row i {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--effort);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--effort), transparent 82%);
    }
    .is-easy { --effort: #6f9677; }
    .is-moderate { --effort: #c19848; }
    .is-demanding { --effort: #b75c3d; }
    .porto-area-table {
      margin-top: 28px;
      border-top: 1px solid rgba(23,34,36,.28);
    }
    .porto-area-row {
      width: 100%;
      border: 0;
      border-bottom: 1px solid rgba(23,34,36,.2);
      display: grid;
      grid-template-columns: 14px minmax(88px, 1fr) 42px minmax(100px, auto);
      align-items: center;
      gap: 9px;
      padding: 10px 3px;
      color: var(--ink);
      background: transparent;
      text-align: left;
      cursor: default;
    }
    .porto-area-row strong {
      font-family: var(--display);
      font-size: 15px;
      font-weight: 500;
    }
    .porto-area-row b {
      color: var(--ink-soft);
      font-size: 10px;
      font-variant-numeric: tabular-nums;
    }
    .porto-area-row small {
      color: var(--ink-soft);
      font-size: 8px;
      font-weight: 800;
      letter-spacing: .08em;
      text-align: right;
      text-transform: uppercase;
    }
    .porto-area-row:hover,
    .porto-area-row:focus-visible,
    .porto-area-row.is-active {
      outline: 0;
      background: rgba(22,79,107,.07);
    }
    .porto-relief-source {
      margin: 18px 0 0;
      color: var(--ink-soft);
      font-size: 9px;
      line-height: 1.55;
    }
    .porto-relief-source a {
      font-weight: 800;
      text-decoration: underline;
      text-underline-offset: 2px;
    }
    .porto-relief-stage {
      position: relative;
      min-height: 720px;
      overflow: hidden;
      isolation: isolate;
      background:
        radial-gradient(circle at 60% 30%, rgba(193,152,72,.14), transparent 31%),
        linear-gradient(150deg, #103b50 0%, #164f6b 58%, #0c2c3b 100%);
    }
    .porto-relief-stage::before {
      position: absolute;
      z-index: 0;
      inset: 0;
      background:
        linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
      background-size: 46px 46px;
      content: "";
      mask-image: linear-gradient(to bottom, transparent, #000 24%, #000);
    }
    .porto-relief-stage canvas {
      position: absolute;
      z-index: 1;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: saturate(.88) contrast(1.02);
    }
    .porto-relief.is-fallback .porto-relief-stage::after {
      position: absolute;
      z-index: 1;
      inset: 20% 10% 15%;
      border: 1px solid rgba(255,255,255,.3);
      background:
        linear-gradient(168deg, transparent 0 56%, rgba(98,151,169,.48) 56% 64%, transparent 64%),
        linear-gradient(26deg, #6f9677 0 24%, #c19848 24% 52%, #b75c3d 52% 72%, #c19848 72%);
      content: "";
      clip-path: polygon(4% 32%, 34% 16%, 70% 23%, 96% 12%, 91% 73%, 62% 82%, 30% 70%, 7% 88%);
      transform: perspective(720px) rotateX(56deg) rotateZ(-4deg);
    }
    .porto-map-label {
      position: absolute;
      z-index: 4;
      left: var(--x);
      top: var(--y);
      display: grid;
      gap: 1px;
      color: #fff;
      pointer-events: none;
      transform: translate(-50%, -50%);
      text-shadow: 0 1px 10px rgba(0,0,0,.55);
      transition: opacity .18s, transform .18s;
    }
    .porto-map-label b {
      font-family: var(--display);
      font-size: 15px;
      font-weight: 400;
    }
    .porto-map-label small {
      font-size: 8px;
      font-weight: 800;
      letter-spacing: .08em;
      text-transform: uppercase;
    }
    .porto-map-label.is-active {
      transform: translate(-50%, -50%) scale(1.12);
    }
    .porto-river-label {
      position: absolute;
      z-index: 4;
      left: 48%;
      top: 71%;
      color: rgba(255,255,255,.72);
      font-size: 8px;
      font-weight: 800;
      letter-spacing: .22em;
      pointer-events: none;
      text-transform: uppercase;
      transform: rotate(-7deg);
    }
    .porto-hotel-marker {
      position: absolute;
      z-index: 5;
      left: 55%;
      top: 40%;
      display: grid;
      grid-template-columns: 10px auto;
      gap: 3px 7px;
      align-items: center;
      color: #fff;
      pointer-events: none;
      text-shadow: 0 1px 10px rgba(0,0,0,.55);
    }
    .porto-hotel-marker::before {
      grid-row: 1 / 3;
      width: 8px;
      height: 8px;
      border: 2px solid #fff;
      border-radius: 50%;
      background: var(--wine);
      content: "";
      box-shadow: 0 0 0 6px rgba(255,255,255,.13);
    }
    .porto-hotel-marker b {
      font-family: var(--display);
      font-size: 15px;
      font-weight: 400;
    }
    .porto-hotel-marker small {
      font-size: 8px;
      font-weight: 800;
      letter-spacing: .08em;
      text-transform: uppercase;
    }
    .porto-relief-index,
    .porto-relief-scale {
      position: absolute;
      z-index: 4;
      border: 1px solid rgba(255,255,255,.42);
      color: rgba(255,255,255,.9);
      padding: 9px 11px;
      font-size: 8px;
      font-weight: 800;
      letter-spacing: .1em;
      text-transform: uppercase;
      backdrop-filter: blur(8px);
      background: rgba(16,59,80,.34);
    }
    .porto-relief-index { right: 18px; top: 18px; }
    .porto-relief-scale { right: 18px; bottom: 18px; }
    .place-card.depth-card {
      --depth-x: 0deg;
      --depth-y: 0deg;
      position: relative;
      z-index: 1;
      transform: perspective(1100px) rotateX(var(--depth-x)) rotateY(var(--depth-y));
      transform-style: preserve-3d;
      transition: transform .24s cubic-bezier(.2,.7,.2,1), box-shadow .24s;
      will-change: transform;
    }
    .place-card.depth-card.is-tilting {
      z-index: 4;
      box-shadow: 0 22px 45px rgba(23,34,36,.16);
      transition-duration: .08s;
    }
    .hero.depth-reactive {
      --hero-depth-x: 0px;
      --hero-depth-y: 0px;
    }
    .hero.depth-reactive .hero-image img {
      transform: scale(1.035) translate3d(var(--hero-depth-x), var(--hero-depth-y), 0);
      transition: transform .42s cubic-bezier(.2,.7,.2,1);
      will-change: transform;
    }
    @media (max-width: 1000px) {
      .porto-relief {
        grid-template-columns: 1fr;
      }
      .porto-relief-copy {
        border-right: 0;
        border-bottom: 1px solid var(--ink);
      }
      .porto-area-table {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }
      .porto-area-row:nth-child(odd) {
        border-right: 1px solid rgba(23,34,36,.2);
        padding-right: 13px;
      }
      .porto-area-row:nth-child(even) {
        padding-left: 13px;
      }
      .porto-relief-stage {
        min-height: 610px;
      }
    }
    @media (max-width: 600px) {
      .porto-relief {
        width: calc(100vw - 24px);
        min-height: 0;
      }
      .porto-relief-copy {
        padding: 42px 25px;
      }
      .porto-relief-copy h2 {
        font-size: 50px;
      }
      .porto-area-table {
        display: block;
      }
      .porto-area-row:nth-child(odd) {
        border-right: 0;
        padding-right: 3px;
      }
      .porto-area-row:nth-child(even) {
        padding-left: 3px;
      }
      .porto-relief-stage {
        min-height: 490px;
      }
      .porto-map-label b,
      .porto-hotel-marker b { font-size: 12px; }
      .porto-map-label small,
      .porto-hotel-marker small { font-size: 7px; }
      .porto-relief-index { display: none; }
    }
    @media (prefers-reduced-motion: reduce) {
      .place-card.depth-card,
      .hero.depth-reactive .hero-image img {
        transform: none !important;
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  const template = () => {
    const section = document.createElement("section");
    section.className = "porto-relief";
    section.setAttribute("aria-labelledby", "porto-relief-title");
    section.innerHTML = `
      <div class="porto-relief-copy">
        <p class="eyebrow">Porto terrain / walking effort</p>
        <h2 id="porto-relief-title">Read the city before you climb.</h2>
        <p>Height shows sampled elevation. Color describes the likely walking effort within—or out of—each area, accounting for slopes, cobbles and steep historic lanes.</p>
        <div class="porto-relief-key" aria-label="Walking effort legend">
          <span class="is-easy"><i></i> Easier</span>
          <span class="is-moderate"><i></i> Moderate</span>
          <span class="is-demanding"><i></i> Demanding</span>
        </div>
        <div class="porto-area-table" role="list" aria-label="Area elevation and walking effort">
          ${areas
            .map(
              (area) => `
                <button class="porto-area-row is-${area.effortKey}" type="button" role="listitem" data-area="${area.id}">
                  <i aria-hidden="true"></i>
                  <strong>${area.name}</strong>
                  <b>${area.elevation} m</b>
                  <small>${area.effort}</small>
                </button>
              `,
            )
            .join("")}
        </div>
        <p class="porto-relief-source">
          Elevation is sampled from the 90 m Copernicus DEM via
          <a href="https://open-meteo.com/en/docs/elevation-api" target="_blank" rel="noreferrer">Open-Meteo ↗</a>.
          Walking effort is a Field Notes estimate, not an accessible-route guarantee.
        </p>
      </div>
      <div class="porto-relief-stage" aria-label="Simplified three-dimensional terrain map of Porto">
        <span class="porto-relief-index">North ↑ / simplified area map</span>
        ${areas
          .map(
            (area) => `
              <span class="porto-map-label" data-map-label="${area.id}" style="--x:${area.label[0]}%;--y:${area.label[1]}%">
                <b>${area.name}</b>
                <small>${area.elevation} m · ${area.effort}</small>
              </span>
            `,
          )
          .join("")}
        <span class="porto-river-label">Douro River</span>
        <span class="porto-hotel-marker"><b>Your hotel</b><small>Rua das Flores · 73 m</small></span>
        <span class="porto-relief-scale">Relative relief ×5</span>
      </div>
    `;
    return section;
  };

  function createRelief(section) {
    const stage = section.querySelector(".porto-relief-stage");
    if (!window.OGL || !stage) {
      section.classList.add("is-fallback");
      return () => {};
    }

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    const areaMeshes = new Map();
    const activeTargets = new Map();

    try {
      const { Renderer, Camera, Transform, Box, Program, Mesh, Color } = window.OGL;
      const renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.6),
      });
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      gl.canvas.setAttribute("aria-hidden", "true");
      stage.prepend(gl.canvas);

      const camera = new Camera(gl, { fov: 32, near: 0.1, far: 100 });
      camera.position.set(0, 7.5, 8.7);
      camera.lookAt([0, 0.15, -0.7]);

      const scene = new Transform();
      const terrain = new Transform();
      terrain.setParent(scene);
      terrain.rotation.y = -0.08;

      const geometry = new Box(gl, { width: 1, height: 1, depth: 1 });
      const vertex = `
        attribute vec3 position;
        attribute vec3 normal;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform mat3 normalMatrix;
        varying vec3 vNormal;
        varying float vHeight;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vHeight = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `;
      const fragment = `
        precision highp float;
        uniform vec3 uColor;
        uniform float uLift;
        varying vec3 vNormal;
        varying float vHeight;
        void main() {
          vec3 lightDirection = normalize(vec3(-0.35, 0.9, 0.5));
          float light = dot(normalize(vNormal), lightDirection) * 0.22 + 0.78;
          float topLift = smoothstep(0.12, 0.5, vHeight) * 0.06;
          gl_FragColor = vec4(uColor * (light + topLift + uLift), 1.0);
        }
      `;
      const colors = {
        easy: new Color(0.43, 0.59, 0.47),
        moderate: new Color(0.76, 0.6, 0.28),
        demanding: new Color(0.72, 0.36, 0.24),
        river: new Color(0.22, 0.48, 0.59),
        base: new Color(0.06, 0.19, 0.25),
      };
      const createProgram = (color, lift = 0) =>
        new Program(gl, {
          vertex,
          fragment,
          transparent: false,
          cullFace: gl.BACK,
          uniforms: {
            uColor: { value: color },
            uLift: { value: lift },
          },
        });

      const base = new Mesh(gl, {
        geometry,
        program: createProgram(colors.base),
      });
      base.scale.set(8.5, 0.08, 5.65);
      base.position.set(0, -0.09, -0.75);
      base.setParent(terrain);

      const river = new Mesh(gl, {
        geometry,
        program: createProgram(colors.river, 0.04),
      });
      river.scale.set(8.3, 0.035, 0.58);
      river.position.set(0, 0.005, -1.72);
      river.rotation.y = -0.07;
      river.setParent(terrain);

      for (const area of areas) {
        const visualHeight = 0.16 + (area.elevation / 110) * 0.82;
        const mesh = new Mesh(gl, {
          geometry,
          program: createProgram(colors[area.effortKey]),
        });
        mesh.scale.set(area.width, visualHeight, area.depth);
        mesh.position.set(area.x, visualHeight / 2, area.z);
        mesh.rotation.y = ((area.x + area.z) % 0.18) * 0.16;
        mesh.setParent(terrain);
        mesh.userData = { baseHeight: visualHeight };
        areaMeshes.set(area.id, mesh);
        activeTargets.set(area.id, 0);
      }

      const rows = section.querySelectorAll(".porto-area-row");
      const labels = section.querySelectorAll(".porto-map-label");
      const setActive = (id, active) => {
        activeTargets.set(id, active ? 1 : 0);
        section
          .querySelector(`[data-map-label="${id}"]`)
          ?.classList.toggle("is-active", active);
        section
          .querySelector(`[data-area="${id}"]`)
          ?.classList.toggle("is-active", active);
      };
      rows.forEach((row) => {
        const id = row.dataset.area;
        row.addEventListener("pointerenter", () => setActive(id, true));
        row.addEventListener("pointerleave", () => setActive(id, false));
        row.addEventListener("focus", () => setActive(id, true));
        row.addEventListener("blur", () => setActive(id, false));
      });

      const resize = () => {
        const { width, height } = stage.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height);
        camera.perspective({ aspect: width / height });
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(stage);
      resize();

      const onPointerMove = (event) => {
        const rect = stage.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
      };
      if (finePointer.matches && !reduceMotion.matches) {
        stage.addEventListener("pointermove", onPointerMove);
        stage.addEventListener("pointerleave", onPointerLeave);
      }

      const render = () => {
        pointerX += (targetX - pointerX) * 0.045;
        pointerY += (targetY - pointerY) * 0.045;
        terrain.rotation.y = -0.08 + pointerX * 0.055;
        terrain.rotation.x = pointerY * 0.025;

        areaMeshes.forEach((mesh, id) => {
          const target = activeTargets.get(id) || 0;
          const current = mesh.program.uniforms.uLift.value;
          mesh.program.uniforms.uLift.value += (target * 0.16 - current) * 0.12;
          const scaleTarget = 1 + target * 0.055;
          mesh.scale.x += (areas.find((area) => area.id === id).width * scaleTarget - mesh.scale.x) * 0.12;
          mesh.scale.z += (areas.find((area) => area.id === id).depth * scaleTarget - mesh.scale.z) * 0.12;
        });

        renderer.render({ scene, camera });
        if (!reduceMotion.matches && section.isConnected) {
          frame = requestAnimationFrame(render);
        }
      };
      render();

      return () => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        stage.removeEventListener("pointermove", onPointerMove);
        stage.removeEventListener("pointerleave", onPointerLeave);
        labels.forEach((label) => label.classList.remove("is-active"));
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    } catch (error) {
      section.classList.add("is-fallback");
      console.warn("Porto terrain fallback enabled.", error);
      return () => {};
    }
  }

  let reliefSection = null;
  let disposeRelief = null;

  const ensureRelief = () => {
    if (reliefSection && !reliefSection.isConnected) {
      disposeRelief?.();
      reliefSection = null;
      disposeRelief = null;
    }
    if (reliefSection) return;

    const dispatch = document.querySelector(".dispatch-strip");
    if (!dispatch) return;

    reliefSection = template();
    dispatch.insertAdjacentElement("afterend", reliefSection);
    disposeRelief = createRelief(reliefSection);
  };

  const enhancedCards = new WeakSet();
  const enhanceDepth = () => {
    document.querySelectorAll(".place-card").forEach((card) => {
      if (enhancedCards.has(card)) return;
      enhancedCards.add(card);
      card.classList.add("depth-card");
      if (!finePointer.matches || reduceMotion.matches) return;

      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--depth-x", `${(-y * 2.2).toFixed(2)}deg`);
        card.style.setProperty("--depth-y", `${(x * 2.2).toFixed(2)}deg`);
        card.classList.add("is-tilting");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--depth-x", "0deg");
        card.style.setProperty("--depth-y", "0deg");
        card.classList.remove("is-tilting");
      });
    });

    const hero = document.querySelector(".hero");
    if (hero && !hero.dataset.depthReady) {
      hero.dataset.depthReady = "true";
      hero.classList.add("depth-reactive");
      if (finePointer.matches && !reduceMotion.matches) {
        hero.addEventListener("pointermove", (event) => {
          const rect = hero.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width - 0.5) * -9;
          const y = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
          hero.style.setProperty("--hero-depth-x", `${x.toFixed(2)}px`);
          hero.style.setProperty("--hero-depth-y", `${y.toFixed(2)}px`);
        });
        hero.addEventListener("pointerleave", () => {
          hero.style.setProperty("--hero-depth-x", "0px");
          hero.style.setProperty("--hero-depth-y", "0px");
        });
      }
    }
  };

  let scheduled = false;
  const refresh = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      ensureRelief();
      enhanceDepth();
    });
  };

  const observer = new MutationObserver(refresh);
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("hashchange", refresh);
  refresh();
})();
