
      $(document).ready(function(){
        $('.menu-toggle').click(function(){
          $('.menu-toggle').toggleClass('active')
          $('.menu').toggleClass('active')
        });
      });

      $( () => {
    
        //On Scroll Functionality
        $(window).scroll( () => {
          var windowTop = $(window).scrollTop();
          windowTop > 50 ? $('header').addClass('og-hf') : $('header').removeClass('og-hf');
        });
      });
      $(document).ready(() => {
        // Initial styling with black text color for the elements
        $('.logo, h1').css('color', 'black');
    
        // On Scroll Functionality
        $(window).scroll(() => {
            var windowTop = $(window).scrollTop();
            if (windowTop > 0) {
                // Change text color to black when scrolling
                $('.logo, h1').css('color', 'white');
            } else {
                // Change text color to white when at the top
                $('.logo, h1').css('color', 'black');
            }
        });
    });
    




















    //   $(document).ready(() => {
    //     // Initial state
    //     let isScrolled = false;
    
    //     // On Scroll Functionality
    //     $(window).scroll(() => {
    //         const windowTop = $(window).scrollTop();
    //         const logo = $('.logo');
    
    //         if (windowTop > 0 && !isScrolled) {
    //             // Change the background color and text color on scroll
    //             logo.addClass('black-logo'); // Add a class for black logo styling
    //             isScrolled = true;
    //         } else if (windowTop === 0 && isScrolled) {
    //             // Revert to initial styling when at the top
    //             logo.removeClass('black-logo'); // Remove the black logo class
    //             isScrolled = false;
    //         }
    //     });
    // });
    

      

      $('.counting').each(function() {
        var $this = $(this),
        countTo = $this.attr('data-count');
  
      $({ countNum: $this.text()}).animate({
        countNum: countTo
        },

      {

      duration: 3000,
      easing:'linear',
      step: function() {
      $this.text(Math.floor(this.countNum));
    },
      complete: function() {
      $this.text(this.countNum);
      //alert('finished');
    }

    });  
  
  });

  $(document).ready(function() {
    var owl = $('.owl-carousel');
    owl.owlCarousel({
      loop: true,
      margin: 10,
      navRewind: false,
      responsive: {
        0: {
          items: 1
        },

        440:{
          items: 2
        },
        600: {
          items: 3
        },
        1000: {
          items: 4
        }
      }
    })
  })

