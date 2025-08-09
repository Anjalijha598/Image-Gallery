const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeBtn = document.getElementById("lightbox-close");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentIndex = 0;

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        const category = btn.dataset.filter;

        galleryItems.forEach(item => {
            item.style.display =
                category === "all" || item.dataset.category === category
                    ? "block"
                    : "none";
        });
    });
});

galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        currentIndex = index;
        showLightbox();
    });
});

function showLightbox() {
    const img = galleryItems[currentIndex].querySelector("img");
    const caption = galleryItems[currentIndex].querySelector("figcaption").innerText;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.innerText = caption;

    lightbox.style.display = "flex";
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.focus();
}

closeBtn.addEventListener("click", closeLightbox);

function closeLightbox() {
    lightbox.style.display = "none";
    lightbox.setAttribute("aria-hidden", "true");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    showLightbox();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showLightbox();
});

document.addEventListener("keydown", e => {
    if (lightbox.style.display === "flex") {
        if (e.key === "ArrowRight") nextBtn.click();
        if (e.key === "ArrowLeft") prevBtn.click();
        if (e.key === "Escape") closeLightbox();
    }
});

let startX = 0;
lightbox.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});
lightbox.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    if (endX < startX - 50) nextBtn.click();
    if (endX > startX + 50) prevBtn.click();
});
