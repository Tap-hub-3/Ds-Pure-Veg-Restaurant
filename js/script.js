/* =========================================================
   D.S Pure Veg Family Restaurant – main script
   Depends on js/menuData.js (menuItems, menuCategories,
   specialities, restaurantInfo). No backend needed.
   ========================================================= */
(function () {
    'use strict';

    /* ---------- Helpers ---------- */
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const TYPE_LABEL = { veg: 'Veg' };

    /** Builds an image box; shows a styled placeholder if the PNG is missing. */
    function imgBox(src, alt, name, lazy) {
        return `<div class="img-box" data-name="${esc(name)}">
            <img src="${esc(src)}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async">
        </div>`;
    }

    /** Attach load / error handling to images inside a container. */
    function wireImages(root) {
        $$('.img-box img', root).forEach((img) => {
            const box = img.parentElement;
            const done = () => img.classList.add('loaded');
            const fail = () => box.classList.add('missing');
            if (img.complete) { img.naturalWidth ? done() : fail(); }
            else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', fail, { once: true }); }
        });
    }

    /* ---------- Header / mobile nav ---------- */
    const header = $('#siteHeader');
    const nav = $('#mainNav');
    const toggle = $('#navToggle');

    function setNav(open) {
        nav.classList.toggle('open', open);
        toggle.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('click', (e) => { if (!header.contains(e.target)) setNav(false); });

    // Active nav link while scrolling
    const sections = ['home', 'menu', 'about', 'gallery', 'contact'].map((id) => document.getElementById(id));
    const navLinks = $$('.nav-link');
    function updateActive() {
        const y = window.scrollY + header.offsetHeight + 80;
        let current = 'home';
        sections.forEach((s) => { if (s && s.offsetTop <= y) current = s.id; });
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
    }
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();

    /* ---------- Fade-in on scroll ---------- */
    function initFade() {
        const els = $$('.fade-in');
        if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('visible')); return; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
        }, { threshold: 0.12 });
        els.forEach((e) => io.observe(e));
    }

    /* ---------- Price formatting ---------- */
    function priceHTML(p) {
        return (typeof p === 'number' && isFinite(p))
            ? `<span class="price">₹${p}</span>`
            : `<span class="price-soon">Price coming soon</span>`;
    }

    /* ---------- Static images with fallback (hero, about, etc.) ---------- */
    function initStaticImages() {
        $$('img[data-fallback]').forEach((img) => {
            img.addEventListener('error', () => { img.style.visibility = 'hidden'; img.parentElement.style.background = 'var(--bg-2)'; }, { once: true });
        });
    }

    /* ---------- Specialities ---------- */
    function renderSpecialities() {
        const grid = $('#specialGrid');
        grid.innerHTML = specialities.map((s) => `
            <button type="button" class="special-card fade-in" data-cat="${esc(s.category)}" aria-label="View ${esc(s.title)} in menu">
                ${imgBox(s.image, s.title, s.title, true)}
                <div class="special-body">
                    <span class="tag">${esc(s.label)}</span>
                    <h3>${esc(s.title)}</h3>
                    ${s.price != null ? priceHTML(s.price) : ''}
                </div>
            </button>`).join('');
        wireImages(grid);
        $$('.special-card', grid).forEach((card) => card.addEventListener('click', () => {
            state.category = card.dataset.cat; state.type = 'all'; state.popular = false; state.query = '';
            $('#searchInput').value = '';
            applyFilters();
            document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        }));
    }

    /* ---------- Menu: state + rendering ---------- */
    const state = { category: 'All Items', type: 'all', popular: false, query: '' };
    const grid = $('#menuGrid');

    function renderCategories() {
        const bar = $('#categoryBar');
        bar.innerHTML = menuCategories.map((c) =>
            `<button type="button" class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
        bar.addEventListener('click', (e) => {
            const b = e.target.closest('.chip');
            if (!b) return;
            state.category = b.dataset.cat;
            applyFilters();
        });
    }

    function cardHTML(item, idx) {
        const delay = Math.min(idx, 12) * 25;
        return `
        <article class="menu-card" style="animation-delay:${delay}ms">
            ${imgBox(item.image, item.name + ' – ' + item.category, item.name, idx > 7)}
            ${item.popular ? '<span class="badge">★ Popular</span>' : ''}
            ${item.chefSpecial ? '<span class="badge">Chef\'s Special</span>' : ''}
            <span class="type-mark" title="Pure Veg"><span class="dot dot-veg"></span></span>
            <div class="menu-body">
                <h3>${esc(item.name)}</h3>
                <div class="menu-meta">
                    <span class="menu-cat">${esc(item.category)}</span>
                </div>
                <div>${priceHTML(item.price)}</div>
            </div>
        </article>`;
    }

    function matches(item) {
        if (state.category !== 'All Items' && item.category !== state.category) return false;
        if (state.type !== 'all' && item.type !== state.type) return false;
        if (state.popular && !item.popular && !item.chefSpecial) return false;
        if (state.query && !item.name.toLowerCase().includes(state.query)) return false;
        return true;
    }

    function applyFilters() {
        const list = menuItems.filter(matches);
        grid.innerHTML = list.map(cardHTML).join('');
        wireImages(grid);

        // Sync UI state
        $$('#categoryBar .chip').forEach((c) => c.classList.toggle('active', c.dataset.cat === state.category));
        $$('#typeFilters [data-type]').forEach((c) => c.classList.toggle('active', c.dataset.type === state.type));
        $('#popularBtn').setAttribute('aria-pressed', String(state.popular));

        const n = list.length;
        $('#resultCount').innerHTML = `Showing <strong>${n}</strong> of ${menuItems.length} dishes`;
        $('#noResults').hidden = n !== 0;
        grid.hidden = n === 0;

        // Keep active category visible in the scroll bar
        const active = $('#categoryBar .chip.active');
        if (active && active.scrollIntoView) {
            const bar = $('#categoryBar');
            bar.scrollTo({ left: active.offsetLeft - 20, behavior: 'smooth' });
        }
    }

    function clearFilters() {
        state.category = 'All Items'; state.type = 'all'; state.popular = false; state.query = '';
        $('#searchInput').value = '';
        applyFilters();
    }

    function initMenu() {
        renderCategories();
        $('#searchInput').addEventListener('input', (e) => { state.query = e.target.value.trim().toLowerCase(); applyFilters(); });
        $('#typeFilters').addEventListener('click', (e) => {
            const b = e.target.closest('[data-type]');
            if (!b) return;
            state.type = (state.type === b.dataset.type && b.dataset.type !== 'all') ? 'all' : b.dataset.type;
            applyFilters();
        });
        $('#popularBtn').addEventListener('click', () => { state.popular = !state.popular; applyFilters(); });
        $('#clearBtn').addEventListener('click', clearFilters);
        $('#noResultsClear').addEventListener('click', clearFilters);
        applyFilters();
    }

    /* ---------- Gallery + lightbox ---------- */
    const galleryImages = [1, 2, 3, 4, 5, 6].map((n) => ({
        src: `assets/images/gallery-${n}.png`,
        alt: `D.S Pure Veg gallery photo ${n}`
    }));
    let lbIndex = 0;
    const lb = $('#lightbox'), lbImg = $('#lbImg');

    function renderGallery() {
        const g = $('#galleryGrid');
        g.innerHTML = galleryImages.map((im, i) => `
            <button type="button" class="gallery-item fade-in" data-i="${i}" aria-label="Open photo ${i + 1}">
                ${imgBox(im.src, im.alt, 'Photo ' + (i + 1), true)}
            </button>`).join('');
        wireImages(g);
        g.addEventListener('click', (e) => {
            const b = e.target.closest('.gallery-item');
            if (b) openLightbox(Number(b.dataset.i));
        });
    }
    function showLightbox() { lbImg.src = galleryImages[lbIndex].src; lbImg.alt = galleryImages[lbIndex].alt; }
    function openLightbox(i) { lbIndex = i; showLightbox(); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
    function closeLightbox() { lb.hidden = true; document.body.style.overflow = ''; }
    function step(d) { lbIndex = (lbIndex + d + galleryImages.length) % galleryImages.length; showLightbox(); }

    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', () => step(-1));
    $('#lbNext').addEventListener('click', () => step(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (lb.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') step(-1);
        else if (e.key === 'ArrowRight') step(1);
    });

    /* ---------- Contact + footer info (from restaurantInfo) ---------- */
    function renderContact() {
        const info = restaurantInfo;
        const soon = '<span class="soon">Coming soon</span>';
        const digits = (s) => String(s || '').replace(/\D/g, '');

        const set = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val ? esc(val) : soon; };
        set('contactAddress', info.address);
        set('contactHours', info.openingHours);
        set('footerAddress', info.address);
        set('footerHours', info.openingHours);

        const phoneHTML = info.phone ? `<a href="tel:+${digits(info.phone)}">${esc(info.phone)}</a>` : soon;
        $('#contactPhone').innerHTML = phoneHTML;
        $('#footerPhone').innerHTML = phoneHTML;

        const maps = $('#mapsBtn');
        if (info.mapsLink) maps.href = info.mapsLink; else disable(maps);

        const wa = $('#whatsappBtn');
        const waNum = digits(info.whatsapp || info.phone);
        if (waNum) wa.href = `https://wa.me/${waNum}?text=${encodeURIComponent('Hello D.S Pure Veg!')}`; else disable(wa);

        $$('#socialIcons a').forEach((a) => {
            const url = info.social && info.social[a.dataset.social];
            if (url) a.href = url; else a.style.display = 'none';
        });
        if ($$('#socialIcons a').every((a) => a.style.display === 'none')) {
            $('#socialIcons').innerHTML = '<span class="soon">Coming soon</span>';
        }
    }
    function disable(a) {
        a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true');
        a.style.opacity = '.5'; a.style.pointerEvents = 'none';
        a.title = 'Details coming soon';
    }

    /* ---------- Init ---------- */
    $('#year').textContent = new Date().getFullYear();
    initStaticImages();
    renderSpecialities();
    initMenu();
    renderGallery();
    renderContact();
    initFade();
})();