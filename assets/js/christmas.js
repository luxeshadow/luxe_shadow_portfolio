(() => {
  // Passer enabled à false pour désactiver toutes les décorations de Noël.
  const christmas = { enabled: true };
  if (!christmas.enabled) return;

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "assets/css/christmas.css";
  document.head.append(stylesheet);

  const decorations = document.createElement("div");
  decorations.className = "christmas-decorations";
  decorations.setAttribute("aria-hidden", "true");

  const snowman = document.createElement("button");
  snowman.type = "button";
  snowman.setAttribute("aria-label", "Animer le bonhomme de neige");
  snowman.className = "christmas-snowman";
  snowman.setAttribute("aria-pressed", "false");
  snowman.setAttribute("aria-label", "Briser le bonhomme de neige");
  snowman.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -15 155 155" aria-hidden="true">
    <!-- Partie inférieure -->
    <circle cx="50" cy="94"
    r="25" fill="white"/>
    <!-- Corps -->
    <g class="middle">
    <circle cx="50" cy="65"
    r="21" fill="#edf4ff"/>
    <path class="snowman-arm snowman-arm-left" d="M32 63L9 45"
      stroke="#9d7956" stroke-width="4" stroke-linecap="round"/>
    <path class="snowman-arm snowman-arm-right" d="M68 63L91 45"
      stroke="#9d7956" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="64" r="3" fill="#30394a"/>
    <circle cx="50" cy="77" r="3" fill="#30394a"/>
    <!-- Écharpe -->
    <rect x="29" y="45"
    width="42" height="8"
    rx="3" fill="#f34f63"/>
    <rect x="59" y="50"
    width="8" height="19"
    rx="2" fill="#f34f63"/>
    </g>
    <!-- Tête -->
    <g class="head">
    <circle cx="50" cy="30" r="20" fill="white"/>
    <circle cx="43" cy="27" r="3" fill="#273345"/>
    <circle cx="57" cy="27" r="3" fill="#273345"/>
    <path d="M50 32L69 36L50 38Z"
    fill="#ff9b36"/>
    <path d="M42 39Q50 45 58 39"
    fill="none"
    stroke="#273345"
    stroke-width="2"/>
    </g>
    <!-- Chapeau -->
    <g class="hat">
    <rect x="34" y="1"
    width="32" height="15"
    rx="2" fill="#283348"/>
    <rect x="25" y="13"
    width="50" height="6"
    rx="3" fill="#283348"/>
    <rect x="34" y="10"
    width="32" height="4"
    fill="#f34f63"/>
    </g>
    </svg>
  `;

  const snowmanMessage = document.createElement("span");
  snowmanMessage.className = "christmas-snowman-message";
  snowmanMessage.setAttribute("role", "status");
  snowman.append(snowmanMessage);
  document.body.append(snowman);

  snowman.addEventListener("click", () => {
    const broken = snowman.classList.toggle("is-broken");
    snowman.setAttribute("aria-pressed", String(broken));
    snowman.setAttribute(
      "aria-label",
      broken ? "Reconstituer le bonhomme de neige" : "Briser le bonhomme de neige",
    );
    snowmanMessage.textContent = broken ? "Brrrr!" : "";
  });

  for (let index = 0; index < 36; index += 1) {
    const flake = document.createElement("span");
    flake.className = "christmas-flake";
    flake.style.setProperty("--left", `${Math.random() * 100}%`);
    flake.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    flake.style.setProperty("--duration", `${10 + Math.random() * 12}s`);
    flake.style.setProperty("--delay", `${-Math.random() * 22}s`);
    decorations.append(flake);
  }
  document.body.append(decorations);

  const monogram = document.querySelector("header .monogram");
  if (monogram) {
    const hat = document.createElement("button");
    hat.type = "button";
    hat.className = "christmas-hat";
    hat.setAttribute("aria-label", "Lancer des flocons");
    const hatImage = document.createElement("img");
    hatImage.src = "assets/images/christmas-hat.svg";
    hatImage.alt = "";
    hat.append(hatImage);
    monogram.closest(".nav").append(hat);

    hat.addEventListener("click", () => {
      const origin = hat.getBoundingClientRect();

      for (let index = 0; index < 24; index += 1) {
        const flake = document.createElement("span");
        flake.className = "christmas-burst-flake";
        flake.textContent = "❄";
        flake.style.left = `${origin.left + origin.width / 2}px`;
        flake.style.top = `${origin.top + origin.height / 2}px`;
        flake.style.setProperty("--x", `${Math.random() * 260 - 70}px`);
        flake.style.setProperty("--y", `${80 + Math.random() * 170}px`);
        flake.style.fontSize = `${10 + Math.random() * 14}px`;
        decorations.append(flake);
        // Retirer les particules après chaque jet, même sans animation CSS.
        setTimeout(() => flake.remove(), 1500);
      }
    });
  }
})();
