/* ============================================================
   POSTIFY MARKETING — INTERACTIVE ENGINE
   Handles Loader, Rotating Headline, 3D Hero Stage, Magnetic
   CTAs, Before/After Image Sliders, 3D Flip Cards, Scroll
   Timeline, 3D Swipeable Testimonial Deck, Pricing, and FAQ.
   ============================================================ */

/* ============================================================
   0. CONVERSION TRACKING (GA4 + META PIXEL)
   ------------------------------------------------------------
   Paste your real IDs below when ready. While left blank,
   tracking safely records to `window.dataLayer` without making
   any failed network requests.
   ============================================================ */
const TRACKING_CONFIG = {
    ga4MeasurementId: 'G-DRQGMPB5KT', // e.g. 'G-XXXXXXXXXX'
    metaPixelId: '947536761687593'       // e.g. '123456789012345'
};

window.dataLayer = window.dataLayer || [];

function initTracking() {
    if (TRACKING_CONFIG.ga4MeasurementId) {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${TRACKING_CONFIG.ga4MeasurementId}`;
        document.head.appendChild(gaScript);

        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', TRACKING_CONFIG.ga4MeasurementId);
    }

    if (TRACKING_CONFIG.metaPixelId) {
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', TRACKING_CONFIG.metaPixelId);
        window.fbq('track', 'PageView');
    }
}

function trackEvent(eventName, params = {}) {
    window.dataLayer.push({ event: eventName, ...params });

    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }

    if (typeof window.fbq === 'function') {
        const fbMap = {
            whatsapp_click: 'Contact',
            email_click: 'Contact',
            phone_click: 'Contact',
            pricing_plan_select: 'InitiateCheckout',
            before_after_interact: 'ViewContent',
            review_view: 'ViewContent'
        };
        const standardEvent = fbMap[eventName];
        if (standardEvent) {
            window.fbq('track', standardEvent, params);
        } else {
            window.fbq('trackCustom', eventName, params);
        }
    }
}

/* ============================================================
   1. BEFORE & AFTER CLIENT RESULTS DATA
   ------------------------------------------------------------
   TO ADD YOUR ACTUAL PHOTOS:
   Drop your images inside `images/results/` matching the
   `beforeImg` and `afterImg` paths below (or edit the paths).
   Until a photo exists at that path, a clean styled preview
   placeholder is displayed automatically — zero broken icons.
   ============================================================ */
const RESULTS_DATA = [
    {
        id: 'zaveri-optical',
        client: 'Zaveri Optical',
        category: 'fashion',
        categoryLabel: 'Eyewear Retail',
        packageUsed: 'Starter Plan',
        beforeImg: 'images/results/zaveri-before.jpg',
        afterImg: 'images/results/zaveri-after.jpg',
        beforeSummary: '25-year-old store with virtually zero digital visibility and inconsistent phone-clicked updates.',
        afterSummary: 'Structured frame showcases, coached founder reels, and local buyers walking in from Instagram.',
        stats: ['Local Recognition', 'Coached Reels', 'Consistent Footfall'],
        beforeTiles: ['112', '84', '67'],
        afterTiles: ['18.4K', '9.2K', '24.6K']
    },
    {
        id: 'noor-beauty',
        client: 'Noor Beauty Care',
        category: 'beauty',
        categoryLabel: 'Beauty Studio',
        packageUsed: 'Starter Plan',
        beforeImg: 'images/results/noor-before.jpg',
        afterImg: 'images/results/noor-after.jpg',
        beforeSummary: 'Home-based studio struggling with amateur content that failed to reflect service quality.',
        afterSummary: 'Elevated boutique visual identity and crisp reel edits attracting high-intent bookings.',
        stats: ['Premium Brand Look', 'Higher Inquiries', 'Better Retention'],
        beforeTiles: ['156', '98', '134'],
        afterTiles: ['26.1K', '14.8K', '31.5K']
    },
    {
        id: 'aone-salon',
        client: 'A-One Salon',
        category: 'beauty',
        categoryLabel: 'Grooming & Salon',
        packageUsed: 'Production + Strategy',
        beforeImg: 'images/results/aone-before.jpg',
        afterImg: 'images/results/aone-after.jpg',
        beforeSummary: 'Low visibility, camera hesitation, and weak hook structure holding back reel performance.',
        afterSummary: 'Guided on-set shoots and storytelling hooks — very first reel hit 3x their usual views.',
        stats: ['3x First Reel Views', 'On-Set Coaching', 'Stronger Reach'],
        beforeTiles: ['240', '190', '145'],
        afterTiles: ['42K', '19.7K', '36.2K']
    },
    {
        id: 'sakhi-fashion',
        client: 'Sakhi Fashion',
        category: 'fashion',
        categoryLabel: 'Ladies Boutique',
        packageUsed: 'Reels + Meta Ads',
        beforeImg: 'images/results/sakhi-before.jpg',
        afterImg: 'images/results/sakhi-after.jpg',
        beforeSummary: 'New boutique entering a crowded market with limited brand recall and unpredictable reach.',
        afterSummary: 'Aesthetic outfit reels paired with targeted local ads bringing steady weekly walk-ins.',
        stats: ['Weekly Walk-Ins', 'Targeted Ads', 'Standout Feed'],
        beforeTiles: ['172', '128', '205'],
        afterTiles: ['54K', '28.9K', '63K']
    },
    {
        id: 'egg-world',
        client: 'Egg World',
        category: 'food',
        categoryLabel: 'Food Brand',
        packageUsed: 'Growth Package',
        beforeImg: 'images/results/eggworld-before.jpg',
        afterImg: 'images/results/eggworld-after.jpg',
        beforeSummary: 'Spent on previous agencies with flat reach, dull content, and almost no ROI.',
        afterSummary: 'High-energy food reels engineered for shareability — two viral reels within month one.',
        stats: ['2 Viral Reels', 'Faster Growth', 'Local Buzz'],
        beforeTiles: ['310', '220', '165'],
        afterTiles: ['120K', '86K', '94K']
    },
    {
        id: 'waycation-tours',
        client: 'Waycation Tours',
        category: 'food',
        categoryLabel: 'Travel Agency',
        packageUsed: 'Content Strategy',
        beforeImg: 'images/results/waycation-before.jpg',
        afterImg: 'images/results/waycation-after.jpg',
        beforeSummary: 'Tiny starting audience (152 followers) with scattered travel posts and minimal bookings.',
        afterSummary: 'Hook-driven itinerary reels crossed 1.3M combined views and built steady booking DMs.',
        stats: ['1.3M+ Reel Views', '152 Start Base', 'Booking Inquiries'],
        beforeTiles: ['140', '92', '118'],
        afterTiles: ['410K', '290K', '605K']
    }
];

/* ============================================================
   2. CLIENT TESTIMONIALS DATA (All 12 real stories)
   ============================================================ */
const TESTIMONIALS = [
    {
        text: "Since Postify took over our social media, our video quality and reel editing have reached an entirely new standard. What impressed me most is their Meta Ads management—we are consistently getting genuine, high-intent inquiries for laptops rather than spam leads. Their ROI focus is unmatched.",
        name: "Shiv Enterprise (Laptopworld)",
        initial: "S",
        avatarBg: "linear-gradient(135deg, #0284c7, #0369a1)",
        badge: "Tech Retail",
        badgeIcon: "fa-solid fa-laptop"
    },
    {
        text: "We've run our optical store for 25 years with virtually zero digital presence. Postify stepped in with their starter package and completely transformed how we showcase our frames and brand. Today, they've even coached me to create my own reels with confidence—local customers now walk in recognizing our store from Instagram!",
        name: "Zaveri Optical",
        initial: "Z",
        avatarBg: "linear-gradient(135deg, #0d9488, #115e59)",
        badge: "Eyewear",
        badgeIcon: "fa-solid fa-glasses"
    },
    {
        text: "Launching a new ladies' boutique in a competitive market was challenging, but Postify built us an authoritative social presence from day one. Their targeted ad campaigns and aesthetic reels translate directly into real walk-in footfall at our store every single week. They don't just post—they drive actual sales.",
        name: "Sakhi Fashion",
        initial: "S",
        avatarBg: "linear-gradient(135deg, #f43f5e, #be123c)",
        badge: "Fashion",
        badgeIcon: "fa-solid fa-bag-shopping"
    },
    {
        text: "I run a home-based studio and used to struggle with amateur content. Postify's starter package gave my profile an ultra-luxurious, boutique identity that immediately attracted high-paying clients. Their video editing is genuinely breathtaking! Devbhai treats small businesses with so much personal care and patience—I couldn't have asked for a better partner.",
        name: "Noor Beauty Care",
        initial: "N",
        avatarBg: "linear-gradient(135deg, #ec4899, #a21caf)",
        badge: "Beauty Care",
        badgeIcon: "fa-solid fa-spa"
    },
    {
        text: "I had massive camera anxiety and never imagined speaking on video. Postify's production team coached me on-set and guided every frame with ease. Our very first reel clocked 3x our usual views! Devbhai possesses a rare understanding of storytelling and knows exactly how to position a local salon as a standout premium brand.",
        name: "A-One Salon",
        initial: "A",
        avatarBg: "linear-gradient(135deg, #2563eb, #1e40af)",
        badge: "Grooming",
        badgeIcon: "fa-solid fa-scissors"
    },
    {
        text: "For our brand launch, Postify took complete charge of everything—from hiring professional models and directing 4K camera shoots to crafting a viral rollout roadmap. Within month one, multiple reels crossed 5x to 6x our industry's standard view counts, establishing instant credibility and brand authority in Ahmedabad.",
        name: "India Salon",
        initial: "I",
        avatarBg: "linear-gradient(135deg, #f59e0b, #b45309)",
        badge: "Brand Launch",
        badgeIcon: "fa-solid fa-wand-magic-sparkles"
    },
    {
        text: "Since Postify optimized our Instagram presence, our visibility has skyrocketed. We are getting significantly more views and local footfall. It truly works wonders for local businesses!",
        name: "Khodiyar Garments",
        initial: "K",
        avatarBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
        badge: "Apparel",
        badgeIcon: "fa-solid fa-shirt"
    },
    {
        text: "Postify held my hand from day one. Through professional video shoots, proven growth strategies, and highly creative ideas, they elevated my brand and positioned my profile squarely in the premium category.",
        name: "Elegant Layers by Khyati",
        initial: "E",
        avatarBg: "linear-gradient(135deg, #ec4899, #be185d)",
        badge: "Fashion",
        badgeIcon: "fa-solid fa-gem"
    },
    {
        text: "I spent thousands on other agencies with zero ROI. Postify changed everything. Within a month, we saw real results, and two of our reels went completely viral. They deliver what they promise.",
        name: "Egg World",
        initial: "E",
        avatarBg: "linear-gradient(135deg, #d97706, #92400e)",
        badge: "Food",
        badgeIcon: "fa-solid fa-utensils"
    },
    {
        text: "I've run my Garba classes for 9 years, but Postify took us to the next level. The creative business ideas and strategies they implemented helped us engage a massive new wave of students.",
        name: "Shakti Keshav Garba",
        initial: "S",
        avatarBg: "linear-gradient(135deg, #7c3aed, #4c1d95)",
        badge: "Dance",
        badgeIcon: "fa-solid fa-music"
    },
    {
        text: "Built a content strategy that crossed 1.3M reel views with just 152 followers. Turned Instagram into a consistent source of travel bookings.",
        name: "Waycation Tours",
        initial: "W",
        avatarBg: "linear-gradient(135deg, #0ea5e9, #0369a1)",
        badge: "Travel",
        badgeIcon: "fa-solid fa-plane-departure"
    },
    {
        text: "Positioned our brand strategically. Smart campaigns drove strong local recognition and increased footfall noticeably across the city.",
        name: "The Black Bird's Cafe",
        initial: "B",
        avatarBg: "linear-gradient(135deg, #1f2937, #111827)",
        badge: "Cafe",
        badgeIcon: "fa-solid fa-mug-hot"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initTracking();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeBillingDuration = 'monthly';

    /* ===== LOADER CURTAIN ===== */
    const loader = document.getElementById('loader');
    const loaderFill = document.getElementById('loaderFill');
    if (loader && loaderFill) {
        let pct = 0;
        const step = setInterval(() => {
            pct = Math.min(100, pct + Math.random() * 24 + 14);
            loaderFill.style.width = pct + '%';
            if (pct >= 100) {
                clearInterval(step);
                setTimeout(() => loader.classList.add('hidden'), 180);
            }
        }, 70);
    }

    /* ===== NAVBAR SCROLL, MOBILE MENU & SCROLL SPY ===== */
    const navbar = document.getElementById('navbar');
    const navHamburger = document.getElementById('navHamburger');
    const navLinks = document.getElementById('navLinks');
    const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll('a[href^="#"]')) : [];

    const updateNav = () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);

        const scrollPos = window.scrollY + 140;
        navAnchors.forEach(a => {
            const id = a.getAttribute('href');
            if (!id || id === '#') return;
            const sec = document.querySelector(id);
            if (!sec) return;
            const inRange = scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight;
            a.classList.toggle('active', inRange);
        });
    };
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();

    if (navHamburger && navLinks) {
        const closeMenu = () => {
            navHamburger.classList.remove('active');
            navHamburger.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('open');
        };

        navHamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('open');
            navHamburger.classList.toggle('active', isOpen);
            navHamburger.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !navHamburger.contains(e.target)) closeMenu();
        });
    }

    /* ===== SCROLL REVEAL OBSERVER ===== */
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
        revealEls.forEach(el => obs.observe(el));
    }

    /* ===== KINETIC HERO HEADLINE ROTATOR ===== */
    const words = Array.from(document.querySelectorAll('.rotator-word'));
    if (words.length > 1 && !prefersReducedMotion) {
        let idx = 0;
        setInterval(() => {
            const current = words[idx];
            idx = (idx + 1) % words.length;
            const next = words[idx];

            current.classList.remove('active');
            current.classList.add('exit');
            next.classList.remove('exit');
            // Force reflow so transition always replays cleanly
            void next.offsetWidth;
            next.classList.add('active');

            setTimeout(() => {
                current.classList.remove('exit');
            }, 680);
        }, 2800);
    }

    /* ===== NUMBER COUNTERS ===== */
    const counters = document.querySelectorAll('.proof-num[data-target]');
    if (counters.length) {
        const counterObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const suffix = el.dataset.suffix || '';
                const duration = 1200;
                const start = performance.now();

                const tick = (now) => {
                    const p = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - p, 3);
                    const val = Math.floor(target * eased);
                    el.textContent = val.toLocaleString('en-IN') + suffix;
                    if (p < 1) requestAnimationFrame(tick);
                    else el.textContent = target.toLocaleString('en-IN') + suffix;
                };
                requestAnimationFrame(tick);
                counterObs.unobserve(el);
            });
        }, { threshold: 0.4 });
        counters.forEach(el => counterObs.observe(el));
    }

    /* ===== 3D HERO STAGE TILT & BEFORE/AFTER SWITCH ===== */
    const heroStage = document.getElementById('heroStage');
    const stageBtns = document.querySelectorAll('[data-set-stage]');

    stageBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const state = btn.dataset.setStage;
            if (heroStage) heroStage.dataset.state = state;
            stageBtns.forEach(b => b.classList.toggle('active', b === btn));
        });
    });

    if (heroStage && !prefersReducedMotion && window.innerWidth > 960) {
        const hero = document.getElementById('hero');
        hero.addEventListener('mousemove', (e) => {
            const r = hero.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            heroStage.style.transform = `rotateY(${nx * 14}deg) rotateX(${ny * -12}deg)`;
        });
        hero.addEventListener('mouseleave', () => {
            heroStage.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    }

    /* ===== MAGNETIC BUTTONS ===== */
    if (!prefersReducedMotion && window.innerWidth > 960) {
        document.querySelectorAll('.btn-magnetic').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const r = btn.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
                btn.style.transform = `translate(${dx}px, ${dy}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ===== BEFORE & AFTER RESULTS SECTION ===== */
    const resultsGrid = document.getElementById('resultsGrid');
    const filterBar = document.getElementById('resultsFilters');
    const viewToggleBtns = document.querySelectorAll('.vt-btn[data-view]');
    let activeFilter = 'all';

    function buildPlaceholderHTML(type, item) {
        const tiles = type === 'before' ? item.beforeTiles : item.afterTiles;
        const filename = (type === 'before' ? item.beforeImg : item.afterImg).split('/').pop();
        const caption = type === 'before' ? 'Low reach & scattered content' : 'Viral reels & stronger brand look';
        const icon = type === 'before' ? 'fa-regular fa-eye-slash' : 'fa-solid fa-play';

        return `
            <div class="photo-placeholder ph-${type}">
                <div class="ph-wire-grid">
                    ${tiles.map(v => `
                        <div class="ph-tile">
                            <i class="${icon}"></i>
                            <span>${v}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="ph-slot-note">
                    <span>${caption}</span>
                    <span class="ph-file-pill">${filename}</span>
                </div>
            </div>
        `;
    }

    function renderResults(filter) {
        if (!resultsGrid) return;
        const list = filter === 'all'
            ? RESULTS_DATA
            : RESULTS_DATA.filter(item => item.category === filter);

        resultsGrid.innerHTML = list.map(item => `
            <article class="result-card reveal visible" data-id="${item.id}">
                <div class="result-card-head">
                    <div>
                        <h3 class="rc-title">${item.client}</h3>
                        <p class="rc-meta">${item.categoryLabel}</p>
                    </div>
                    <span class="rc-badge"><i class="fa-solid fa-bolt"></i> ${item.packageUsed}</span>
                </div>

                <div class="compare-stage" style="--pos: 50%;">
                    <!-- After Layer (Base) -->
                    <div class="compare-layer compare-after">
                        ${buildPlaceholderHTML('after', item)}
                        <img class="compare-photo" src="${item.afterImg}" alt="${item.client} after working with Postify Marketing"
                            loading="lazy" onerror="this.classList.add('is-missing')">
                        <span class="cmp-label cmp-label-after">AFTER</span>
                    </div>

                    <!-- Before Layer (Clipped) -->
                    <div class="compare-layer compare-before">
                        ${buildPlaceholderHTML('before', item)}
                        <img class="compare-photo" src="${item.beforeImg}" alt="${item.client} before working with Postify Marketing"
                            loading="lazy" onerror="this.classList.add('is-missing')">
                        <span class="cmp-label cmp-label-before">BEFORE</span>
                    </div>

                    <!-- Slider Handle -->
                    <div class="compare-handle" aria-hidden="true">
                        <div class="compare-knob"><i class="fa-solid fa-left-right"></i></div>
                    </div>
                    <input type="range" class="compare-range" min="0" max="100" value="50"
                        aria-label="Compare before and after for ${item.client}">
                </div>

                <div class="rc-compare-copy">
                    <div class="rc-box rc-box-before">
                        <strong><i class="fa-solid fa-arrow-trend-down"></i> Before</strong>
                        <p>${item.beforeSummary}</p>
                    </div>
                    <div class="rc-box rc-box-after">
                        <strong><i class="fa-solid fa-arrow-trend-up"></i> After</strong>
                        <p>${item.afterSummary}</p>
                    </div>
                </div>

                <div class="rc-stats">
                    ${item.stats.map(s => `<span class="rc-stat-chip"><i class="fa-solid fa-circle-check"></i> ${s}</span>`).join('')}
                </div>
            </article>
        `).join('');

        // Wire range sliders (+ tracked once per client drag)
        const draggedClients = new Set();
        resultsGrid.querySelectorAll('.compare-stage').forEach(stage => {
            const range = stage.querySelector('.compare-range');
            const clientId = stage.closest('.result-card')?.dataset.id || 'unknown';
            if (!range) return;
            const update = () => {
                stage.dataset.interacted = 'true';
                stage.style.setProperty('--pos', range.value + '%');
                if (!draggedClients.has(clientId)) {
                    draggedClients.add(clientId);
                    trackEvent('before_after_interact', { client_id: clientId, position: Number(range.value) });
                }
            };
            range.addEventListener('input', update);
            range.addEventListener('change', update);
            range.addEventListener('pointerdown', () => { stage.dataset.interacted = 'true'; });
        });

        // 1-time Auto-Demo Sweep on the FIRST Before/After Slider when entering viewport
        const firstStage = resultsGrid.querySelector('.compare-stage');
        if (firstStage && !prefersReducedMotion && !window.__baDemoPlayed) {
            const sweepObs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting || window.__baDemoPlayed) return;
                    if (resultsGrid.classList.contains('mode-split')) return;
                    window.__baDemoPlayed = true;
                    sweepObs.disconnect();

                    const range = firstStage.querySelector('.compare-range');
                    const keyframes = [
                        { p: 50, t: 0 },
                        { p: 72, t: 650 },
                        { p: 28, t: 1450 },
                        { p: 50, t: 2150 }
                    ];
                    const totalMs = 2150;
                    const startTs = performance.now();

                    const stepSweep = (now) => {
                        if (firstStage.dataset.interacted === 'true' || resultsGrid.classList.contains('mode-split')) return;
                        const elapsed = now - startTs;
                        if (elapsed >= totalMs) {
                            firstStage.style.setProperty('--pos', '50%');
                            if (range) range.value = 50;
                            return;
                        }
                        let i = 0;
                        while (i < keyframes.length - 1 && elapsed > keyframes[i + 1].t) i++;
                        const a = keyframes[i];
                        const b = keyframes[i + 1];
                        const seg = (elapsed - a.t) / (b.t - a.t);
                        const eased = 0.5 - 0.5 * Math.cos(Math.PI * seg);
                        const val = a.p + (b.p - a.p) * eased;
                        firstStage.style.setProperty('--pos', `${val.toFixed(1)}%`);
                        if (range) range.value = Math.round(val);
                        requestAnimationFrame(stepSweep);
                    };
                    setTimeout(() => requestAnimationFrame(stepSweep), 350);
                });
            }, { threshold: 0.45 });
            sweepObs.observe(firstStage);
        }

        // Subtle 3D tilt on desktop
        if (!prefersReducedMotion && window.innerWidth > 960) {
            resultsGrid.querySelectorAll('.result-card').forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    if (e.target.classList.contains('compare-range')) {
                        card.style.transform = '';
                        return;
                    }
                    const r = card.getBoundingClientRect();
                    const nx = (e.clientX - r.left) / r.width - 0.5;
                    const ny = (e.clientY - r.top) / r.height - 0.5;
                    card.style.transform = `perspective(1100px) rotateY(${nx * 5}deg) rotateX(${ny * -4}deg) translateY(-4px)`;
                });
                card.addEventListener('mouseleave', () => {
                    card.style.transform = '';
                });
            });
        }
    }

    renderResults(activeFilter);

    if (filterBar) {
        filterBar.querySelectorAll('.filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                activeFilter = pill.dataset.filter;
                filterBar.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
                renderResults(activeFilter);
                trackEvent('results_filter', { filter: activeFilter });
            });
        });
    }

    viewToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.view;
            viewToggleBtns.forEach(b => b.classList.toggle('active', b === btn));
            if (resultsGrid) resultsGrid.classList.toggle('mode-split', mode === 'split');
            trackEvent('results_view_change', { view_mode: mode });
        });
    });

    /* ===== 3D FLIP CARDS (Tap + Keyboard Support) ===== */
    document.querySelectorAll('.flip-card').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('flipped'));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('flipped');
            }
        });
    });

    /* ===== SCROLL-DRAWN PROCESS TIMELINE ===== */
    const timeline = document.getElementById('processTimeline');
    const timelineFill = document.getElementById('timelineFill');
    const timelineSteps = timeline ? Array.from(timeline.querySelectorAll('.timeline-step')) : [];

    const updateTimeline = () => {
        if (!timeline || !timelineFill) return;
        const r = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / (r.height + vh * 0.25)));
        timelineFill.style.width = `${progress * 100}%`;
        timelineFill.style.setProperty('--t-progress', `${progress * 100}%`);

        timelineSteps.forEach((step, i) => {
            const threshold = (i + 0.15) / timelineSteps.length;
            step.classList.toggle('active', progress >= threshold);
        });
    };
    window.addEventListener('scroll', updateTimeline, { passive: true });
    updateTimeline();

    /* ===== 3D SWIPEABLE TESTIMONIAL CARD STACK ===== */
    const deck = document.getElementById('cardDeck');
    const deckPrev = document.getElementById('deckPrev');
    const deckNext = document.getElementById('deckNext');
    const deckCurrent = document.getElementById('deckCurrent');
    const deckTotal = document.getElementById('deckTotal');
    const deckBarFill = document.getElementById('deckBarFill');
    const reviewModal = document.getElementById('reviewModal');
    const reviewModalBody = document.getElementById('reviewModalBody');
    const reviewModalClose = document.getElementById('reviewModalClose');

    if (deck) {
        let currentIndex = 0;
        let isAnimating = false;
        const total = TESTIMONIALS.length;
        if (deckTotal) deckTotal.textContent = String(total).padStart(2, '0');

        const cards = TESTIMONIALS.map((t, i) => {
            const el = document.createElement('article');
            el.className = 'swipe-card';
            el.dataset.index = i;
            el.innerHTML = `
                <div class="sc-top">
                    <span class="sc-quote-mark">&ldquo;</span>
                    <span class="sc-badge"><i class="${t.badgeIcon}"></i> ${t.badge}</span>
                </div>
                <div>
                    <p class="sc-text">${t.text}</p>
                    <button type="button" class="sc-read-more" data-open-review="${i}">
                        Read full story <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </button>
                </div>
                <div class="sc-author">
                    <div class="sc-avatar" style="background:${t.avatarBg};">${t.initial}</div>
                    <div>
                        <div class="sc-name">${t.name}</div>
                        <div class="sc-sub">Verified Postify Marketing Client</div>
                    </div>
                </div>
            `;
            deck.appendChild(el);
            return el;
        });

        function updateDeckUI() {
            cards.forEach((card, i) => {
                const offset = (i - currentIndex + total) % total;
                card.classList.remove('is-dragging', 'is-back', 'is-hidden');

                if (offset === 0) {
                    card.style.zIndex = total;
                    card.style.opacity = '1';
                    card.style.transform = 'translate3d(0, 0, 0) scale(1) rotateZ(0deg)';
                    card.style.pointerEvents = 'auto';
                } else if (offset === 1) {
                    card.classList.add('is-back');
                    card.style.zIndex = total - 1;
                    card.style.opacity = '0.92';
                    card.style.transform = 'translate3d(18px, 16px, -40px) scale(0.95) rotateZ(3deg)';
                } else if (offset === 2) {
                    card.classList.add('is-back');
                    card.style.zIndex = total - 2;
                    card.style.opacity = '0.72';
                    card.style.transform = 'translate3d(-16px, 30px, -80px) scale(0.9) rotateZ(-3deg)';
                } else if (offset === 3) {
                    card.classList.add('is-back');
                    card.style.zIndex = total - 3;
                    card.style.opacity = '0.42';
                    card.style.transform = 'translate3d(8px, 42px, -120px) scale(0.85) rotateZ(1.5deg)';
                } else {
                    card.classList.add('is-hidden');
                    card.style.zIndex = 0;
                    card.style.opacity = '0';
                    card.style.transform = 'translate3d(0, 48px, -140px) scale(0.82)';
                }
            });

            if (deckCurrent) deckCurrent.textContent = String(currentIndex + 1).padStart(2, '0');
            if (deckBarFill) deckBarFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
        }

        function goNext(flingDir = -1) {
            if (isAnimating) return;
            isAnimating = true;
            const topCard = cards[currentIndex];
            if (topCard && !prefersReducedMotion) {
                topCard.style.transform = `translate3d(${flingDir * 420}px, -30px, 40px) rotateZ(${flingDir * 16}deg)`;
                topCard.style.opacity = '0';
            }
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % total;
                updateDeckUI();
                isAnimating = false;
            }, prefersReducedMotion ? 0 : 190);
        }

        function goPrev() {
            if (isAnimating) return;
            currentIndex = (currentIndex - 1 + total) % total;
            updateDeckUI();
        }

        if (deckNext) deckNext.addEventListener('click', () => goNext(-1));
        if (deckPrev) deckPrev.addEventListener('click', goPrev);

        // Drag / Swipe handling on top card
        let dragging = false;
        let startX = 0;
        let currentX = 0;
        let activeCard = null;

        const onPointerDown = (e) => {
            if (e.target.closest('.sc-read-more')) return;
            activeCard = cards[currentIndex];
            if (!activeCard) return;
            dragging = true;
            startX = e.clientX;
            currentX = 0;
            activeCard.classList.add('is-dragging');
            activeCard.setPointerCapture?.(e.pointerId);
        };

        const onPointerMove = (e) => {
            if (!dragging || !activeCard) return;
            currentX = e.clientX - startX;
            const rot = currentX * 0.045;
            activeCard.style.transform = `translate3d(${currentX}px, ${Math.abs(currentX) * -0.05}px, 24px) rotateZ(${rot}deg)`;
        };

        const onPointerUp = () => {
            if (!dragging || !activeCard) return;
            dragging = false;
            activeCard.classList.remove('is-dragging');
            if (Math.abs(currentX) > 95) {
                if (currentX < 0) goNext(-1);
                else goNext(1);
            } else {
                updateDeckUI();
            }
            activeCard = null;
        };

        deck.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('pointercancel', onPointerUp);

        deck.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') goNext(-1);
            if (e.key === 'ArrowLeft') goPrev();
        });

        // Modal open on "Read full story"
        deck.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-open-review]');
            if (!btn || !reviewModal || !reviewModalBody) return;
            const t = TESTIMONIALS[parseInt(btn.dataset.openReview, 10)];
            reviewModalBody.innerHTML = `
                <div style="font-family:var(--font-display);font-size:3.5rem;line-height:0.6;color:var(--coral);font-weight:800;margin-bottom:18px;">&ldquo;</div>
                <p style="font-size:1.06rem;line-height:1.75;color:var(--text-ink);margin-bottom:26px;">${t.text}</p>
                <div style="display:flex;align-items:center;gap:14px;padding-top:18px;border-top:1px solid var(--border-light);">
                    <div style="width:48px;height:48px;border-radius:50%;background:${t.avatarBg};display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:800;font-size:1.1rem;color:#fff;">${t.initial}</div>
                    <div>
                        <div id="reviewModalName" style="font-family:var(--font-display);font-weight:800;font-size:1.05rem;">${t.name}</div>
                        <div style="display:inline-flex;align-items:center;gap:6px;margin-top:4px;padding:3px 10px;border-radius:999px;background:var(--bg-cream);border:1px solid var(--border-light);font-family:var(--font-mono);font-size:0.65rem;font-weight:700;text-transform:uppercase;">
                            <i class="${t.badgeIcon}" style="color:var(--coral);"></i> ${t.badge}
                        </div>
                    </div>
                </div>
            `;
            reviewModal.classList.add('active');
            document.body.classList.add('no-scroll');
            trackEvent('review_view', { client_name: t.name, badge: t.badge });
        });

        const closeReviewModal = () => {
            if (reviewModal) reviewModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        };

        if (reviewModalClose) reviewModalClose.addEventListener('click', closeReviewModal);
        if (reviewModal) {
            reviewModal.addEventListener('click', (e) => {
                if (e.target === reviewModal) closeReviewModal();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && reviewModal && reviewModal.classList.contains('active')) closeReviewModal();
        });

        updateDeckUI();
    }

    /* ===== PRICING DURATION SWITCHER ===== */
    (function initPricing() {
        const plans = {
            starter: {
                monthly: { price: '3,000' },
                '3mo': { price: '3,000' },
                '6mo': { price: '3,000' }
            },
            builder: {
                monthly: { price: '8,000' },
                '3mo': {
                    price: '7,333',
                    total: '₹22,000 billed quarterly',
                    save: 'Save ₹2,000',
                    bonus: '<i class="fa-solid fa-gift"></i> Bonus: Free Business Consulting included'
                },
                '6mo': {
                    price: '7,000',
                    total: '₹42,000 billed semi-annually',
                    save: 'Save ₹6,000',
                    bonus: '<i class="fa-solid fa-gift"></i> Bonus: Your Own Webpage included'
                }
            },
            dominator: {
                monthly: { price: '12,000' },
                '3mo': {
                    price: '11,000',
                    total: '₹33,000 billed quarterly',
                    save: 'Save ₹3,000',
                    bonus: '<i class="fa-solid fa-gift"></i> Bonus: Own Webpage + Camera/Model Shoot'
                },
                '6mo': {
                    price: '10,666',
                    total: '₹64,000 billed semi-annually',
                    save: 'Save ₹8,000',
                    bonus: '<i class="fa-solid fa-gift"></i> Bonus: Own Webpage + Influencer Collaboration Reel'
                }
            }
        };

        const options = document.querySelectorAll('.dur-option');
        const slider = document.getElementById('durSlider');
        const subEl = document.getElementById('durationSub');

        function moveSlider() {
            const active = document.querySelector('.dur-option.active');
            if (!active || !slider) return;
            slider.style.width = `${active.offsetWidth}px`;
            slider.style.left = `${active.offsetLeft}px`;
        }

        function applyDuration(dur) {
            const durLabels = {
                monthly: 'Monthly',
                '3mo': '3 Months',
                '6mo': '6 Months'
            };
            const planMeta = {
                starter: { name: 'Starter', btnId: 'btnSelectStarter' },
                builder: { name: 'Builder', btnId: 'btnSelectBuilder' },
                dominator: { name: 'Dominator', btnId: 'btnSelectDominator' }
            };

            Object.keys(plans).forEach(key => {
                const plan = plans[key];
                const data = plan[dur] || plan.monthly;
                const priceEl = document.getElementById(`${key}Price`);
                const origEl = document.getElementById(`${key}Original`);
                const saveEl = document.getElementById(`${key}Savings`);
                const totalEl = document.getElementById(`${key}Total`);
                const bonusEl = document.getElementById(`${key}Bonus`);

                if (priceEl) priceEl.textContent = data.price;

                // Keep WhatsApp CTA URL synced with chosen billing duration & price
                const meta = planMeta[key];
                const ctaBtn = meta ? document.getElementById(meta.btnId) : null;
                if (ctaBtn) {
                    const billingText = data.total
                        ? `${durLabels[dur]} - ₹${data.price}/month (${data.total})`
                        : `${durLabels[dur]} - ₹${data.price}/month`;
                    const msg = `Hi Postify Marketing, I'm interested in the ${meta.name} Plan (${billingText}).`;
                    ctaBtn.href = `https://wa.me/919724970993?text=${encodeURIComponent(msg)}`;
                }

                if (origEl) {
                    const showOrig = dur !== 'monthly' && data.price !== plan.monthly.price;
                    origEl.textContent = showOrig ? `₹${plan.monthly.price}/month` : '';
                    origEl.classList.toggle('dur-hide', !showOrig);
                }

                if (saveEl) {
                    saveEl.textContent = data.save || '';
                    saveEl.classList.toggle('dur-hide', !data.save);
                }

                if (totalEl) {
                    totalEl.textContent = data.total || '';
                    totalEl.classList.toggle('dur-hide', !data.total);
                }

                if (bonusEl) {
                    bonusEl.innerHTML = data.bonus || '';
                    bonusEl.classList.toggle('dur-hide', !data.bonus);
                }
            });

            if (subEl) {
                if (dur === 'monthly') {
                    subEl.innerHTML = 'Flexible monthly plans. Cancel anytime.';
                } else if (dur === '3mo') {
                    subEl.innerHTML = '<span class="save-highlight"><i class="fa-solid fa-tag"></i> Commit 3 months &amp; unlock bonus perks</span>';
                } else {
                    subEl.innerHTML = '<span class="save-highlight"><i class="fa-solid fa-tag"></i> Commit 6 months &amp; maximize your savings</span>';
                }
            }
        }

        options.forEach(opt => {
            opt.addEventListener('click', () => {
                options.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                activeBillingDuration = opt.dataset.dur;
                moveSlider();
                applyDuration(activeBillingDuration);
                trackEvent('pricing_duration_change', { duration: activeBillingDuration });
            });
        });

        window.addEventListener('resize', moveSlider);
        setTimeout(moveSlider, 60);
    })();

    /* ===== FAQ ACCORDION ===== */
    const faqItems = Array.from(document.querySelectorAll('.faq-item'));
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const willOpen = !item.classList.contains('active');
            faqItems.forEach(other => {
                other.classList.remove('active');
                const ob = other.querySelector('.faq-question');
                if (ob) ob.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ===== TRACKED CTA CLICKS (WhatsApp / Email / Phone / Plans / IG) ===== */
    document.querySelectorAll('[data-track]').forEach(el => {
        el.addEventListener('click', () => {
            const type = el.dataset.track;
            if (type === 'whatsapp') {
                trackEvent('whatsapp_click', { location: el.dataset.trackLabel || 'page' });
            } else if (type === 'email') {
                trackEvent('email_click', { location: el.dataset.trackLabel || 'page' });
            } else if (type === 'phone') {
                trackEvent('phone_click', { location: el.dataset.trackLabel || 'page' });
            } else if (type === 'instagram') {
                trackEvent('instagram_click', { location: el.dataset.trackLabel || 'page' });
            } else if (type === 'maps') {
                trackEvent('maps_click', { location: el.dataset.trackLabel || 'page' });
            } else if (type === 'pricing_plan_select') {
                trackEvent('pricing_plan_select', {
                    plan: el.dataset.plan || 'unknown',
                    duration: activeBillingDuration
                });
            }
        });
    });

    /* ===== QUICK PLAN SELECTOR HIGHLIGHT ===== */
    document.querySelectorAll('[data-highlight-plan]').forEach(link => {
        link.addEventListener('click', () => {
            const targetId = link.dataset.highlightPlan;
            const card = document.getElementById(targetId);
            if (!card) return;
            card.classList.remove('plan-flash');
            void card.offsetWidth;
            card.classList.add('plan-flash');
            trackEvent('plan_selector_click', { plan: targetId });
        });
    });

    /* ===== COPY OFFICE ADDRESS BUTTON ===== */
    const copyAddressBtn = document.getElementById('copyAddressBtn');
    if (copyAddressBtn) {
        const addressText = '315, Rhythm Plaza, Amar Jawan Circle, Nikol, Ahmedabad, Gujarat 382350';
        copyAddressBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(addressText);
                const original = copyAddressBtn.innerHTML;
                copyAddressBtn.innerHTML = '<i class="fa-solid fa-check"></i> Address Copied!';
                trackEvent('copy_address', { location: 'location_card' });
                setTimeout(() => { copyAddressBtn.innerHTML = original; }, 2200);
            } catch {
                window.prompt('Copy office address:', addressText);
            }
        });
    }

    /* ===== INTERACTIVE FIRST 30 DAYS ROADMAP ===== */
    (function initRoadmap() {
        const weeks = {
            1: {
                title: 'Onboarding, Research & Positioning',
                desc: 'We meet with you, study local competitors, fix profile bottlenecks, and lock your visual & messaging angle.',
                owner: 'Led by Founder + Manager',
                items: [
                    'Discovery call & brand positioning alignment',
                    'Full Instagram bio, highlights & visual tune-up',
                    'Competitor gap & audience hook research',
                    'Shoot schedule & monthly calendar kickoff'
                ]
            },
            2: {
                title: 'Scripting, Hooks & Production Shoot',
                desc: 'Your content planner finalizes viral-ready concepts while our videographers shoot crisp visuals with on-set coaching.',
                owner: 'Led by Content Planner + Videographers',
                items: [
                    'Custom scripts & scroll-stopping reel hooks',
                    'iPhone or camera shoot direction (if included)',
                    'On-set framing, lighting & confidence coaching',
                    'Raw footage organized & handed to editors'
                ]
            },
            3: {
                title: 'Editing, Design & First Wave Live',
                desc: 'Our 2 specialized editors and graphic designer finish high-retention reels and carousels — checked by our manager before posting.',
                owner: 'Led by 2 Editors + Graphic Designer',
                items: [
                    'Cinematic / storytelling & talking-head edits',
                    'Branded posters, carousels & SEO captions',
                    'Manager quality check & approval flow',
                    'Scheduled timely publishing across platforms'
                ]
            },
            4: {
                title: 'Performance Review & Next-Month Scale',
                desc: 'We read real engagement and inquiry signals, double down on what worked, and plan an even sharper month two.',
                owner: 'Led by Founder + Content Planner',
                items: [
                    'Honest month-1 report (no vanity fluff)',
                    'Top-performing hook & format breakdown',
                    'Meta ad refinement (for Dominator plans)',
                    'Updated strategy for month 2 momentum'
                ]
            }
        };

        const body = document.getElementById('roadmapBody');
        const fill = document.getElementById('roadmapBarFill');
        const tabs = document.querySelectorAll('.rm-tab[data-week]');
        if (!body || !tabs.length) return;

        function renderWeek(w) {
            const d = weeks[w];
            if (!d) return;
            body.innerHTML = `
                <div class="rm-summary">
                    <h4>Week ${w}: ${d.title}</h4>
                    <p>${d.desc}</p>
                    <span class="rm-owner"><i class="fa-solid fa-user-check"></i> ${d.owner}</span>
                </div>
                <ul class="rm-deliverables">
                    ${d.items.map(i => `<li><i class="fa-solid fa-circle-check"></i> <span>${i}</span></li>`).join('')}
                </ul>
            `;
            // Retrigger fade animation
            body.style.animation = 'none';
            void body.offsetWidth;
            body.style.animation = '';
            if (fill) fill.style.width = `${(Number(w) / 4) * 100}%`;
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => {
                    t.classList.toggle('active', t === tab);
                    t.setAttribute('aria-selected', String(t === tab));
                });
                renderWeek(tab.dataset.week);
                trackEvent('roadmap_week_click', { week: Number(tab.dataset.week) });
            });
        });

        renderWeek(1);
    })();

    /* ===== TOP READING PROGRESS BAR & FLOATING / STICKY CTAs ===== */
    const scrollProgress = document.getElementById('scrollProgress');
    const waFloatPill = document.getElementById('waFloatPill');
    const mobileStickyBar = document.getElementById('mobileStickyBar');
    const heroSectionEl = document.getElementById('hero');
    const parallaxOrbs = Array.from(document.querySelectorAll('.parallax-orb[data-parallax]'));

    const onScrollExtras = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
            scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
        }

        const pastHero = heroSectionEl ? scrollTop > heroSectionEl.offsetHeight * 0.65 : scrollTop > 420;
        if (waFloatPill) waFloatPill.classList.toggle('visible', pastHero);
        if (mobileStickyBar) mobileStickyBar.classList.toggle('visible', pastHero);

        if (!prefersReducedMotion && parallaxOrbs.length) {
            const vh = window.innerHeight;
            parallaxOrbs.forEach(orb => {
                const parent = orb.parentElement;
                if (!parent) return;
                const r = parent.getBoundingClientRect();
                if (r.bottom < -120 || r.top > vh + 120) return;
                const speed = parseFloat(orb.dataset.parallax) || 0.1;
                const offset = (r.top - vh * 0.5) * speed;
                orb.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
            });
        }
    };
    window.addEventListener('scroll', onScrollExtras, { passive: true });
    onScrollExtras();

    /* ===== MOUSE SPOTLIGHT GLOW ON DARK CARDS ===== */
    if (!prefersReducedMotion && window.innerWidth > 960) {
        document.querySelectorAll('.spotlight-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        });

        /* ===== 3D TILT + SPECULAR SHEEN ON FOUNDER, TEAM & POPULAR PRICING ===== */
        const tiltTargets = document.querySelectorAll('.founder-spotlight, .team-card, #planBuilder');
        tiltTargets.forEach(el => {
            el.classList.add('tilt-sheen');
            const maxDeg = el.classList.contains('founder-spotlight') ? 3.5 : 5;
            el.addEventListener('mousemove', (e) => {
                const r = el.getBoundingClientRect();
                const x = e.clientX - r.left;
                const y = e.clientY - r.top;
                const nx = x / r.width - 0.5;
                const ny = y / r.height - 0.5;
                el.style.setProperty('--sx', `${x}px`);
                el.style.setProperty('--sy', `${y}px`);
                el.style.transform = `perspective(1200px) rotateY(${(nx * maxDeg * 2).toFixed(2)}deg) rotateX(${(ny * -maxDeg * 1.6).toFixed(2)}deg) translateY(-6px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    /* ===== COMPACT INQUIRY BUILDER (Pre-filled WhatsApp + Email Fallback) ===== */
    const inquiryForm = document.getElementById('inquiryForm');
    const inqEmailBtn = document.getElementById('inqEmailBtn');
    const inqError = document.getElementById('inqError');

    function getInquiryPayload() {
        const name = (document.getElementById('inqName')?.value || '').trim();
        const city = (document.getElementById('inqCity')?.value || '').trim();
        const handle = (document.getElementById('inqHandle')?.value || '').trim();
        const goal = (document.getElementById('inqGoal')?.value || '').trim();

        if (!name || !handle) {
            if (inqError) inqError.textContent = 'Please enter your name and business / Instagram handle.';
            return null;
        }
        if (inqError) inqError.textContent = '';

        const lines = [
            'Hi Postify Marketing,',
            `Name: ${name}`,
            `Business / IG: ${handle}`,
            city ? `City: ${city}` : null,
            `Goal / Plan: ${goal}`
        ].filter(Boolean);

        return { name, city, handle, goal, message: lines.join('\n') };
    }

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const payload = getInquiryPayload();
            if (!payload) return;
            trackEvent('inquiry_builder_submit', {
                channel: 'whatsapp',
                goal: payload.goal,
                city: payload.city || 'unspecified'
            });
            const url = `https://wa.me/919724970993?text=${encodeURIComponent(payload.message)}`;
            window.open(url, '_blank', 'noopener');
        });
    }

    if (inqEmailBtn) {
        inqEmailBtn.addEventListener('click', () => {
            const payload = getInquiryPayload();
            if (!payload) return;
            trackEvent('inquiry_builder_submit', {
                channel: 'email',
                goal: payload.goal,
                city: payload.city || 'unspecified'
            });
            const subject = `New Inquiry — ${payload.handle} (${payload.name})`;
            window.location.href = `mailto:info@postifymarketing.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(payload.message)}`;
        });
    }

    /* ===== INTERACTIVE CLIENT WALL (41+ Brands, 3 Ribbons + Filterable Grid) ===== */
    (function initClientWall() {
        const source = document.getElementById('clientsSource');
        const canvas = document.getElementById('clientsCanvas');
        const ribbonsEl = document.getElementById('clientsRibbons');
        const gridEl = document.getElementById('clientsGrid');
        const filtersEl = document.getElementById('clientsFilters');
        const totalEl = document.getElementById('clientsTotalCount');
        const viewBtns = document.querySelectorAll('.cv-btn[data-client-view]');
        if (!source || !canvas || !ribbonsEl || !gridEl) return;

        const CAT_META = {
            all:      { label: 'All Brands', color: '#111318' },
            food:     { label: 'Food & Dining', color: '#EA580C' },
            fashion:  { label: 'Fashion & Retail', color: '#DB2777' },
            beauty:   { label: 'Beauty & Salon', color: '#7C3AED' },
            travel:   { label: 'Travel & Events', color: '#0284C7' },
            realty:   { label: 'Interiors & Realty', color: '#059669' },
            services: { label: 'Tech & Services', color: '#2563EB' }
        };

        function getInitials(name) {
            const skip = new Set(['the', 'by', 'of', 'and', '&']);
            const words = name.replace(/['’]/g, '').split(/\s+/).filter(w => w && !skip.has(w.toLowerCase()));
            if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
            return (words[0] || name).slice(0, 2).toUpperCase();
        }

        const clients = Array.from(source.querySelectorAll('span')).map(span => {
            const name = span.textContent.trim();
            return {
                name,
                cat: span.dataset.cat || 'services',
                sub: span.dataset.sub || 'Brand',
                mono: getInitials(name)
            };
        });

        if (totalEl) totalEl.textContent = String(clients.length);

        const esc = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

        function buildChip(c, delayIdx = null) {
            const style = delayIdx !== null ? ` style="animation-delay:${Math.min(delayIdx * 22, 420)}ms"` : '';
            return `
                <div class="client-chip" data-cat="${c.cat}"${style}>
                    <span class="cc-mono" aria-hidden="true">${esc(c.mono)}</span>
                    <span class="cc-info">
                        <span class="cc-name">${esc(c.name)}</span>
                        <span class="cc-sub">${esc(c.sub)}</span>
                    </span>
                </div>
            `;
        }

        // Build 3 balanced counter-scrolling ribbons so every single client is showcased evenly
        const rows = [[], [], []];
        clients.forEach((c, i) => rows[i % 3].push(c));
        const rowConfigs = [
            { dir: 'dir-left', dur: '46s' },
            { dir: 'dir-right', dur: '54s' },
            { dir: 'dir-left', dur: '50s' }
        ];
        ribbonsEl.innerHTML = rows.map((row, idx) => {
            const chips = row.map(c => buildChip(c)).join('');
            const cfg = rowConfigs[idx];
            // Duplicate sequence once for seamless infinite loop
            return `
                <div class="client-ribbon">
                    <div class="client-ribbon-track ${cfg.dir}" style="--dur:${cfg.dur}">
                        ${chips}${chips}
                    </div>
                </div>
            `;
        }).join('');

        // Count clients per category for filter pills
        const counts = { all: clients.length };
        clients.forEach(c => { counts[c.cat] = (counts[c.cat] || 0) + 1; });

        if (filtersEl) {
            filtersEl.innerHTML = Object.keys(CAT_META)
                .filter(k => counts[k])
                .map(k => {
                    const m = CAT_META[k];
                    const dot = k === 'all' ? '' : `<span class="cf-dot" style="background:${m.color}"></span>`;
                    return `
                        <button type="button" class="cf-pill${k === 'all' ? ' active' : ''}" data-client-filter="${k}" role="tab" aria-selected="${k === 'all'}">
                            ${dot}<span>${m.label}</span><span class="cf-count">${counts[k]}</span>
                        </button>
                    `;
                }).join('');
        }

        let activeCat = 'all';
        let activeMode = 'ribbon';

        function renderGrid(cat) {
            const filtered = cat === 'all' ? clients : clients.filter(c => c.cat === cat);
            gridEl.innerHTML = filtered.map((c, i) => buildChip(c, i)).join('');
        }

        function setMode(mode) {
            activeMode = mode;
            canvas.dataset.mode = mode;
            viewBtns.forEach(b => {
                const isActive = b.dataset.clientView === mode;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-pressed', String(isActive));
            });
            if (mode === 'grid') renderGrid(activeCat);
        }

        viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                setMode(btn.dataset.clientView);
                trackEvent('client_wall_view', { mode: btn.dataset.clientView, category: activeCat });
            });
        });

        if (filtersEl) {
            filtersEl.addEventListener('click', (e) => {
                const pill = e.target.closest('[data-client-filter]');
                if (!pill) return;
                activeCat = pill.dataset.clientFilter;
                filtersEl.querySelectorAll('.cf-pill').forEach(p => {
                    const isActive = p === pill;
                    p.classList.toggle('active', isActive);
                    p.setAttribute('aria-selected', String(isActive));
                });
                // Picking a specific category auto-switches to crisp grid view so user sees every matching client
                if (activeCat !== 'all') {
                    setMode('grid');
                } else {
                    renderGrid('all');
                }
                trackEvent('client_wall_filter', { category: activeCat });
            });
        }

        renderGrid('all');
        canvas.classList.add('js-ready');
    })();

    /* ===== SMOOTH ANCHOR SCROLL ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
