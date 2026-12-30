document.addEventListener("DOMContentLoaded", () => {
  const config = window.SODA_CONFIG || {};
  const phone = String(config.whatsapp || "").replace(/\\D/g, "");

  document.querySelectorAll("[data-wa]").forEach((link) => {
    const message = link.dataset.message || "Hola, quiero consultar por el recambio de cilindros.";
    link.href = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : "https://wa.me/";
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll('a[href="https://www.instagram.com/"]').forEach((link) => {
    if (config.instagram) link.href = config.instagram;
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Burbujas decorativas animadas.
  document.querySelectorAll(".bubbles").forEach((layer) => {
    for (let i = 0; i < 60; i++)  {
      const bubble = document.createElement("span");
      const size = 5 + Math.random() * 22;
      bubble.className = "bubble";
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      bubble.style.top = `${Math.random() * 100}%`;
      bubble.style.setProperty("--duration", `${4 + Math.random() * 7}s`);
      bubble.style.animationDelay = `${-Math.random() * 8}s`;
      layer.appendChild(bubble);
    }
  });
});
