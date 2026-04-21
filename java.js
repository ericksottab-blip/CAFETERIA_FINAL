window.addEventListener("scroll", function() {
    const header = document.getElementById("main-nav");
    const navLinks = header.querySelectorAll(".menu-links a:not(.reserva-btn)"); 
    const reservaBtn = header.querySelector(".reserva-btn");

    if (window.scrollY > 100) {
        // Estilos del header al bajar
        header.style.padding = "10px 20px";
        header.style.backgroundColor = "rgba(47, 45, 45, 0.67)";
        
        // --- CAMBIO A NEGRO ---
        header.style.setProperty('--logo-color', '#ffffff');
        navLinks.forEach(link => link.style.color = "#ffffff");

        // Botón Reserva en Beige
        reservaBtn.style.backgroundColor = "#c4a45a"; 
        reservaBtn.style.color = "#000000";
        reservaBtn.style.borderColor = "#c4a45a";

    } else {
        // Estilos iniciales al estar arriba
        header.style.padding = "25px 20px"; 
        header.style.backgroundColor = "transparent";
        
        // --- VUELTA A BLANCO ---
        header.style.setProperty('--logo-color', '#FFFFFF');
        navLinks.forEach(link => link.style.color = "#FFFFFF");

        // Botón Reserva inicial
        reservaBtn.style.backgroundColor = "transparent"; 
        reservaBtn.style.color = "#FFFFFF";
        reservaBtn.style.borderColor = "#FFFFFF";
    }
});