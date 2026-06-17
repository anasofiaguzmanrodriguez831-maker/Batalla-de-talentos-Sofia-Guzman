document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. Control del Botón 'Volver Arriba' y Navbar Progresivo ---
    const backToTopButton = document.getElementById("btn-back-to-top");
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 200) {
            backToTopButton.style.display = "flex";
            navbar.style.padding = "0.6rem 0";
            navbar.style.boxShadow = "0 4px 12px rgba(230, 190, 174, 0.08)";
        } else {
            backToTopButton.style.display = "none";
            navbar.style.padding = "1rem 0";
            navbar.style.boxShadow = "none";
        }
        
        // Ejecutar revelación adaptativa de secciones en scroll
        revealOnScroll();
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // --- 2. Animación Efecto Scroll (Intersection Observer Alternativo) ---
    const revealSections = document.querySelectorAll(".scroll-reveal");

    function revealOnScroll() {
        revealSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (sectionTop < windowHeight * 0.88) {
                section.classList.add("visible");
            }
        });
    }
    revealOnScroll(); // Ejecución en carga inicial

    // --- 3. Filtro de Categorías Dinámicas ---
    const filterButtons = document.querySelectorAll(".btn-filter");
    const participantItems = document.querySelectorAll(".participant-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const selectedFilter = this.getAttribute("data-filter");

            participantItems.forEach(item => {
                const itemCategory = item.getAttribute("data-category");
                
                if (selectedFilter === "all" || itemCategory === selectedFilter) {
                    item.style.display = "block";
                    item.style.animation = "fadeInUp 0.4s ease forwards";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
});

// --- 4. Ventana Modal de Lightbox Proporcional ---
function openLightbox(imagePath, captionText) {
    const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
    const captionElement = document.getElementById('lightboxCaption');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxPlaceholder = document.getElementById('lightboxPlaceholder');

    lightboxImage.src = imagePath;
    lightboxImage.alt = captionText;
    lightboxImage.classList.remove('d-none');
    lightboxPlaceholder.classList.add('d-none');
    captionElement.innerText = captionText;
    lightboxModal.show();
}