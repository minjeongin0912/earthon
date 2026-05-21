document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");
  
    if (counters.length > 0) {
      const runCounter = (counter) => {
        const target = Number(counter.dataset.target);
        let current = 0;
  
        const duration = 1600;
        const frame = 16;
        const totalFrame = Math.round(duration / frame);
        const increment = target / totalFrame;
  
        const timer = setInterval(() => {
          current += increment;
  
          if (current >= target) {
            counter.textContent = target.toLocaleString();
            clearInterval(timer);
            return;
          }
  
          counter.textContent = Math.floor(current).toLocaleString();
        }, frame);
      };
  
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
  
            const counter = entry.target;
  
            if (!counter.classList.contains("counted")) {
              counter.classList.add("counted");
              runCounter(counter);
            }
  
            observer.unobserve(counter);
          });
        },
        {
          threshold: 0.45,
        }
      );
  
      counters.forEach((counter) => {
        counterObserver.observe(counter);
      });
    }
  
    const voicesSwiperEl = document.querySelector(".voices-swiper");
  
    if (voicesSwiperEl) {
      new Swiper(".voices-swiper", {
        slidesPerView: 1,
        spaceBetween: 34,
        loop: true,
        speed: 750,
  
        autoplay: {
          delay: 2600,
          disableOnInteraction: false,
        },
  
        navigation: {
          nextEl: ".voices-next",
          prevEl: ".voices-prev",
        },
  
        pagination: {
          el: ".voices-pagination",
          clickable: true,
        },
  
        breakpoints: {
          768: {
            slidesPerView: 2,
            spaceBetween: 36,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 42,
          },
        },
      });
    }
  });