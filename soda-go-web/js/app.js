
document.addEventListener("DOMContentLoaded", () => {
  const config = window.SODA_CONFIG || {};
  const phone = String(config.whatsapp || "").replace(/\D/g, "");

  document.querySelectorAll("[data-wa]").forEach((link) => {
    const message =
      link.dataset.message ||
      "Hola, quiero consultar por el recambio de cilindros.";

    link.href = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : "https://wa.me/";

    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll('a[href="https://www.instagram.com/"]').forEach((link) => {
    if (config.instagram) {
      link.href = config.instagram;
    }
  });

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Burbujas ascendentes continuas.
  document.querySelectorAll(".bubbles").forEach((layer) => {
    const totalBubbles = 32;

    for (let i = 0; i < totalBubbles; i++) {
      const bubble = document.createElement("span");

      // Tamaño aumentado.
      const size = 16 + Math.random() * 38;

      // Velocidad de ascenso.
      const duration = 7 + Math.random() * 9;

      // Desplazamiento horizontal.
      const drift = -35 + Math.random() * 70;

      bubble.className = "bubble";

      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;

      bubble.style.left = `${Math.random() * 100}%`;

      bubble.style.setProperty("--duration", `${duration}s`);
      bubble.style.setProperty("--drift", `${drift}px`);
      bubble.style.setProperty(
        "--bubble-opacity",
        `${0.35 + Math.random() * 0.45}`
      );

      // Distribuye las burbujas a lo largo de toda la animación.
      bubble.style.animationDelay = `${-Math.random() * duration}s`;

      layer.appendChild(bubble);
    }
  });
});
