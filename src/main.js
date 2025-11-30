import './styles/main.scss';
import '@a1rth/css-normalize';

const slides = document.querySelectorAll('.intro__slide');
const nextButton = document.querySelector('.intro__next-button');
const paginationButtons = document.querySelectorAll('.intro__pagination-button');
let currentIndex = 0;

function updateSlides(newIndex) {
  slides.forEach((slide, index) => {
    // Elimină toate clasele
    slide.classList.remove('card--active', 'next-1', 'next-2', 'next-3', 'prev-1');

    // Calculează poziția relativă
    const position = (index - newIndex + slides.length) % slides.length;

    // Adaugă clasa corespunzătoare
    if (position === 0) {
      slide.classList.add('card--active');
    } else if (position === 1) {
      slide.classList.add('next-1');
    } else if (position === 2) {
      slide.classList.add('next-2');
    } else if (position === 3) {
      slide.classList.add('next-3');
    } else if (position === slides.length - 1) {
      slide.classList.add('prev-1');
    }
  });

  // Update pagination
  paginationButtons.forEach((btn, index) => {
    btn.classList.toggle('intro__pagination-button--active', index === newIndex);
  });

  currentIndex = newIndex;
}

// Next button
nextButton?.addEventListener('click', () => {
  const newIndex = (currentIndex + 1) % slides.length;
  updateSlides(newIndex);
});

// Pagination buttons
paginationButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    updateSlides(index);
  });
});

// Keyboard navigation (bonus)
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    const newIndex = (currentIndex + 1) % slides.length;
    updateSlides(newIndex);
  }
});

// Inițializare
updateSlides(0);

document.querySelectorAll('.features__accordion-header').forEach((header) => {
  header.addEventListener('click', () => {
    const body = header.nextElementSibling;
    const isOpen = body.style.display === 'block';

    // Închide toate celelalte accordeonuri (opțional)
    document
      .querySelectorAll('.features__accordion-body')
      .forEach((b) => (b.style.display = 'none'));

    // Deschide/închide acesta
    body.style.display = isOpen ? 'none' : 'block';
  });
});

document.querySelectorAll('.features__accordion-header').forEach((header) => {
  header.addEventListener('click', () => {
    const item = header.closest('.features__item');
    const body = item.querySelector('.features__accordion-body');

    // переключаем класс на элементе списка
    item.classList.toggle('is-active');

    // плавно выставляем max-height по содержимому
    if (item.classList.contains('is-active')) {
      body.style.maxHeight = body.scrollHeight + 'px';
    } else {
      body.style.maxHeight = null;
    }
  });
});
