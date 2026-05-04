
window.addEventListener("scroll", function() {
    const header = document.getElementById("main-nav");
    const navLinks = header.querySelectorAll(".menu-links a:not(.reserva-btn)"); 
    const reservaBtn = header.querySelector(".reserva-btn");
    const isScrolled = window.scrollY > 100;

    if (isScrolled) {
        // --- ESTADO CON SCROLL (Efecto Cristal Esmerilado) ---
        header.style.padding = "-1px 40px";
        
        // Aquí ocurre la magia: fondo oscuro muy suave + desenfoque
        header.style.backgroundColor = "rgba(26, 24, 24, 0.4)"; 
        header.style.backdropFilter = "blur(15px)"; 
        header.style.webkitBackdropFilter = "blur(15px)"; // Compatibilidad Safari
        
        header.style.borderBottom = "1px solid rgba(196, 164, 90, 0.2)"; // Sutil línea dorada

        navLinks.forEach(link => {
            link.style.color = "#ffffff";
            link.onmouseenter = () => link.style.color = "#c4a45a"; 
            link.onmouseleave = () => link.style.color = "#ffffff";
        });

        reservaBtn.style.backgroundColor = "#c4a45a";
        reservaBtn.style.color = "#000";
        reservaBtn.style.borderColor = "#c4a45a";

    } else {
        // --- ESTADO INICIAL (Totalmente Limpio) ---
        header.style.padding = "-1px 40px"; 
        header.style.backgroundColor = "transparent";
        header.style.backdropFilter = "none";
        header.style.webkitBackdropFilter = "none";
        header.style.borderBottom = "none";

        navLinks.forEach(link => {
            link.style.color = "#FFFFFF";
            link.onmouseenter = () => link.style.color = "#3f4242"; 
            link.onmouseleave = () => link.style.color = "#FFFFFF";
        });
        
        reservaBtn.style.backgroundColor = "transparent"; 
        reservaBtn.style.color = "#ffffff";
        reservaBtn.style.borderColor = "#FFFFFF";

        reservaBtn.onmouseenter = () => {
            reservaBtn.style.backgroundColor = "#c4a45a";
            reservaBtn.style.color = "#000";
            reservaBtn.style.borderColor = "#c4a45a";
        };
        reservaBtn.onmouseleave = () => {
            reservaBtn.style.backgroundColor = "transparent";
            reservaBtn.style.color = "#ffffff";
            reservaBtn.style.borderColor = "#FFFFFF";
        };
    } 
});


/* ═══════════════════════════════════════════════
   THE COFFEE HOUSE — Nosotros
   Archivo: nosotros.js
═══════════════════════════════════════════════ */

/**
 * Abre o cierra el panel del currículum de un miembro del equipo.
 * @param {HTMLElement} btn - El botón que fue presionado
 */
function toggleCV(btn) {
  const panel = btn.closest('.team-card').querySelector('.cv-panel');
  const isOpen = panel.classList.contains('open');

  panel.classList.toggle('open', !isOpen);
  btn.classList.toggle('active', !isOpen);

  btn.innerHTML = isOpen
    ? '<i class="bi bi-chevron-down"></i> Ver currículum'
    : '<i class="bi bi-chevron-up"></i> Ocultar currículum';
}


new Swiper('.card-wrapper', {
  loop: true,
  spaceBetween:30,
  

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets: true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints:{
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    },
  }
});