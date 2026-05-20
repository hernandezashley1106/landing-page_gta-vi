window.addEventListener('DOMContentLoaded', function () {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);
  gsap.set(document.getElementById('sec-1'), { opacity: 0, visibility: 'hidden' });
  gsap.set(document.getElementById('sec-2'), { opacity: 0, visibility: 'hidden' });

  var heroKey       = document.getElementById('hero-key');
  var heroKeyLogo   = document.getElementById('hero-key-logo');
  var heroFooter    = document.getElementById('hero-footer');
  var heroPlayWrap  = document.getElementById('hero-play-button-wrap');
  var logoMask      = document.getElementById('logo-mask');
  var keepScrolling = document.getElementById('keep-scrolling');
  var sec1          = document.getElementById('sec-1');
  var sec2          = document.getElementById('sec-2');
  var sec3          = document.getElementById('sec-3');
  var sec3b         = document.getElementById('sec-3b');
  var sec3c         = document.getElementById('sec-3c');
  var sec3d        = document.getElementById('sec-3d');
  var sec3e        = document.getElementById('sec-3e');
  var sec4          = document.getElementById('sec-4');
  var sec5          = document.getElementById('sec-5');
  var logoMain      = document.querySelector('.logo-sec1');
  var logoSec4      = document.querySelector('.logo-sec4');

  gsap.set(sec3, { opacity: 0, visibility: 'hidden' });
  gsap.set(sec3b, { opacity: 0, visibility: 'hidden' });
  gsap.set(sec3c, { opacity: 0, visibility: 'hidden' });
  gsap.set(sec3d, { opacity: 0, visibility: 'hidden' });
  gsap.set(sec3e, { opacity: 0, visibility: 'hidden' });
  gsap.set(sec4, { opacity: 0, visibility: 'hidden' });
  gsap.set(sec5, { opacity: 0, visibility: 'hidden' });

  var finalSize = Math.max(20, (280 / window.innerWidth) * 100);

  window.addEventListener('resize', function () {
    finalSize = Math.max(20, (280 / window.innerWidth) * 100);
  });

  function setMaskSize(pct) {
    logoMask.style.webkitMaskSize = pct + '%';
    logoMask.style.maskSize       = pct + '%';
  }

  var maskProxy = { size: 3500 };

  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end:   '+=1600vh',
      scrub: 1,
    },
  });

  tl
    .to(heroKey,      { duration: 1, scale: 1, ease: 'power2.out' })
    .to(heroKeyLogo,  { opacity: 0 }, '<')
    .to(heroFooter,   { opacity: 0 }, '<')
    .to(heroPlayWrap, { opacity: 0 }, '<')
    .to(maskProxy, {
      size: 15,
      ease: 'power2.inOut',
      onUpdate: function () { setMaskSize(maskProxy.size); },
    }, 0.15)
    .to(heroKey, { opacity: 0, duration: 0.2, onComplete: function () { heroPlayWrap.style.pointerEvents = 'none'; }, onReverseComplete: function () { heroPlayWrap.style.pointerEvents = 'auto'; } }, 0.4);

  if (keepScrolling) {
    ScrollTrigger.create({
      trigger: document.body,
      start: 'top+=60 top',
      onEnter:     function () { gsap.to(keepScrolling, { opacity: 0, duration: 0.4 }); },
      onLeaveBack: function () { gsap.to(keepScrolling, { opacity: 1, duration: 0.4 }); },
    });
  }

  var videoModal   = document.getElementById('video-modal');
  var videoIframe  = document.getElementById('video-modal-iframe');
  var videoClose   = document.getElementById('video-modal-close');
  var videoOverlay = document.getElementById('video-modal-overlay');

  if (heroPlayWrap) {
    heroPlayWrap.addEventListener('click', function () {
      videoIframe.src = 'https://www.youtube-nocookie.com/embed/QdBZY2fkU-0?autoplay=1';
      videoModal.classList.add('is-open');
    });
  }

  function closeModal() {
    videoModal.classList.remove('is-open');
    videoIframe.src = '';
  }

  if (videoClose)   videoClose.addEventListener('click', closeModal);
  if (videoOverlay) videoOverlay.addEventListener('click', closeModal);

  var jasonVideo   = document.getElementById('jason-video');
  var jasonTarget  = 0;
  var jasonCurrent = 0;
  var luciaVideo   = document.getElementById('lucia-video');
  var luciaTarget  = 0;
  var luciaCurrent = 0;
  var calVideo   = document.getElementById('cal-video');
  var calTarget  = 0;
  var calCurrent = 0;
  var boobieVideo  = document.getElementById('boobie-video');
  var boobieTarget  = 0;
  var boobieCurrent = 0;
  var drequanVideo = document.getElementById('drequan-video');
  var drequanTarget  = 0;
  var drequanCurrent = 0; 


  function updateJasonVideo() {
    if (jasonVideo && jasonVideo.readyState >= 2) {
      jasonCurrent += (jasonTarget - jasonCurrent) * 0.08;
      if (Math.abs(jasonTarget - jasonCurrent) > 0.001) {
        jasonVideo.pause();
        jasonVideo.currentTime = jasonCurrent;
      }
    }
    requestAnimationFrame(updateJasonVideo);
  }
  updateJasonVideo();

  function updateLuciaVideo() {
  if (luciaVideo && luciaVideo.readyState >= 2) {
    luciaCurrent += (luciaTarget - luciaCurrent) * 0.08;
    if (Math.abs(luciaTarget - luciaCurrent) > 0.001) {
      luciaVideo.pause();
      luciaVideo.currentTime = luciaCurrent;
    }
  }
  requestAnimationFrame(updateLuciaVideo);
}
updateLuciaVideo();

function updateCalVideo() {
  if (calVideo && calVideo.readyState >= 2) {
    calCurrent += (calTarget - calCurrent) * 0.08;
    if (Math.abs(calTarget - calCurrent) > 0.001) {
      calVideo.pause();
      calVideo.currentTime = calCurrent;
    }
  }
  requestAnimationFrame(updateCalVideo);
}
updateCalVideo();

function updateBoobieVideo() {
  if (boobieVideo && boobieVideo.readyState >= 2) {
    boobieCurrent += (boobieTarget - boobieCurrent) * 0.08;
    if (Math.abs(boobieTarget - boobieCurrent) > 0.001) {
      boobieVideo.pause();
      boobieVideo.currentTime = boobieCurrent;
    }
  }
  requestAnimationFrame(updateBoobieVideo);
}
updateBoobieVideo();

function updateDrequanVideo() {
  if (drequanVideo && drequanVideo.readyState >= 2) {
    drequanCurrent += (drequanTarget - drequanCurrent) * 0.08;
    if (Math.abs(drequanTarget - drequanCurrent) > 0.001) {
      drequanVideo.pause();
      drequanVideo.currentTime = drequanCurrent;
    }
  }
  requestAnimationFrame(updateDrequanVideo);
}
updateDrequanVideo();

  var navMenu    = document.getElementById('nav-menu');
  var navOverlay = document.getElementById('nav-overlay');
  var navClose   = document.getElementById('nav-close');
  var menuToggle = document.querySelector('.menu-toggle');

  function openMenu() {
    navMenu.classList.add('is-open');
    navMenu.setAttribute('aria-hidden', 'false');
  }

  function closeMenu() {
    navMenu.classList.remove('is-open');
    navMenu.setAttribute('aria-hidden', 'true');
  }

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (navClose)   navClose.addEventListener('click', closeMenu);
  if (navOverlay) navOverlay.addEventListener('click', closeMenu);

  var navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var section = link.getAttribute('data-section');
      var total   = document.body.scrollHeight - window.innerHeight;

      var targets = {
  'hero':   0,
  'sec-1':  0.12,
  'sec-2':  0.25,
  'sec-3':  0.30,
  'sec-3b': 0.46,
  'sec-3c': 0.59,
  'sec-3d': 0.71,
  'sec-3e': 0.85,
  'sec-4':  0.98,
};

      var target = targets[section];
      if (target !== undefined) {
        window.scrollTo({ top: total * target, behavior: 'smooth' });
      }

      closeMenu();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeMenu();
    }
  });

  window.addEventListener('scroll', function () {
  var scrollY = window.scrollY;
  var total   = document.body.scrollHeight - window.innerHeight;
  var pct     = scrollY / total;

if (pct < 0.03) {
  gsap.set(sec1,     { opacity: 0, visibility: 'hidden' });
  gsap.set(logoMask, { opacity: 1 });
  gsap.set(logoMain, { opacity: 0, visibility: 'hidden' });
} else if (pct >= 0.03 && pct <= 0.08) {
  var p = (pct - 0.03) / 0.05;
  gsap.set(sec1,     { opacity: 0, visibility: 'hidden' });
  gsap.set(logoMask, { opacity: 1 - p });
  gsap.set(logoMain, { opacity: 0, visibility: 'hidden' });
} else if (pct > 0.08 && pct <= 0.12) {
  var p = (pct - 0.08) / 0.04;
  gsap.set(sec1,     { opacity: p, visibility: 'visible' });
  gsap.set(logoMask, { opacity: 0 });
  gsap.set(logoMain, { opacity: p, visibility: 'visible' });
} else if (pct > 0.12 && pct <= 0.16) {
  gsap.set(sec1,     { opacity: 1, visibility: 'visible' });
  gsap.set(logoMask, { opacity: 0 });
  gsap.set(logoMain, { opacity: 1, visibility: 'visible' });
} else if (pct > 0.16 && pct <= 0.20) {
  var p = 1 - (pct - 0.16) / 0.04;
  gsap.set(sec1,     { opacity: p, visibility: 'visible' });
  gsap.set(logoMask, { opacity: 0 });
  gsap.set(logoMain, { opacity: p, visibility: 'visible' });
} else {
  gsap.set(sec1,     { opacity: 0, visibility: 'hidden' });
  gsap.set(logoMask, { opacity: 0 });
  gsap.set(logoMain, { opacity: 0, visibility: 'hidden' });
}

if (pct < 0.20) {
  gsap.set(sec2, { opacity: 0, visibility: 'hidden' });
} else if (pct >= 0.20 && pct <= 0.24) {
  var p = (pct - 0.20) / 0.04;
  gsap.set(sec2, { opacity: p, visibility: 'visible' });
} else if (pct > 0.24 && pct <= 0.30) {
  gsap.set(sec2, { opacity: 1, visibility: 'visible' });
} else if (pct > 0.30 && pct <= 0.34) {
  var p = 1 - (pct - 0.30) / 0.04;
  gsap.set(sec2, { opacity: Math.max(0, p), visibility: p > 0.01 ? 'visible' : 'hidden' });
} else {
  gsap.set(sec2, { opacity: 0, visibility: 'hidden' });
}

  if (pct < 0.26) {
    gsap.set(sec3, { opacity: 0, visibility: 'hidden' });
  } else if (pct >= 0.26 && pct <= 0.29) {
    var p = (pct - 0.26) / 0.03;
    gsap.set(sec3, { opacity: p, visibility: 'visible' });
  } else if (pct > 0.29 && pct <= 0.37) {
    gsap.set(sec3, { opacity: 1, visibility: 'visible' });
  } else if (pct > 0.37 && pct <= 0.40) {
    var p = 1 - (pct - 0.37) / 0.03;
    gsap.set(sec3, { opacity: Math.max(0, p), visibility: p > 0.01 ? 'visible' : 'hidden' });
  } else {
    gsap.set(sec3, { opacity: 0, visibility: 'hidden' });
  }
  if (pct >= 0.26 && pct <= 0.40) {
    var range   = (pct - 0.26) / 0.14;
    jasonTarget = range * (jasonVideo ? jasonVideo.duration : 0);
  }

 
  if (pct < 0.40) {
    gsap.set(sec3b, { opacity: 0, visibility: 'hidden' });
  } else if (pct >= 0.40 && pct <= 0.43) {
    var p = (pct - 0.40) / 0.03;
    gsap.set(sec3b, { opacity: p, visibility: 'visible' });
  } else if (pct > 0.43 && pct <= 0.51) {
    gsap.set(sec3b, { opacity: 1, visibility: 'visible' });
  } else if (pct > 0.51 && pct <= 0.54) {
    var p = 1 - (pct - 0.51) / 0.03;
    gsap.set(sec3b, { opacity: Math.max(0, p), visibility: p > 0.01 ? 'visible' : 'hidden' });
  } else {
    gsap.set(sec3b, { opacity: 0, visibility: 'hidden' });
  }
  if (pct >= 0.40 && pct <= 0.54) {
    var range   = (pct - 0.40) / 0.14;
    luciaTarget = range * (luciaVideo ? luciaVideo.duration : 0);
  }


  if (pct < 0.54) {
    gsap.set(sec3c, { opacity: 0, visibility: 'hidden' });
  } else if (pct >= 0.54 && pct <= 0.57) {
    var p = (pct - 0.54) / 0.03;
    gsap.set(sec3c, { opacity: p, visibility: 'visible' });
  } else if (pct > 0.57 && pct <= 0.65) {
    gsap.set(sec3c, { opacity: 1, visibility: 'visible' });
  } else if (pct > 0.65 && pct <= 0.68) {
    var p = 1 - (pct - 0.65) / 0.03;
    gsap.set(sec3c, { opacity: Math.max(0, p), visibility: p > 0.01 ? 'visible' : 'hidden' });
  } else {
    gsap.set(sec3c, { opacity: 0, visibility: 'hidden' });
  }
  if (pct >= 0.54 && pct <= 0.68) {
    var range  = (pct - 0.54) / 0.14;
    calTarget  = range * (calVideo ? calVideo.duration : 0);
  }

  
  if (pct < 0.68) {
    gsap.set(sec3d, { opacity: 0, visibility: 'hidden' });
  } else if (pct >= 0.68 && pct <= 0.71) {
    var p = (pct - 0.68) / 0.03;
    gsap.set(sec3d, { opacity: p, visibility: 'visible' });
  } else if (pct > 0.71 && pct <= 0.79) {
    gsap.set(sec3d, { opacity: 1, visibility: 'visible' });
  } else if (pct > 0.79 && pct <= 0.82) {
    var p = 1 - (pct - 0.79) / 0.03;
    gsap.set(sec3d, { opacity: Math.max(0, p), visibility: p > 0.01 ? 'visible' : 'hidden' });
  } else {
    gsap.set(sec3d, { opacity: 0, visibility: 'hidden' });
  }
  if (pct >= 0.68 && pct <= 0.82) {
    var range    = (pct - 0.68) / 0.14;
    boobieTarget = range * (boobieVideo ? boobieVideo.duration : 0);
  }

  
  if (pct < 0.82) {
    gsap.set(sec3e, { opacity: 0, visibility: 'hidden' });
  } else if (pct >= 0.82 && pct <= 0.85) {
    var p = (pct - 0.82) / 0.03;
    gsap.set(sec3e, { opacity: p, visibility: 'visible' });
  } else if (pct > 0.85 && pct <= 0.93) {
    gsap.set(sec3e, { opacity: 1, visibility: 'visible' });
  } else if (pct > 0.93 && pct <= 0.96) {
    var p = 1 - (pct - 0.93) / 0.03;
    gsap.set(sec3e, { opacity: Math.max(0, p), visibility: p > 0.01 ? 'visible' : 'hidden' });
  } else {
    gsap.set(sec3e, { opacity: 0, visibility: 'hidden' });
  }
  if (pct >= 0.82 && pct <= 0.96) {
    var range     = (pct - 0.82) / 0.14;
    drequanTarget = range * (drequanVideo ? drequanVideo.duration : 0);
  }

  if (pct < 0.96) {
    gsap.set(sec4,     { opacity: 0, visibility: 'hidden', y: 0 });
    gsap.set(logoSec4, { opacity: 0, visibility: 'hidden', y: 0 });
  } else if (pct >= 0.96 && pct <= 0.975) {
    const p = (pct - 0.96) / 0.015;
    gsap.set(sec4,     { opacity: p, visibility: 'visible', y: 0 });
    gsap.set(logoSec4, { opacity: p, visibility: 'visible', y: 0 });
  } else if (pct > 0.975 && pct <= 1) {
    const p = (pct - 0.975) / 0.025;
    gsap.set(sec4,     { opacity: 1, visibility: 'visible', y: -260 * p });
    gsap.set(logoSec4, { opacity: 1, visibility: 'visible', y: -260 * p });
  } else {
    gsap.set(sec4,     { opacity: 1, visibility: 'visible', y: -260 });
    gsap.set(logoSec4, { opacity: 1, visibility: 'visible', y: -260 });
  }


  if (pct < 0.985) {
    gsap.set(sec5, { opacity: 0, visibility: 'hidden', y: 120 });
  } else if (pct >= 0.985 && pct <= 0.995) {
    const p = (pct - 0.985) / 0.010;
    gsap.set(sec5, { opacity: p, visibility: 'visible', y: 120 - (120 * p) });
  } else if (pct > 0.995 && pct <= 1) {
    const p = (pct - 0.995) / 0.005;
    gsap.set(sec5, { opacity: 1, visibility: 'visible', y: -80 * p });
  } else {
    gsap.set(sec5, { opacity: 1, visibility: 'visible', y: -80 });
  }
});
});
