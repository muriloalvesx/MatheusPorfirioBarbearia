  AOS.init();

  const swiper = new Swiper('.swiper', {
    loop: false,
    slidesPerView: 'auto',
    spaceBetween: 33,
    centeredSlides: true,
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    /*on: {
      init: function () {
          const videos = document.querySelectorAll('video');
          const activeIndex = this.realIndex;
          const activeSlide = document.getElementsByClassName('swiper-slide')[activeIndex];
          const activeVideo = activeSlide.getElementsByTagName('video')[0];
          activeVideo.muted = true;
          Array.prototype.forEach.call(videos, function(video){
            video.pause();
            video.currentTime = 0;
          })
          activeVideo.play();
      },

      slideChange: function () {
        const videos = document.querySelectorAll('video');
        const activeIndex = this.realIndex;
        const activeSlide = document.getElementsByClassName('swiper-slide')[activeIndex];
        //const activeVideo = activeSlide.getElementsByTagName('video')[0];
        activeVideo.muted = true;
        Array.prototype.forEach.call(videos, function(video){
          video.pause();
          video.currentTime = 0;
        })
        activeVideo.play();
    },
  },*/
  });

  //Swiper
//Swiper
var swiperr = new Swiper(".new-arrival", {
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  centeredSlides: true,
  breakpoints: {
    0: {
      slidesPerView: 0,
    },
    360: {
      slidesPerView: 2,
    },
    568:{
      slidesPerView: 2,
    },
    768:{
      slidesPerView: 2,
    },
    1020:{
      slidesPerView: 3,
  },
},
});
