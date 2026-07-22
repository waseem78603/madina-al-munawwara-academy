/* ==========================================================================
   MADINA AL MUNAWWARA ACADEMY — Interactions
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll Progress Bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTop');

  function onScroll(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';

    if (header) header.classList.toggle('scrolled', scrollTop > 40);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('show', scrollTop > 500);

    updateActiveNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile Nav Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  mainNav?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', false);
    });
  });

  /* ---------- Active Nav Link on Scroll ---------- */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['home','about','courses','teacher','reviews','contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav(){
    let currentId = sections[0]?.id;
    const scrollPos = window.scrollY + 140;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }

  /* ---------- Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Testimonial Slider ---------- */
  const track = document.getElementById('sliderTrack');
  const cards = track ? Array.from(track.children) : [];
  const dotsWrap = document.getElementById('sliderDots');
  const prevArrow = document.getElementById('prevArrow');
  const nextArrow = document.getElementById('nextArrow');
  const sliderEl = document.getElementById('testimonialSlider');

  let cardsPerView = window.innerWidth > 860 ? 2 : 1;
  let currentIndex = 0;
  let autoplayTimer = null;

  function totalSlides(){
    return Math.max(1, cards.length - cardsPerView + 1);
  }

  function buildDots(){
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const count = totalSlides();
    for (let i = 0; i < count; i++){
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', 'Go to review ' + (i + 1));
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateSlider(){
    if (!track || !cards.length) return;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(cards[0]).marginRight) || 0;
    const offset = (cardWidth + gap) * currentIndex;
    track.style.transform = `translateX(-${offset}px)`;

    dotsWrap?.querySelectorAll('button').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function goToSlide(index){
    const max = totalSlides() - 1;
    currentIndex = Math.max(0, Math.min(index, max));
    updateSlider();
  }

  function nextSlide(){
    const max = totalSlides() - 1;
    currentIndex = currentIndex >= max ? 0 : currentIndex + 1;
    updateSlider();
  }

  function prevSlide(){
    const max = totalSlides() - 1;
    currentIndex = currentIndex <= 0 ? max : currentIndex - 1;
    updateSlider();
  }

  function startAutoplay(){
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 6000);
  }
  function stopAutoplay(){
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  if (track && cards.length){
    buildDots();
    updateSlider();
    startAutoplay();

    nextArrow?.addEventListener('click', () => { nextSlide(); startAutoplay(); });
    prevArrow?.addEventListener('click', () => { prevSlide(); startAutoplay(); });

    sliderEl?.addEventListener('mouseenter', stopAutoplay);
    sliderEl?.addEventListener('mouseleave', startAutoplay);

    window.addEventListener('resize', () => {
      const newCardsPerView = window.innerWidth > 860 ? 2 : 1;
      if (newCardsPerView !== cardsPerView){
        cardsPerView = newCardsPerView;
        currentIndex = 0;
        buildDots();
      }
      updateSlider();
    });

    // basic touch swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (dx > 50) prevSlide();
      else if (dx < -50) nextSlide();
      startAutoplay();
    }, { passive: true });
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.accordion-item').forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item.open').forEach(openItem => {
        if (openItem !== item){
          openItem.classList.remove('open');
          openItem.querySelector('.accordion-panel').style.maxHeight = null;
        }
      });
      item.classList.toggle('open', !isOpen);
      panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : null;
    });
  });

  /* ---------- Connect Widget ---------- */
  const connectWidget = document.getElementById('connectWidget');
  const connectToggle = document.getElementById('connectToggle');
  connectToggle?.addEventListener('click', () => {
    connectWidget.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (connectWidget && !connectWidget.contains(e.target)){
      connectWidget.classList.remove('open');
    }
  });

  /* ---------- Admission Form Success Message ---------- */
  const admissionForm = document.getElementById('admissionForm');
  const formSuccess = document.getElementById('formSuccess');

  admissionForm?.addEventListener('submit', () => {
    // FormSubmit handles the actual submission; show a local confirmation cue.
    setTimeout(() => {
      formSuccess?.classList.add('show');
    }, 300);
  });

});
