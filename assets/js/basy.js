
    document.addEventListener('DOMContentLoaded', () => {
      gsap.registerPlugin(ScrollTrigger);

      const body = document.body;
      const toggle = document.getElementById('menuToggle');
      const overlay = document.getElementById('menuOverlay');
      const discs = document.querySelectorAll('.disc');
      let closingTimer = null;

      function openMenu(){
        clearTimeout(closingTimer);
        body.classList.remove('menu-closing');
        body.classList.add('menu-open');
        toggle.setAttribute('aria-expanded', 'true');
        overlay.setAttribute('aria-hidden', 'false');
      }
      function closeMenu(){
        if(!body.classList.contains('menu-open')) return;
        body.classList.remove('menu-open');
        body.classList.add('menu-closing');
        toggle.setAttribute('aria-expanded', 'false');
        clearTimeout(closingTimer);
        closingTimer = setTimeout(() => {
          body.classList.remove('menu-closing');
          overlay.setAttribute('aria-hidden', 'true');
        }, window.innerWidth <= 980 ? 860 : 980);
      }
      function toggleMenu(){
        if(body.classList.contains('menu-open')) closeMenu();
        else if(!body.classList.contains('menu-closing')) openMenu();
      }
      toggle.addEventListener('click', toggleMenu);
      overlay.addEventListener('click', (e) => { if(e.target === overlay) closeMenu(); });
      document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeMenu(); });
      discs.forEach((disc) => {
        disc.addEventListener('click', () => {
          const link = disc.dataset.link;
          closeMenu();
          if(link && link.startsWith('#')){
            const target = document.querySelector(link);
            if(target){
              setTimeout(() => target.scrollIntoView({behavior:'smooth', block:'start'}), 160);
            }
          }
        });
      });

      const slidesSection = document.querySelector('[data-slides="section"]');
      const slides = Array.from(document.querySelectorAll('[data-slides="slide"]'));
      const lenis = new Lenis({ lerp: 0.07, smoothWheel: true, wheelMultiplier: 0.7, touchMultiplier: 1.1, syncTouch: true, syncTouchLerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);

      const ghost = document.createElement('div');
      ghost.className = 'ghost_slides';
      slidesSection.appendChild(ghost);
      const ghostItems = slides.map(() => {
        const g = document.createElement('div');
        g.className = 'ghost_slide';
        ghost.appendChild(g);
        return g;
      });

      gsap.set(slides, { position: 'fixed', top: 0, left: 0 });

      slides.forEach((slide, i) => {
        const lines = slide.querySelectorAll('[data-line]');
        gsap.set(slide, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(lines, { yPercent: 120 });

        ScrollTrigger.create({
          trigger: ghostItems[i],
          start: 'top top',
          end: 'bottom top',
          onEnter: () => activateSlide(i, 1),
          onEnterBack: () => activateSlide(i, -1),
          onLeave: () => {
            if(i === slides.length - 1) return;
            gsap.to(slide, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'power3.inOut', overwrite: true });
          },
          onLeaveBack: () => {
            gsap.to(slide, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.8, ease: 'power3.inOut', overwrite: true });
          }
        });

        function activateSlide(index, direction){
          slides.forEach((s, j) => {
            if(j < index){ gsap.set(s, { clipPath: 'inset(0% 0% 0% 0%)' }); }
            if(j > index){ gsap.set(s, { clipPath: 'inset(100% 0% 0% 0%)' }); }
          });
          gsap.to(slide, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut', overwrite: true });
          gsap.to(lines, { yPercent: 0, duration: 0.9, ease: 'power3.out', stagger: 0.05, overwrite: true });
        }
      });

      document.querySelectorAll('[data-jump]').forEach((link) => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          if(!href || !href.startsWith('#')) return;
          e.preventDefault();
          const target = document.querySelector(href);
          if(target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    });