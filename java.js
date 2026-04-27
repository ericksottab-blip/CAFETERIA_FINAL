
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

document.addEventListener("DOMContentLoaded", () => {
    const cardsContainer = document.querySelector(".gallery1 .cards");
    const cards = document.querySelectorAll(".gallery1 .card");
    const prevBtn = document.querySelector(".gallery1 .btn-prev");
    const nextBtn = document.querySelector(".gallery1 .btn-next");

    let currentIndex = 0;
    let rotationDegree = 0;

    function updateRotation() {
        // 1. Aplicamos la rotación al contenedor padre
        // Usamos grados negativos para que al dar "Next" gire hacia el frente
        cardsContainer.style.transform = `rotateY(${rotationDegree}deg)`;

        // 2. Manejo de la clase active
        cards.forEach((card, index) => {
            // Usamos el residuo (%) para saber qué tarjeta está al frente
            const isFront = index === (Math.abs(currentIndex) % cards.length);
            // Si el índice es negativo, la lógica cambia un poco:
            const actualIndex = currentIndex >= 0 
                ? currentIndex % cards.length 
                : (cards.length + (currentIndex % cards.length)) % cards.length;
            
            card.classList.toggle("active", index === actualIndex);
        });
    }

    nextBtn.addEventListener("click", () => {
        currentIndex++;
        rotationDegree -= 90; // Gira 90 grados a la izquierda
        updateRotation();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex--;
        rotationDegree += 90; // Gira 90 grados a la derecha
        updateRotation();
    });

    updateRotation();
});


