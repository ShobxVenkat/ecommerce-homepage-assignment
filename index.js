document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
});




// ---------- HERO BUTTON ARROW SLIDE ----------
document.querySelectorAll(".hero-btn").forEach((btn) => {
  const arrow = btn.querySelector(".arrow");

  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-2px)";
    if (arrow) arrow.style.transform = "translateX(6px)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
    if (arrow) arrow.style.transform = "translateX(0)";
  });
});

// ---------- PRODUCT CARD HOVER ----------
document.querySelectorAll(".product-card").forEach((card) => {
  const img = card.querySelector("img");

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-6px)";
    card.style.boxShadow = "0 20px 40px rgba(0,0,0,0.08)";
    if (img) img.style.transform = "scale(1.05)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "none";
    if (img) img.style.transform = "scale(1)";
  });
});

// ---------- COLLECTION ITEM IMAGE ZOOM ----------
document.querySelectorAll(".collection-item").forEach((item) => {
  const img = item.querySelector("img");

  item.addEventListener("mouseenter", () => {
    if (img) img.style.transform = "scale(1.08)";
  });

  item.addEventListener("mouseleave", () => {
    if (img) img.style.transform = "scale(1)";
  });
});

// ---------- GIFT CARD BUTTON FADE IN ----------
document.querySelectorAll(".gift-card").forEach((card) => {
  const btn = card.querySelector(".gift-btn");

  if (btn) btn.style.opacity = "0";

  card.addEventListener("mouseenter", () => {
    if (btn) {
      btn.style.opacity = "1";
      btn.style.transform = "translateY(-4px)";
    }
  });

  card.addEventListener("mouseleave", () => {
    if (btn) {
      btn.style.opacity = "0";
      btn.style.transform = "translateY(0)";
    }
  });
});

// ---------- REVIEW CARD LIFT ----------
document.querySelectorAll(".review-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
    card.style.boxShadow = "0 18px 40px rgba(0,0,0,0.1)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "none";
  });
});

// ---------- NAVBAR LINK UNDERLINE ----------
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("mouseenter", () => {
    link.style.letterSpacing = "0.5px";
  });

  link.addEventListener("mouseleave", () => {
    link.style.letterSpacing = "0";
  });
});
