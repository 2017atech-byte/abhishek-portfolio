document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = lightbox.querySelector("img");

    document.querySelectorAll(".gallery img").forEach(img => {
        img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add("open");
        });
    });

    lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") lightbox.classList.remove("open");
    });
});

// Videos never autoplay; when one starts, any other playing video is paused
document.addEventListener("play", e => {
    if (e.target.tagName !== "VIDEO") return;
    document.querySelectorAll("video").forEach(v => {
        if (v !== e.target) v.pause();
    });
}, true);
