(() => {
  "use strict";
  // Five-face equiangular sampling, following Hogg et al., TASLP 2024, Figs. 1 & 4.
  // Indices match preprocessing/utils.py and model/dataset.py in the paper's repository.
  // This figure visualises sampling positions only. No inference runs in the browser.
  const photo =
    "data:image/jpeg;base64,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";
  const { tan, cos, sin, hypot, PI } = Math;
  function grid(f, u, v, mode) {
    const x = tan((u * PI) / 4),
      y = tan((v * PI) / 4),
      n = hypot(1, x, y),
      az = (f * PI) / 2;
    if (mode === "flat") return [(((f + 1) % 4) - 1.5) * 0.63 + u * 0.315, 0, -0.315 + v * 0.315 + (f === 4 ? 0.63 : 0)];
    const a = mode === "sphere" ? x : u,
      b = mode === "sphere" ? y : v,
      s = mode === "sphere" ? 1 / n : 0.69;
    return (f === 4 ? [-b, a, 1] : [cos(az) - a * sin(az), sin(az) + a * cos(az), b]).map((k) => k * s);
  }
  function project(point, mode) {
    let [x, y, z] = point;
    if (mode === "flat") return [x * 149, -z * 149, 0];
    const yaw = -0.53,
      tilt = 0.32;
    let h = x * cos(yaw) + y * sin(yaw);
    return [(x * sin(yaw) - y * cos(yaw)) * 146, (h * sin(tilt) - z * cos(tilt)) * 146, h * cos(tilt) + z * sin(tilt)];
  }
  function figure(count = 20, mode = "sphere", mobile = false, mono = false, dark = false) {
    let step = 16 / Math.sqrt(count / 5);
    const sparse = (i, j) => (step === 16 ? i === 8 && j === 8 : i % step === 0 && j % step === 0);
    let data = [];
    for (let f = 0; f < 5; f++)
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 16; j++) {
          let p = grid(f, (i - 7.5) / 8, (j - 7.5) / 8, mode);
          let [x, y, d] = project(p, mode);
          data.push({ x, y, d, measured: sparse(i, j), z: p[2] });
        }
    data.sort((a, b) => a.d - b.d);
    const flat = mode === "flat",
      sphere = mode === "sphere",
      W = mobile ? 824 : 1080,
      H = mobile ? 426 : 384,
      ct = mobile ? 175 : 166,
      dx = mobile ? 202 : 268;
    const ink = dark ? "#f3f3f3" : "#222",
      paper = dark ? "#1d1d1d" : "#fff",
      tone = dark ? "#bbb" : "#525252",
      accent = mono ? ink : dark ? "#8dcc98" : "#127436";
    let net = "";
    const fix = (x) => x.toFixed(2);
    function trace(f, h, k, opacity) {
      let line = "";
      for (let j = 0; j <= 48; j++) {
        let t = j / 24 - 1,
          [x, y] = project(grid(f, h ? k : t, h ? t : k, mode), mode);
        line += (j ? "L" : "M") + fix(x) + " " + fix(y);
      }
      net += '<path d="' + line + '" fill="none" stroke="' + ink + '" stroke-opacity="' + opacity + '" stroke-width="1.05"/>';
    }
    for (let f = 0; f < 5; f++)
      for (let h of [true, false])
        for (let k of [-1, -0.5, 0, 0.5, 1]) {
          if (!flat && h && k === 1 && f !== 4) continue;
          if (f === 4 && !flat && Math.abs(k) === 1) continue;
          trace(f, h, k, Math.abs(k) === 1 ? 0.24 : flat ? 0.1 : 0.095);
        }
    const circle = sphere ? '<circle r="146" fill="none" stroke="' + ink + '" stroke-opacity=".25"/>' : "";
    // Frame the original head image from the transfer learning talk, slide 20.
    const head = flat
      ? ""
      : `<g transform="translate(-35 -46) scale(.226)" clip-path="url(#vb-listener)">
 <rect width="309" height="416" fill="${paper}"/><image opacity="${
   dark ? 0.75 : 0.85
 }" href="${photo}" x="0" y="0" width="309" height="416" style="filter:grayscale(1) brightness(1.12)"/></g>`;
    function points(side, front) {
      return data
        .filter((p) => (side || p.measured) && p.d >= 0 === front)
        .sort((a, b) => a.measured - b.measured)
        .map((p) => {
          const near = flat ? 1 : Math.min(1, Math.max(0, (p.d + 1) / 2));
          let radius = p.measured
            ? flat
              ? side
                ? 2.55
                : count > 80
                  ? 2.7
                  : 4.5
              : side
                ? count > 80
                  ? 3.45
                  : 4.7
                : count > 80
                  ? 3.5
                  : 6.25
            : flat
              ? 1.7
              : 1.2 + 1.35 * near;
          if (mobile) radius *= flat ? 1.08 : 1.1;
          let opacity = p.measured ? 0.74 + 0.26 * near : flat ? 0.66 : 0.115 + 0.59 * near ** 1.5;
          // Only temper foreground contrast over the listener. Keep the upper grid continuous.
          const face = front && !flat && !p.measured ? Math.min(1, Math.max(0, (1.12 - (p.x / 35) ** 2 - ((p.y - 3) / 47) ** 2) * 2.6)) : 0;
          opacity *= 1 - 0.41 * face;
          radius *= 1 - 0.07 * face;
          const stroke =
            face > 0
              ? ' stroke="' + paper + '" stroke-width="' + 0.95 * face + '"'
              : p.measured
                ? ' stroke="' + paper + '" stroke-width="' + (flat ? 0.9 : 1.6) + '"'
                : "";
          return `<circle cx="${fix(p.x)}" cy="${fix(p.y)}" r="${fix(radius)}" opacity="${fix(opacity)}" fill="${
            p.measured ? accent : ink
          }"${stroke}/>`;
        })
        .join("");
    }
    function panel(side) {
      const x = side ? W - dx : dx,
        txt = side ? "1,280" : count,
        lab = side ? "output directions" : "input directions";
      return `<g transform="translate(${x} ${ct}) scale(${mobile && flat ? 0.785 : 1})">${circle}${net}${points(side, false)}${head}${points(
        side,
        true
      )}</g>
   <text x="${x}" y="${H - (mobile ? 61 : 31)}" font-size="${
     mobile ? 35 : 25
   }" font-weight="600" fill="${ink}">${txt}<tspan font-weight="400" font-size="${mobile ? 28 : 22}" ${
     mobile ? 'x="' + x + '" dy="36"' : ""
   } fill="${tone}"> ${lab}</tspan></text>`;
    }
    const half = mobile ? 36 : flat ? 49 : 80;
    return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HRTF upsampling from ${count} input directions to 1,280 output directions" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Roboto,Arial,sans-serif" text-anchor="middle">
 <defs><clipPath id="vb-listener"><path d="M39 205C40 180 34 149 41 112Q50 39 126 24C180 10 250 46 255 98Q255 129 248 157L252 203Q266 192 262 217L257 249Q256 272 244 279L233 307C218 333 221 364 193 377Q155 395 124 376Q90 357 76 330L52 277C29 290 25 247 20 216Q17 196 39 205Z"/></clipPath></defs>
 <rect width="100%" height="100%" fill="${paper}"/>
 ${panel(0)}${panel(1)}
 <g transform="translate(${W / 2} ${ct})" fill="${ink}">
 <text y="-12" font-size="${mobile ? 31 : 28}" font-weight="500">${1280 / count}×</text>
 <path d="M-${half} 7H${half}m-10 -8 10 8-10 8" stroke="${ink}" fill="none" stroke-width="${mobile ? 2.6 : 1.75}" stroke-linejoin="round"/>
 <text y="43" font-size="${mobile ? 23 : 18}" fill="${tone}">GAN</text></g></svg>`;
  }

  const root = document.currentScript.closest("figure"),
    plot = root.querySelector(".vb-grid"),
    controls = root.querySelector(".vb-controls");
  const dark = () => parseFloat(getComputedStyle(document.body).color.split("(")[1]) > 150;
  const mono = () => root.dataset.palette === "mono";
  const observer = new MutationObserver(() => render());
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  observer.observe(root, { attributes: true, attributeFilter: ["data-palette"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => render());
  let n = 20,
    mode = "sphere",
    small;
  function render() {
    small = root.clientWidth < 580;
    plot.innerHTML = figure(n, mode, small, mono(), dark());
    controls
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.n ? Number(b.dataset.n) === n : b.dataset.view === mode)));
    const viewText = {
      sphere: "Each dot marks a sound direction around the listener.",
      cube: "The same directions are mapped onto the four sides and top of a cube.",
      flat: "Unfolding the five faces gives the model five grids of 16 × 16 output positions.",
    };
    root.querySelector(".vb-readout").textContent =
      viewText[mode] + " The GAN uses " + n + " input directions to estimate HRTFs for 1,280 directions. The larger dots mark the inputs.";
  }
  controls.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.n) n = Number(b.dataset.n);
    else mode = b.dataset.view;
    render();
  });
  render();
  controls.hidden = false;
  if (window.ResizeObserver)
    new ResizeObserver(() => {
      if (small !== root.clientWidth < 580) render();
    }).observe(root);
})();
