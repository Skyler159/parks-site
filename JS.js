$(function(){
    $('.bxslider').bxSlider({
      mode: 'fade',
      captions: true,
      slideWidth: 1000,
    });
  });


  // button for going to the top of the page 
  scrollButton = document.getElementById("buttonTop");

  function topFunction() {
    document.documentElement.scrollTop = 0;
  }
