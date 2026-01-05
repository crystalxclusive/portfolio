(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (!slides.length) return;

  let index = 0;
  const interval = 4000; // 4s autoplay
  let timer;

  const show = (i) => {
    slides.forEach((s, idx) => {
      s.classList.toggle('hidden', idx !== i);
    });
    updateDots(i);
  }

  const next = () => {
    index = (index + 1) % slides.length;
    show(index);
  }

  const prev = () => {
    index = (index - 1 + slides.length) % slides.length;
    show(index);
  }

  // Dots
  const dotsContainer = document.getElementById('dots');
  const updateDots = (active) => {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.className = 'w-3 h-3 rounded-full bg-gray-400/60';
      if (i === active) b.className = 'w-3 h-3 rounded-full bg-brand-400';
      b.addEventListener('click', () => {
        index = i;
        show(index);
        resetTimer();
      });
      dotsContainer.appendChild(b);
    });
  }

  // Controls
  const nextBtn = document.getElementById('next');
  const prevBtn = document.getElementById('prev');
  nextBtn && nextBtn.addEventListener('click', () => { next(); resetTimer(); });
  prevBtn && prevBtn.addEventListener('click', () => { prev(); resetTimer(); });

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(next, interval);
  }

  // init
  show(index);
  timer = setInterval(next, interval);
})();
