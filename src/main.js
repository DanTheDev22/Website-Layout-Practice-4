import './styles/main.scss';
import '@a1rth/css-normalize';

document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.intro__slide'));
  const nextButton = document.querySelector('.intro__slider-button--next');
  const prevButton = document.querySelector('.intro__slider-button--prev');
  const paginationButtons = document.querySelectorAll('.intro__pagination-button');

  const SLIDES_COUNT = slides.length;
  const ANIMATION_DURATION = 450;
  let currentIndex = 0;
  let isAnimating = false;

  if (!slides.length || !nextButton || !prevButton) {
    console.warn('Slider elements not found');
    return;
  }

  function updateSlides(newIndex) {
    if (isAnimating) return;
    isAnimating = true;

    slides.forEach((slide, index) => {
      slide.classList.remove('card--active', 'next-1', 'next-2', 'next-3', 'prev-1');

      const pos = (index - newIndex + SLIDES_COUNT) % SLIDES_COUNT;

      if (pos === 0) {
        slide.classList.add('card--active');
        slide.setAttribute('aria-hidden', 'false');
        slide.setAttribute('aria-current', 'true');
      } else {
        slide.setAttribute('aria-hidden', 'true');
        slide.removeAttribute('aria-current');

        if (pos === 1) slide.classList.add('next-1');
        else if (pos === 2) slide.classList.add('next-2');
        else if (pos === 3) slide.classList.add('next-3');
        else if (pos === SLIDES_COUNT - 1) slide.classList.add('prev-1');
      }
    });

    paginationButtons.forEach((btn, i) => {
      btn.classList.toggle('intro__pagination-button--active', i === newIndex);
      btn.setAttribute('aria-pressed', i === newIndex ? 'true' : 'false');
    });

    currentIndex = newIndex;

    setTimeout(() => (isAnimating = false), ANIMATION_DURATION);
  }

  nextButton.addEventListener('click', () => {
    updateSlides((currentIndex + 1) % SLIDES_COUNT);
  });

  prevButton.addEventListener('click', () => {
    updateSlides((currentIndex - 1 + SLIDES_COUNT) % SLIDES_COUNT);
  });

  paginationButtons.forEach((btn, i) => {
    btn.addEventListener('click', () => updateSlides(i));
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;

    if (e.key === 'ArrowRight') updateSlides((currentIndex + 1) % SLIDES_COUNT);
    if (e.key === 'ArrowLeft') updateSlides((currentIndex - 1 + SLIDES_COUNT) % SLIDES_COUNT);
  });

  updateSlides(0);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.features__accordion-header').forEach((header) => {
    header.addEventListener('click', () => {
      const item = header.closest('.features__item');
      const body = item.querySelector('.features__accordion-body');

      item.classList.toggle('is-active');

      if (item.classList.contains('is-active')) {
        body.style.maxHeight = 80 + 'px';
      } else {
        body.style.maxHeight = '0px';
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const langButton = document.querySelector('.lang-selector__button');
  const langList = document.querySelector('.lang-selector__list');
  const langItems = document.querySelectorAll('.lang-selector__item');
  const langText = document.querySelector('.lang-selector__text');

  langButton.addEventListener('click', (e) => {
    e.stopPropagation();
    langList.classList.toggle('visually-hidden');
  });

  langItems.forEach((item) => {
    item.addEventListener('click', () => {
      langText.textContent = item.textContent;
      langList.classList.add('visually-hidden');
    });
  });

  document.addEventListener('click', (e) => {
    if (!langList.classList.contains('visually-hidden')) {
      langList.classList.add('visually-hidden');
    }
  });
});
