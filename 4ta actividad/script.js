const slides = document.querySelector('.slides');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0; // Corregido: 'let' en lugar de 'lef'

// Mover a la diapositiva anterior
prev.addEventListener('click', () => {
  // Corregido: resta 1 o va al final
  index = (index > 0) ? index - 1 : slides.children.length - 1;
  updateSlider(); // Agregado: actualiza el movimiento
});

// Mover a la diapositiva siguiente
next.addEventListener('click', () => { // Corregido: 'next' en lugar de 'mex'
  index = (index < slides.children.length - 1) ? index + 1 : 0;
  updateSlider(); // Agregado: actualiza el movimiento
});

// Actualizar el desplazamiento del slider
function updateSlider() {
  const slideWidth = slides.children[0].clientWidth; // Corregido: 'clientWidth' con W mayúscula
  slides.style.transform = `translateX(-${index * slideWidth}px)`;
}

// Ajustar el tamaño al cambiar el tamaño de la ventana
window.addEventListener('resize', updateSlider);