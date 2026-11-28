const track = document.querySelector('#photos-espaces');
const next = document.querySelector('.training-next');
const slides = Array.from(track.children);
let index = 0;

next.hidden = false;
next.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollTo({
    left: slides[index].offsetLeft,
    behavior: reducedMotion || index === 0 ? 'instant' : 'smooth',
  });
});

track.addEventListener('scrollend', () => {
  index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
});
