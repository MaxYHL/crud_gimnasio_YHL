const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    header.classList.toggle('sticky', window.scrollY > 0);
});

const imagenes = [
    'img/gm1.jpg',
    'img/gm2.jpg',
    'img/gm3.jpg',
    'img/gm4.jpg'
]

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0;

function cambiarImagen() {
    heroSection.style.backgroundImage = `linear-gradient(
    rgba(137,41,73,0.6),
    rgba(67,106,130,0.6),
    rgba(67, 183, 184, 0.6)),
    url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length;
}
setInterval(cambiarImagen, intervalo);

const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('.menu');
const enlaces = document.querySelectorAll('.menu a');

if (menu && navbar) {
    menu.addEventListener('click', () => {
        const menuAbierto = navbar.classList.toggle('open');
        menu.classList.toggle('bx-x', menuAbierto);
        menu.setAttribute('aria-expanded', String(menuAbierto));
        menu.setAttribute('aria-label', menuAbierto ? 'Cerrar menú' : 'Abrir menú');
    });
}

enlaces.forEach(link => {
    link.addEventListener('click', () => {
        if (navbar) {
            navbar.classList.remove('open');
        }
        if (menu) {
            menu.classList.remove('bx-x');
            menu.setAttribute('aria-expanded', 'false');
            menu.setAttribute('aria-label', 'Abrir menú');
        }
    });
});

// Validación del formulario de contacto
const formContacto = document.getElementById('form-contacto');

if (formContacto) {
    formContacto.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita que la página se recargue

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        const alerta = document.getElementById('mensaje-alerta');

        // Validar que el campo de nombre tenga datos
        if (nombre === '') {
            alerta.style.color = 'red';
            alerta.textContent = 'Por favor, ingresa tu nombre.';
            return;
        }

        // Validar que el correo sea válido
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alerta.style.color = 'red';
            alerta.textContent = 'Por favor, ingresa un correo electrónico válido.';
            return;
        }

        // Validar que el campo de mensaje tenga datos
        if (mensaje === '') {
            alerta.style.color = 'red';
            alerta.textContent = 'Por favor, escribe un mensaje.';
            return;
        }

        // Si todo es correcto
        alerta.style.color = 'green';
        alerta.textContent = '¡Mensaje enviado con éxito!';
        formContacto.reset(); // Limpia los campos del formulario
    });
}

var typed = new Typed('#typed', {
    strings: ['<i>Alcanza tus metas</i>',
        'Transforma tu cuerpo',
        'Transforma tu cuerpo',
        'Alcanza tus metas'
    ],
    typeSpeed: 50,
    backSpeed: 50,
    loop: "true",
    cursorChar : ""
});

const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 1,
  spaceBetween: 20,
  speed: 700,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});