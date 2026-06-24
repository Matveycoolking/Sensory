document.querySelectorAll(".faq details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq details").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

document.querySelectorAll(".age-card[href='#contacts']").forEach((card) => {
  card.addEventListener("click", (event) => {
    const target = document.querySelector("#contacts");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#contacts");
  });
});

const heroVideo = document.querySelector(".hero-media video");
if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.play().catch(() => {});
}
