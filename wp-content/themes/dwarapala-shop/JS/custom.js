/**
 * Dwarapala Shop Custom JavaScript — Anti-Flicker Edition
 */

jQuery(document).ready(function($) {

    /* ============ 1. SMOOTH SCROLL LINK ANCHOR ============ */
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 100
            }, 800);
        }
    });

    /* ============ 2. PARALLAX HERO VIDEO ============ */
    if ($('.hero-video').length) {
        $(window).on('scroll', function() {
            var scrolled = $(window).scrollTop();
            var $video = $('.hero-video-bg');
            var $content = $('.hero-3d');
            
            $video.css('transform', 'translate(-50%, calc(-50% + ' + (scrolled * 0.3) + 'px))');
            
            if (scrolled < 600) {
                $content.css('opacity', 1 - (scrolled / 600));
            }
        });
    }

    /* ============ 3. HEADER SHRINK ANTI-KEDIP ============ */
    var THRESHOLD_DOWN = 140;
    var THRESHOLD_UP   = 70;
    var ticking = false;

    function updateHeader() {
        var y = window.scrollY || window.pageYOffset;
        var $header = $('.site-header');
        var isScrolled = $header.hasClass('header-scrolled');

        if (!isScrolled && y > THRESHOLD_DOWN) {
            $header.addClass('header-scrolled');
        } else if (isScrolled && y < THRESHOLD_UP) {
            $header.removeClass('header-scrolled');
        }
        ticking = false;
    }

    $(window).on('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });

    updateHeader();

    /* ============ 4. HERO SLIDER ============ */
    var track = document.getElementById('dwHeroTrack');
    if (track) {
        var dots    = Array.prototype.slice.call(document.querySelectorAll('#dwHeroDots .dw-hero-slider__dot'));
        var prev    = document.getElementById('dwHeroPrev');
        var next    = document.getElementById('dwHeroNext');
        var slider  = track.closest('.dw-hero-slider');
        var total   = track.children.length;
        var current = 0;
        var timer   = null;
        var DELAY   = 6000;

        function go(i) {
            current = (i + total) % total;
            track.style.transform = 'translateX(-' + (current * 100) + '%)';
            dots.forEach(function (d, idx) {
                d.classList.toggle('is-active', idx === current);
            });
        }

        function stop() { if (timer) clearInterval(timer); }
        function play() { stop(); timer = setInterval(function () { go(current + 1); }, DELAY); }

        if (prev) prev.addEventListener('click', function () { go(current - 1); play(); });
        if (next) next.addEventListener('click', function () { go(current + 1); play(); });

        dots.forEach(function (d) {
            d.addEventListener('click', function () {
                go(parseInt(d.getAttribute('data-slide'), 10));
                play();
            });
        });

        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', play);

        var startX = 0;
        slider.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
        slider.addEventListener('touchend', function (e) {
            var dx = e.changedTouches[0].clientX - startX;
            if (Math.abs(dx) > 50) { go(dx < 0 ? current + 1 : current - 1); }
            play();
        }, { passive: true });

        slider.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft')  { go(current - 1); play(); }
            if (e.key === 'ArrowRight') { go(current + 1); play(); }
        });

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            play();
        }
    }

});