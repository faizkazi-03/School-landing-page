

document.addEventListener('DOMContentLoaded', () => {

  
  const featuresSwiper = new Swiper('.features-swiper', {
    slidesPerView: 1,
    spaceBetween: 15,
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
      pauseOnHover: true,
    },
    navigation: {
      nextEl: '.arrow-next',
      prevEl: '.arrow-prev',
    },
    breakpoints: {
      
      480: {
        slidesPerView: 1.2,
        spaceBetween: 15
      },
  
      768: {
        slidesPerView: 2.2,
        spaceBetween: 20
      },
      
      1024: {
        slidesPerView: 4,
        spaceBetween: 25
      }
    }
  });

  
  const categoriesSwiper = new Swiper('.categories-swiper', {
    slidesPerView: 1.1,
    spaceBetween: 15,
    loop: true,
    centeredSlides: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      480: {
        slidesPerView: 1.5,
        spaceBetween: 15
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 20
      }
    }
  });


  const gallerySwiper = new Swiper('.gallery-swiper', {
    slidesPerView: 1.1,
    spaceBetween: 15,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      480: {
        slidesPerView: 1.5,
        spaceBetween: 20
      },
      768: {
        slidesPerView: 2.3,
        spaceBetween: 25
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30
      }
    }
  });

  
  const heroVerticalSwiper = new Swiper('.hero-vertical-swiper', {
    direction: 'vertical',
    slidesPerView: 2,
    spaceBetween: 15,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    speed: 800,
  });

});
