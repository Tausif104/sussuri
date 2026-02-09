(function ($) {
  "use strict";
  // Smooth scrolling using jQuery easing
if ($('#panel').length) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const panels = gsap.utils.toArray(".panel_section");
    let isSnapping = false;
    function goToSection(panel) {
        if (isSnapping) return;
        isSnapping = true;
        gsap.to(window, {
            scrollTo: {
                y: panel,
                autoKill: false
            },
            duration: 0.7,
            ease: "power3.out",
            onComplete: () => {
                isSnapping = false;
            }
        });
    }
    panels.forEach((panel) => {
        ScrollTrigger.create({
            trigger: panel,
            onEnter: () => goToSection(panel),
            onEnterBack: () => goToSection(panel)
        });
    });
}
function toggleVideo() {
  const video = document.querySelector('.video video');
  const playIcon = document.querySelector('.video .icon img');
  const pauseIcon = document.querySelector('.video .icon i');
  if (video.paused) {
    video.play();
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block'; 
  } else {
    video.pause();
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
  } 
}
document.querySelector('.video .icon').addEventListener('click', toggleVideo);
if($('.site_logo').length > 0){
    const logo = document.querySelector('.site_logo');
    let pos = { x: 0, y: 0 };
    let mouse = { x: 0, y: 0 };

    window.addEventListener("mousemove", (e) => {
    mouse.x = (e.clientX - window.innerWidth / 2) * 0.08;
    mouse.y = (e.clientY - window.innerHeight / 2) * 0.08;
    });

    gsap.ticker.add(() => {
        pos.x += (mouse.x - pos.x) * 0.08;
        pos.y += (mouse.y - pos.y) * 0.08;

        gsap.set(logo, {
            x: pos.x,
            y: pos.y,
            force3D: true
        });
    });
}

if ( $('#mapBox').length ){
        var $lat = $('#mapBox').data('lat');
        var $lon = $('#mapBox').data('lon');
        var $zoom = $('#mapBox').data('zoom');
        var $marker = $('#mapBox').data('marker');
        var $info = $('#mapBox').data('info');
        var $markerLat = $('#mapBox').data('mlat');
        var $markerLon = $('#mapBox').data('mlon');
        var map = new GMaps({
        el: '#mapBox',
        lat: $lat,
        lng: $lon,
        scrollwheel: false,
        scaleControl: true,
        streetViewControl: false,
        panControl: true,
        disableDoubleClickZoom: true,
        mapTypeControl: false,
        zoom: $zoom,
        });
        map.addMarker({
            lat: $markerLat,
            lng: $markerLon,
            icon: $marker,    
            infoWindow: {
              content: $info
            }
        })
    }

  
})(jQuery);
