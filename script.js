const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}
/* =========================
   SLIDER AUTOMÁTICO
========================= */

const slides = document.querySelectorAll('.slide');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 4000);


/* =========================
   TEXTOS TOP BAR
========================= */

const textos = [
  "Envíos a todo el país",
  "Productos hechos a mano",
  "Consultá por WhatsApp",
  "Diseños únicos y personalizados"
];

const topText = document.getElementById("top-text");
let i = 0;

setInterval(() => {
  i = (i + 1) % textos.length;
  topText.textContent = textos[i];
}, 3000);

const botones = document.querySelectorAll('.btn-overlay');

botones.forEach(btn => {
  btn.addEventListener('click', function(e){
    e.preventDefault();

    const card = this.closest('.producto-card');
    const nombre = card.dataset.producto;

    const mensaje = `Hola! Quiero consultar por ${nombre}`;
    const url = `https://wa.me/549XXXXXXXXXX?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank');
  });
});
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
},{
  threshold:0.2
});

reveals.forEach(el => observer.observe(el));

const botonesWsp = document.querySelectorAll('.btn-overlay');

botonesWsp.forEach(boton => {
  boton.addEventListener('click', (e) => {
    e.preventDefault();

    const producto = boton.getAttribute('data-producto');

    const mensaje = `Hola! Quiero consultar por ${producto}. ¿Tenés stock? ¿Qué colores hay? ¿Precio?`;
    const url = `https://wa.me/549XXXXXXXXXX?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank');
  });
});