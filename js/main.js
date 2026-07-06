document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }

  // Header scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // FAQ accordion
  document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('[data-faq-item]');
      const content = item.querySelector('[data-faq-content]');
      const icon = btn.querySelector('[data-faq-icon]');
      const isOpen = !content.classList.contains('hidden');

      document.querySelectorAll('[data-faq-content]').forEach((el) => el.classList.add('hidden'));
      document.querySelectorAll('[data-faq-icon]').forEach((el) => el.classList.remove('rotate-45'));

      if (!isOpen) {
        content.classList.remove('hidden');
        icon?.classList.add('rotate-45');
      }
    });
  });

  // Testimonial carousel (mobile)
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dots = document.querySelectorAll('[data-testimonial-dot]');

  if (track && prevBtn && nextBtn) {
    let current = 0;
    const cards = track.querySelectorAll('[data-testimonial-card]');
    const total = cards.length;

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('bg-neutral-900', i === current);
        dot.classList.toggle('bg-neutral-300', i !== current);
      });
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    goTo(0);
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
});
