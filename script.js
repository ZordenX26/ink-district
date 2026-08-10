/* =========================================
   MENÚ PARA CELULAR
========================================= */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* =========================================
   CERRAR MENÚ AL SELECCIONAR UNA OPCIÓN
========================================= */

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });


/* =========================================
   FORMULARIO DE CITAS
========================================= */

const formulario =
    document.getElementById("appointmentForm");


formulario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        /* ===============================
           OBTENER DATOS
        =============================== */

        const nombre =
            document.getElementById("nombre").value;


        const telefono =
            document.getElementById("telefono").value;


        const tipo =
            document.getElementById("tipo").value;


        const zona =
            document.getElementById("zona").value;


        const fecha =
            document.getElementById("fecha").value;


        const idea =
            document.getElementById("idea").value;


        /* ===============================
           WHATSAPP DE JOSHUA
           
           52 = México
           7293445235 = número
        =============================== */

        const numeroWhatsApp =
            "527293445235";


        /* ===============================
           CREAR MENSAJE
        =============================== */

        const mensaje =

`🔥 INK DISTRICT - SOLICITUD DE CITA 🔥

👤 Nombre:
${nombre}

📱 WhatsApp:
${telefono}

✒️ Tipo de tatuaje:
${tipo}

📍 Zona del cuerpo:
${zona}

📅 Fecha preferida:
${fecha}

🎨 Idea del tatuaje:
${idea}`;


        /* ===============================
           CREAR ENLACE DE WHATSAPP
        =============================== */

        const url =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            encodeURIComponent(mensaje);


        /* ===============================
           ABRIR WHATSAPP
        =============================== */

        window.open(
            url,
            "_blank"
        );

    }
);