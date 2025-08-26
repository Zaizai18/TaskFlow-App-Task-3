document.querySelector("#startBtn").addEventListener("click", function () {
    const featuresSection = document.querySelector(".features");
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: "smooth" });
    }
  });


    const fadeElements = document.querySelectorAll('#reveal');

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    fadeElements.forEach(el => {
      appearOnScroll.observe(el);
    });


