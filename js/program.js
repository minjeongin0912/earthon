document.addEventListener("DOMContentLoaded", () => {
    /* Program Category Filter */
    const filterButtons = document.querySelectorAll(".program-filter button");
    const missionCards = document.querySelectorAll(".mission-card");
  
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
  
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
  
        missionCards.forEach((card) => {
          const category = card.dataset.category;
  
          if (filter === "all" || filter === category) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  
    /* Special Mission Swiper */
    if (document.querySelector(".special-swiper") && window.Swiper) {
      new Swiper(".special-swiper", {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        speed: 600,
  
        navigation: {
          nextEl: ".special-next",
          prevEl: ".special-prev",
        },
      });
    }
  });