const leadFormHero = document.getElementById('leadFormHero');
const leadFormFinal = document.getElementById('leadFormFinal');
const formSuccessHero = document.getElementById('formSuccessHero');
const formSuccessFinal = document.getElementById('formSuccessFinal');
const spotsLeft = document.getElementById('spotsLeft');
const stickyCta = document.getElementById('stickyCta');

function handleLeadSubmit(form, successEl) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successEl.hidden = false;
    form.querySelector('button[type="submit"]').disabled = true;
    form.style.opacity = '0.6';

    if (spotsLeft) {
      const n = Math.max(12, parseInt(spotsLeft.textContent, 10) - 1);
      spotsLeft.textContent = String(n);
    }
  });
}

handleLeadSubmit(leadFormHero, formSuccessHero);
handleLeadSubmit(leadFormFinal, formSuccessFinal);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
);

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 3, 2) * 0.06}s`;
  revealObserver.observe(el);
});

const cadastroSection = document.getElementById('cadastro');
const heroForm = document.getElementById('leadFormHero');

if (stickyCta && cadastroSection) {
  const toggleSticky = () => {
    const heroBottom = heroForm?.getBoundingClientRect().bottom ?? 0;
    const cadastroVisible = cadastroSection.getBoundingClientRect().top < window.innerHeight;
    const show = heroBottom < 0 && !cadastroVisible;
    stickyCta.hidden = !show;
  };

  window.addEventListener('scroll', toggleSticky, { passive: true });
  toggleSticky();
}

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=85&auto=format&fit=crop';

document.querySelectorAll('img[src*="unsplash.com"]').forEach((img) => {
  img.addEventListener('error', () => {
    if (!img.dataset.fallback) {
      img.dataset.fallback = '1';
      img.src = FALLBACK_IMG;
    }
  }, { once: true });
});
