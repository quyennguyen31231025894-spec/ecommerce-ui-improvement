// Hiệu ứng giao diện Quyên Movie Shop
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Bầu trời sao lấp lánh, trôi chậm
    function starfield(canvas) {
        var ctx = canvas.getContext('2d');
        var stars = [], w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
        function resize() {
            var r = canvas.getBoundingClientRect();
            w = r.width; h = r.height;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var n = Math.min(420, Math.floor(w * h / 3200));
            stars = [];
            for (var i = 0; i < n; i++) {
                stars.push({
                    x: Math.random() * w, y: Math.random() * h,
                    r: Math.random() < 0.08 ? Math.random() * 1.4 + 0.8 : Math.random() * 0.9 + 0.2,
                    a: Math.random() * 0.7 + 0.2, t: Math.random() * Math.PI * 2,
                    s: Math.random() * 0.02 + 0.004, v: Math.random() * 0.08 + 0.01
                });
            }
        }
        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (var i = 0; i < stars.length; i++) {
                var st = stars[i];
                if (!reduce) { st.t += st.s; st.x -= st.v; if (st.x < -2) st.x = w + 2; }
                var alpha = st.a * (0.55 + 0.45 * Math.sin(st.t));
                ctx.beginPath();
                ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,' + alpha.toFixed(3) + ')';
                if (st.r > 1.2) { ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(255,255,255,.8)'; } else { ctx.shadowBlur = 0; }
                ctx.fill();
            }
            if (!reduce) requestAnimationFrame(draw);
        }
        resize(); draw();
        window.addEventListener('resize', resize);
    }
    document.querySelectorAll('canvas.starfield').forEach(function (c) {
        if (c.closest('.curtain') && !document.documentElement.classList.contains('play-curtain')) return;
        starfield(c);
    });

    // Màn mở đầu: chỉ chạy lần đầu vào web trong phiên làm việc
    var curtain = document.querySelector('.curtain');
    if (curtain && document.documentElement.classList.contains('play-curtain')) {
        try { sessionStorage.setItem('qms-curtain', '1'); } catch (e) { }
        setTimeout(function () {
            curtain.remove();
            document.documentElement.classList.remove('play-curtain');
        }, 3800);
    } else {
        if (curtain) curtain.remove();
        document.documentElement.classList.remove('play-curtain');
    }

    // Thanh menu đổi nền khi cuộn
    var nav = document.querySelector('.cine-nav');
    function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 40); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Hiện dần từng phần khi cuộn tới
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduce) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        items.forEach(function (el, i) {
            var delay = el.dataset.delay ? el.dataset.delay : (el.classList.contains('movie-card') ? (i % 4) * 90 : 0);
            el.style.transitionDelay = delay + 'ms';
            io.observe(el);
        });
    } else {
        items.forEach(function (el) { el.classList.add('in'); });
    }

    // Nền banner trôi chậm khi cuộn (parallax)
    var bg = document.querySelector('[data-parallax]');
    if (bg && !reduce) {
        window.addEventListener('scroll', function () {
            bg.style.transform = 'translateY(' + (window.scrollY * 0.35) + 'px) scale(1.15)';
        }, { passive: true });
    }

    // Ánh đèn sân khấu chạy theo chuột trên banner
    var hero = document.querySelector('.hero');
    if (hero && !reduce) {
        hero.addEventListener('mousemove', function (e) {
            var r = hero.getBoundingClientRect();
            hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    }

    // Poster nghiêng 3D theo chuột
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.poster').forEach(function (p) {
            p.addEventListener('mousemove', function (e) {
                var r = p.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width - 0.5;
                var y = (e.clientY - r.top) / r.height - 0.5;
                p.style.transform = 'perspective(900px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 12) + 'deg) translateY(-6px)';
            });
            p.addEventListener('mouseleave', function () { p.style.transform = ''; });
        });
    }

    // Lọc phim theo thể loại
    var chips = document.querySelectorAll('.chip[data-filter]');
    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            chips.forEach(function (c) { c.classList.remove('active'); });
            chip.classList.add('active');
            var f = chip.dataset.filter;
            document.querySelectorAll('.movie-card').forEach(function (card) {
                var show = f === 'all' || card.dataset.genre === f;
                card.classList.toggle('is-hidden', !show);
                if (show) card.classList.add('in');
            });
        });
    });

    // Xem trước ảnh poster khi chọn file
    document.querySelectorAll('input[type=file][data-preview]').forEach(function (inp) {
        inp.addEventListener('change', function () {
            var img = document.getElementById(inp.dataset.preview);
            var file = inp.files && inp.files[0];
            if (img && file) { img.src = URL.createObjectURL(file); img.classList.remove('d-none'); }
        });
    });

    // Mã thể loại tự điền theo thể loại đã chọn
    var sel = document.getElementById('GenreID');
    var genreInput = document.getElementById('Genre');
    if (sel && genreInput) {
        var sync = function () { genreInput.value = sel.value; };
        if (!genreInput.value) sync();
        sel.addEventListener('change', sync);
    }
})();
