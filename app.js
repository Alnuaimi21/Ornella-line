
const navbar = document.getElementById('navbar');
const heroVisual = document.getElementById('heroVisual');

const onScroll = () => {
  const y = window.scrollY || document.documentElement.scrollTop;
  navbar.classList.toggle('scrolled', y > 18);
  if (heroVisual) heroVisual.style.transform = `translateY(${y * -0.025}px)`;
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 55, 300)}ms`;
  observer.observe(el);
});
