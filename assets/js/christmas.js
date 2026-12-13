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
  const snowmanImage = document.createElement("img");
  snowmanImage.src = "assets/images/christmas-snowman.svg";
  snowmanImage.alt = "";
  snowman.append(snowmanImage);
  document.body.append(snowman);

  snowman.addEventListener("click", () => {
    snowman.classList.remove("is-dancing");
    // Relancer l’animation même si un nouveau clic arrive avant sa fin.
    void snowman.offsetWidth;
    snowman.classList.add("is-dancing");
  });
  snowman.addEventListener("animationend", () => {
    snowman.classList.remove("is-dancing");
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
