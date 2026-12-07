// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateCursor() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, input[type="checkbox"], label, .project-card, .nav-menu-btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorFollower.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorFollower.classList.remove('cursor-hover');
        });
    });
}

// ===== PRELOADER =====
const preloader = document.getElementById('preloader');
const preloaderProgress = document.getElementById('preloader-progress');
const preloaderPercent = document.getElementById('preloader-percent');
let loadProgress = 0;

function animatePreloader() {
    if (!preloader || !preloaderProgress || !preloaderPercent) return;

    if (loadProgress < 100) {
        loadProgress += Math.random() * 15 + 5;
        if (loadProgress > 100) loadProgress = 100;
        preloaderProgress.style.width = loadProgress + '%';
        preloaderPercent.textContent = Math.round(loadProgress) + '%';
        setTimeout(animatePreloader, 100 + Math.random() * 200);
    } else {
        setTimeout(() => {
            preloader.classList.add('preloader-done');
            document.body.classList.add('loaded');
            triggerHeroAnimations();
        }, 400);
    }
}

if (preloader) {
    window.addEventListener('load', () => {
        setTimeout(animatePreloader, 300);
    });
}

// ===== HERO ANIMATIONS =====
function triggerHeroAnimations() {
    const heroElements = document.querySelectorAll('.hero .reveal-up');
    heroElements.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('revealed');
        }, i * 150);
    });
}

// ===== MENU =====
const menuBtn = document.getElementById('menu-btn');
const menuOverlay = document.getElementById('menu-overlay');
let menuOpen = false;

if (menuBtn && menuOverlay) {
    menuBtn.addEventListener('click', () => {
        menuOpen = !menuOpen;
        menuBtn.classList.toggle('menu-open', menuOpen);
        menuOverlay.classList.toggle('active', menuOpen);
        document.body.classList.toggle('no-scroll', menuOpen);
    });

    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', () => {
            menuOpen = false;
            menuBtn.classList.remove('menu-open');
            menuOverlay.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-up').forEach(el => {
    if (!el.closest('.hero')) {
        observer.observe(el);
    }
});

// ===== SKILL BAR ANIMATION =====
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('skill-animated');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bar').forEach(bar => {
    skillObserver.observe(bar);
});

// ===== SKILLS CATEGORY FILTER =====
const filterButtons = document.querySelectorAll('.skill-filter-btn');
const skillCards = document.querySelectorAll('.skill-item[data-category]');

if (filterButtons.length && skillCards.length) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-filter');
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            skillCards.forEach(card => {
                const matches = category === 'all' || card.getAttribute('data-category') === category;
                card.classList.toggle('is-hidden', !matches);
                if (matches) {
                    card.classList.add('revealed');
                    const bar = card.querySelector('.skill-bar');
                    if (bar) bar.classList.add('skill-animated');
                }
            });
        });
    });
}

// ===== NAV SCROLL EFFECT =====
let lastScroll = 0;
const nav = document.getElementById('nav');

if (nav) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 100) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }
        if (currentScroll > lastScroll && currentScroll > 400) {
            nav.classList.add('nav-hidden');
        } else {
            nav.classList.remove('nav-hidden');
        }
        lastScroll = currentScroll;
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.btn-submit');
        if (!btn) return;
        btn.innerHTML = '<span class="btn-text">Gesendet ✓</span>';
        btn.classList.add('btn-success');
        setTimeout(() => {
            btn.innerHTML = '<span class="btn-text">Nachricht senden</span><span class="btn-arrow">→</span>';
            btn.classList.remove('btn-success');
            this.reset();
        }, 3000);
    });
}

// ===== PARALLAX ON ABOUT IMAGE =====
const aboutImg = document.querySelector('.about-teaser-img .img-wrapper');
if (aboutImg) {
    window.addEventListener('scroll', () => {
        const rect = aboutImg.getBoundingClientRect();
        const scrollPercent = rect.top / window.innerHeight;
        if (scrollPercent < 1 && scrollPercent > -1) {
            aboutImg.style.transform = `translateY(${scrollPercent * 30}px)`;
        }
    });
}

// ===== MODALS (PDF VIEWER & TRIGONOMETRIC HEIGHT CALCULATOR) =====
const pdfModal = document.getElementById('pdf-modal');
const pdfFrame = document.getElementById('pdf-frame');
const pdfTitle = document.getElementById('pdf-modal-title');
const pdfNewTab = document.getElementById('pdf-new-tab');
const pdfDownload = document.getElementById('pdf-download');

const calcModal = document.getElementById('calc-modal');
const calcTabButtons = document.querySelectorAll('[data-calc-tab-btn]');
const panelCalculator = document.getElementById('panel-calculator');
const panelCode = document.getElementById('panel-code');

function closeAllModals() {
    if (pdfModal && pdfModal.classList.contains('active')) {
        pdfModal.classList.remove('active');
        pdfModal.setAttribute('aria-hidden', 'true');
        if (pdfFrame) pdfFrame.src = 'about:blank';
    }
    if (calcModal && calcModal.classList.contains('active')) {
        calcModal.classList.remove('active');
        calcModal.setAttribute('aria-hidden', 'true');
    }
    if (!menuOpen) {
        document.body.classList.remove('no-scroll');
    }
}

function openPdfModal(url, title) {
    if (!pdfModal || !pdfFrame) return;
    const encodedUrl = encodeURI(url);
    if (pdfTitle) pdfTitle.textContent = title || 'PDF-Ansicht';
    pdfFrame.src = encodedUrl;
    if (pdfNewTab) pdfNewTab.href = encodedUrl;
    if (pdfDownload) pdfDownload.href = encodedUrl;
    pdfModal.classList.add('active');
    pdfModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
}

function switchCalcTab(tabName) {
    calcTabButtons.forEach(btn => {
        const isActive = btn.getAttribute('data-calc-tab-btn') === tabName;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    if (panelCalculator) panelCalculator.classList.toggle('active', tabName === 'calculator');
    if (panelCode) panelCode.classList.toggle('active', tabName === 'code');
}

function openCalcModal(defaultTab = 'calculator') {
    if (!calcModal) return;
    switchCalcTab(defaultTab);
    calcModal.classList.add('active');
    calcModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    ensurePythonCodeLoaded();
}

// Click handlers for project cards & action buttons
document.querySelectorAll('[data-stop-card]').forEach(el => {
    el.addEventListener('click', (e) => e.stopPropagation());
});

document.querySelectorAll('[data-open-pdf]').forEach(el => {
    el.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-card]')) return;
        e.stopPropagation();
        const url = el.getAttribute('data-open-pdf');
        const title = el.getAttribute('data-pdf-title');
        if (url) openPdfModal(url, title);
    });
});

document.querySelectorAll('[data-open-calc]').forEach(el => {
    el.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-card]')) return;
        e.stopPropagation();
        const tab = el.getAttribute('data-open-calc') || 'calculator';
        openCalcModal(tab);
    });
});

calcTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        switchCalcTab(btn.getAttribute('data-calc-tab-btn'));
    });
});

document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
});

[pdfModal, calcModal].forEach(overlay => {
    if (!overlay) return;
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAllModals();
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
});

// ===== TRIGONOMETRIC HEIGHT CALCULATOR =====
const R_EARTH = 6371000.0;
const GON_TO_RAD = Math.PI / 200.0;

function parseLocaleNumber(value) {
    if (typeof value !== 'string') return NaN;
    const normalized = value.trim().replace(/\s+/g, '').replace(',', '.');
    if (!normalized) return NaN;
    return Number(normalized);
}

function fmtDe(num, decimals = 4) {
    return num.toFixed(decimals).replace('.', ',');
}

const trigCalcForm = document.getElementById('trig-calc-form');
const calcS = document.getElementById('calc-s');
const calcZ = document.getElementById('calc-z');
const calcI = document.getElementById('calc-i');
const calcT = document.getElementById('calc-t');
const calcHA = document.getElementById('calc-ha');
const calcK = document.getElementById('calc-k');
const calcCurvature = document.getElementById('calc-curvature');
const calcResetBtn = document.getElementById('calc-reset-btn');

const resDh = document.getElementById('res-dh');
const resHb = document.getElementById('res-hb');
const resDhor = document.getElementById('res-dhor');
const resScos = document.getElementById('res-scos');
const resIt = document.getElementById('res-it');
const resKr = document.getElementById('res-kr');
const resHint = document.getElementById('res-hint');

function calculateTrigHeight() {
    if (!calcS || !calcZ || !calcI || !calcT || !resDh) return;

    const S = parseLocaleNumber(calcS.value);
    const z = parseLocaleNumber(calcZ.value);
    const i = parseLocaleNumber(calcI.value);
    const t = parseLocaleNumber(calcT.value);
    const k = calcK ? parseLocaleNumber(calcK.value) : 0.13;
    const haRaw = calcHA ? calcHA.value.trim() : '';
    const HA = haRaw ? parseLocaleNumber(haRaw) : NaN;
    const useCurv = calcCurvature ? calcCurvature.checked : true;

    if (!Number.isFinite(S) || !Number.isFinite(z) || !Number.isFinite(i) || !Number.isFinite(t) || S <= 0) {
        resDh.textContent = 'Ungültige Eingabe';
        if (resHb) resHb.textContent = '—';
        if (resDhor) resDhor.textContent = '—';
        if (resScos) resScos.textContent = '—';
        if (resIt) resIt.textContent = '—';
        if (resKr) resKr.textContent = '—';
        if (resHint) resHint.textContent = 'Bitte gültige Zahlen (Schrägstrecke S > 0, z in gon, i und t in m) eingeben.';
        return;
    }

    const kappa = Number.isFinite(k) ? k : 0.13;
    const zRad = z * GON_TO_RAD;
    const dHor = S * Math.sin(zRad);
    const sCos = S * Math.cos(zRad);
    const itDiff = i - t;
    const kE = (dHor * dHor) / (2.0 * R_EARTH);
    const kR = kappa * kE;
    const curvCorr = useCurv ? (kE - kR) : 0.0;
    const dH = sCos + itDiff + curvCorr;

    resDh.textContent = `${fmtDe(dH, 4)} m`;
    if (resHb) resHb.textContent = Number.isFinite(HA) ? `${fmtDe(HA + dH, 4)} m` : '—';
    if (resDhor) resDhor.textContent = `${fmtDe(dHor, 4)} m`;
    if (resScos) resScos.textContent = `${fmtDe(sCos, 4)} m`;
    if (resIt) resIt.textContent = `${fmtDe(itDiff, 4)} m`;
    if (resKr) resKr.textContent = useCurv ? `${fmtDe(curvCorr * 1000, 2)} mm (${fmtDe(curvCorr, 4)} m)` : '0,00 mm (deaktiviert)';

    if (resHint) {
        if (!useCurv) {
            resHint.textContent = 'Erdkrümmung und Refraktion sind deaktiviert (näherungsweise Rechnung für kurze Zielweiten).';
        } else if (dHor <= 150) {
            resHint.textContent = `Bei d_hor ≤ 150 m beträgt der Einfluss aus Erdkrümmung & Refraktion nur ${fmtDe(curvCorr * 1000, 2)} mm.`;
        } else {
            resHint.textContent = `Über d_hor = ${fmtDe(dHor, 2)} m beträgt der kombinierte Einfluss aus Erdkrümmung und Refraktion (κ = ${fmtDe(kappa, 2)}) ${fmtDe(curvCorr * 1000, 2)} mm.`;
        }
    }
}

if (trigCalcForm) {
    trigCalcForm.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateTrigHeight();
    });
    [calcS, calcZ, calcI, calcT, calcHA, calcK].forEach(input => {
        if (input) input.addEventListener('input', calculateTrigHeight);
    });
    if (calcCurvature) {
        calcCurvature.addEventListener('change', calculateTrigHeight);
    }
    if (calcResetBtn) {
        calcResetBtn.addEventListener('click', () => {
            calcS.value = '290.916';
            calcZ.value = '79.53848';
            calcI.value = '1.520';
            calcT.value = '1.520';
            if (calcHA) calcHA.value = '200.000';
            if (calcK) calcK.value = '0.13';
            if (calcCurvature) calcCurvature.checked = true;
            calculateTrigHeight();
        });
    }
    calculateTrigHeight();
}

// ===== PYTHON SOURCE CODE VIEWER =====
const PYTHON_SOURCE_FALLBACK = "#!/usr/bin/env python3\n# -*- coding: utf-8 -*-\n\"\"\"\nTrigonometrische Höhenbestimmung  –  nach Skript \"Angewandte Vermessung\" (Prof. Dr. Knoblach), Kapitel 2\n\nTabs:\n  1. Höhenanschluss      Gl. 2.36 / 2.37   (Nivellierlatte auf Höhenfestpunkt)\n  2. Einseitig           Gl. 2.3 - 2.6, 2.11, 2.12\n  3. Gegenseitig         Gl. 2.14 - 2.17   (Zenitwinkel zum Objektivmittelpunkt)\n  4. Gegenseitig streng  Gl. 2.25, 2.31    (gemeinsame Basis / aufgesetzter Reflektor)\n\nEingaben:\n  * Winkel in gon, Dezimalkomma oder Dezimalpunkt, Leerzeichen als Gruppierung erlaubt (79,538 18)\n  * Mehrere Werte (z. B. mehrere Sätze) mit Semikolon trennen:  79,53818; 79,53879\n  * Zenitwinkel: 1. Lage und 2. Lage eintragen -\u003e Reduktion z = (zI - zII + 400)/2\n    (nur 1. Lage eintragen = keine Reduktion)\n\nStart:  python trig_hoehenbestimmung.py      (benötigt nur Python 3 mit tkinter)\n\"\"\"\n\nimport math\nimport tkinter as tk\nfrom tkinter import ttk, messagebox\n\nR_ERDE = 6371000.0           # m, Erdradius laut Skript\nGON = math.pi / 200.0        # gon -\u003e rad\n\n\n# ----------------------------------------------------------------------------\n#  Hilfsfunktionen\n# ----------------------------------------------------------------------------\ndef fmt(x, n=4):\n    \"\"\"Zahl mit Dezimalkomma formatieren.\"\"\"\n    return f\"{x:.{n}f}\".replace(\".\", \",\")\n\n\ndef cot(g):\n    return 1.0 / math.tan(g * GON)\n\n\ndef sin_g(g):\n    return math.sin(g * GON)\n\n\ndef cos_g(g):\n    return math.cos(g * GON)\n\n\ndef parse_list(text):\n    \"\"\"\u002779,538 18; 79,538 79\u0027 -\u003e [79.53818, 79.53879]\"\"\"\n    out = []\n    for part in text.split(\";\"):\n        part = part.strip().replace(\" \", \"\").replace(\",\", \".\")\n        if part:\n            out.append(float(part))\n    return out\n\n\ndef get_num(text, name, default=None):\n    vals = parse_list(text)\n    if not vals:\n        if default is not None:\n            return default\n        raise ValueError(f\"Bitte \u0027{name}\u0027 eingeben.\")\n    return sum(vals) / len(vals)\n\n\ndef get_zenit(t1, t2, name):\n    \"\"\"Zenitwinkel aus 1. und 2. Lage reduzieren: z = (zI - zII + 400)/2, bei mehreren Sätzen gemittelt.\"\"\"\n    l1, l2 = parse_list(t1), parse_list(t2)\n    if not l1:\n        raise ValueError(f\"Bitte Zenitwinkel \u0027{name}\u0027 (mindestens 1. Lage) eingeben.\")\n    if not l2:\n        return sum(l1) / len(l1)\n    if len(l1) != len(l2):\n        raise ValueError(f\"\u0027{name}\u0027: Anzahl Werte in 1. und 2. Lage muss gleich sein.\")\n    zs = [(a - b + 400.0) / 2.0 for a, b in zip(l1, l2)]\n    return sum(zs) / len(zs)\n\n\n# ----------------------------------------------------------------------------\n#  Rechenkerne (reine Funktionen)\n# ----------------------------------------------------------------------------\ndef calc_hoehenanschluss(rows):\n    \"\"\"rows = [(Ablesung I_i [m], z_i [gon]), ...]  -\u003e  Text, I_A\n    Gl. 2.37: d = (I1 - I4)/(cot z1 - cot z4), Kontrolle (I2 - I3)/(cot z2 - cot z3)\n    Gl. 2.36: I_A = I_i - d * cot z_i\"\"\"\n    n = len(rows)\n    if n \u003c 2:\n        raise ValueError(\"Mindestens 2 Lattenablesungen nötig.\")\n    lines = [\"Reduzierte Zenitwinkel:\"]\n    for i, (Ii, zi) in enumerate(rows, 1):\n        lines.append(f\"  z{i} = {fmt(zi, 5)} gon   (Ablesung {fmt(Ii, 3)} m)\")\n    ds = []\n    lines.append(\"\\nHorizontaldistanz Tachymeter - Latte (Gl. 2.37):\")\n    for i in range(n // 2):\n        a, b = rows[i], rows[n - 1 - i]\n        d = (a[0] - b[0]) / (cot(a[1]) - cot(b[1]))\n        ds.append(d)\n        tag = \"\" if i == 0 else \"  (Kontrolle)\"\n        lines.append(f\"  d = (I{i+1} - I{n-i}) / (cot z{i+1} - cot z{n-i}) = {fmt(d, 3)} m{tag}\")\n    dm = sum(ds) / len(ds)\n    lines.append(f\"  Mittel d = {fmt(dm, 3)} m\")\n    lines.append(\"\\nInstrumentenhöhe I = I_i - d * cot z_i (Gl. 2.36):\")\n    IAs = []\n    for i, (Ii, zi) in enumerate(rows, 1):\n        v = Ii - dm * cot(zi)\n        IAs.append(v)\n        lines.append(f\"  I{i} = {fmt(v, 4)} m\")\n    Im = sum(IAs) / len(IAs)\n    lines.append(f\"\\n\u003e\u003e\u003e Instrumentenhöhe I = {fmt(Im, 4)} m\")\n    return \"\\n\".join(lines), Im\n\n\ndef calc_einseitig(HA, mode, dist, z, I, S, kappa, R):\n    \"\"\"Gl. 2.3 - 2.6, 2.11:  HB = HA + dhor*cot z + kE - kR + I - S\"\"\"\n    if mode == \"ds\":\n        ds = dist\n        d = ds * sin_g(z)\n    else:\n        d = dist\n        ds = d / sin_g(z)\n    dh = d * cot(z)\n    kE = d * d / (2 * R)\n    kR = kappa * kE\n    dH = dh + kE - kR + I - S\n    HB = HA + dH\n    L = []\n    L.append(f\"Zenitwinkel z           = {fmt(z, 5)} gon\")\n    L.append(f\"Schrägdistanz ds        = {fmt(ds, 3)} m\")\n    L.append(f\"Horizontaldistanz dhor  = {fmt(d, 4)} m   (dhor = ds * sin z)\")\n    if d \u003c= 150:\n        L.append(\"  Hinweis: dhor \u003c= 150 m - Erdkrümmung/Refraktion laut Skript meist vernachlässigbar.\")\n    L.append(\"\")\n    L.append(f\"dhor * cot z            = {fmt(dh, 4)} m               (Gl. 2.2)\")\n    L.append(f\"kE = dhor²/(2R)         = {fmt(kE, 4)} m               (Gl. 2.6)\")\n    L.append(f\"kR = κ * dhor²/(2R)     = {fmt(kR, 4)} m   mit κ = {fmt(kappa, 3)} (Gl. 2.11)\")\n    L.append(f\"I - S                   = {fmt(I - S, 4)} m\")\n    L.append(\"\")\n    L.append(f\"\u003e\u003e\u003e Höhenunterschied ΔH = dhor*cot z + kE - kR + I - S = {fmt(dH, 4)} m\")\n    L.append(f\"\u003e\u003e\u003e Höhe HB = HA + ΔH = {fmt(HA, 3)} + {fmt(dH, 4)} = {fmt(HB, 4)} m   (Gl. 2.5)\")\n    L.append(\"\")\n    L.append(\"Achtung: Ohne bekanntes κ sind einseitige Höhenübertragungen über längere Distanzen\")\n    L.append(\"systematisch verfälscht (Skript S. 38).\")\n    return \"\\n\".join(L)\n\n\ndef calc_gegenseitig(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, R, kappa_einseitig=0.13):\n    \"\"\"Gl. 2.12 - 2.17 (Zenitwinkel zum Objektivmittelpunkt der Gegenstation).\"\"\"\n    dA = dsA * sin_g(zA)\n    dB = dsB * sin_g(zB)\n    d = (dA + dB) / 2.0\n    L = []\n    L.append(\"Zenitwinkel (reduziert):\")\n    L.append(f\"  zA = {fmt(zA, 5)} gon     zB = {fmt(zB, 5)} gon\")\n    L.append(\"\\nHorizontaldistanzen dhor = ds * sin z:\")\n    L.append(f\"  dhor,A→B = {fmt(dA, 4)} m\")\n    L.append(f\"  dhor,B→A = {fmt(dB, 4)} m\")\n    L.append(f\"  Mittel   = {fmt(d, 4)} m\")\n\n    # Gl. 2.14 (allgemein mit I und S), bei I=S entspricht das Gl. 2.15\n    dH = 0.5 * (d * (cot(zA) - cot(zB)) + (IA - IB) + (SA - SB))\n    L.append(\"\\nHöhenunterschied A→B (Gl. 2.14 bzw. 2.15):\")\n    L.append(\"  ΔH = ½ * [dhor*(cot zA - cot zB) + (IA - IB) + (SA - SB)]\")\n    L.append(f\"     = {fmt(dH, 4)} m\")\n\n    # Gl. 2.17\n    kappa = 1.0 - (zA + zB - 200.0) * math.pi / 200.0 * R / d\n    L.append(\"\\nRefraktionskoeffizient (Gl. 2.17):\")\n    L.append(\"  κ = 1 - (zA + zB - 200 gon) * π/200 * R/dhor\")\n    L.append(f\"    = {fmt(kappa, 3)}\")\n    if kappa \u003e 1.0 or kappa \u003c -1.0:\n        L.append(\"  Hinweis: |κ| \u003e 1 ist physikalisch unplausibel - bei kurzen/steilen Visuren ist die\")\n        L.append(\"  Näherung (Gl. 2.17) ungenau, ggf. Tab \u0027Gegenseitig streng\u0027 verwenden.\")\n\n    # einseitig mit Standardwert\n    kE = d * d / (2 * R)\n    hin = d * cot(zA) + kE * (1 - kappa_einseitig) + IA - SB\n    rueck = d * cot(zB) + kE * (1 - kappa_einseitig) + IB - SA\n    L.append(f\"\\nZum Vergleich: einseitig von A mit Standard-κ = {fmt(kappa_einseitig, 2)} (Gl. 2.12):\")\n    L.append(f\"  ΔH_hin  = {fmt(hin, 4)} m\")\n    L.append(f\"Einseitig von B (Gl. 2.13), Vorzeichen gedreht (B→A → A→B):\")\n    L.append(f\"  -ΔH_rück = {fmt(-rueck, 4)} m\")\n    L.append(f\"Differenz einseitig (von A) - gegenseitig = {fmt(hin - dH, 4)} m\")\n\n    L.append(\"\")\n    L.append(f\"\u003e\u003e\u003e ΔH_AB (gegenseitig) = {fmt(dH, 4)} m\")\n    L.append(f\"\u003e\u003e\u003e κ                   = {fmt(kappa, 3)}\")\n    if HA is not None:\n        L.append(f\"\u003e\u003e\u003e HB = HA + ΔH_AB = {fmt(HA, 3)} + {fmt(dH, 4)} = {fmt(HA + dH, 4)} m\")\n    return \"\\n\".join(L)\n\n\ndef dH_streng(dsA, dsB, zA, zB, IA, SA, IB, SB, kappa, R):\n    \"\"\"Gl. 2.25\"\"\"\n    dh1 = SA - IA\n    dh2 = SB - IB\n    t1 = 0.5 * (dh1 - dh2 + dsA * cos_g(zA) - dsB * cos_g(zB))\n    t2 = (1 - kappa) / (4 * R) * (dsA ** 2 * sin_g(zA) ** 2 - dsB ** 2 * sin_g(zB) ** 2)\n    return IA - IB + t1 + t2\n\n\ndef kappa_streng(dH, dsA, dsB, zA, zB, IA, SA, IB, SB, R):\n    \"\"\"Gl. 2.31 (arccos jeweils in rad, zA/zB in gon)\"\"\"\n    zAg = math.acos((dH - IA + SB) / dsA)\n    zBg = math.acos((-dH - IB + SA) / dsB)\n    dz = (zA + zB) * GON - (zAg + zBg)          # rad, Gl. 2.28\n    return 1.0 - dz * R / (dsA * sin_g(zA)), zAg / GON, zBg / GON\n\n\ndef calc_streng(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, kappa0, R):\n    \"\"\"Gl. 2.25 + 2.31, inkl. Iteration von κ.\"\"\"\n    L = []\n    L.append(\"Eingangsgrößen:\")\n    L.append(f\"  ds,A = {fmt(dsA, 3)} m   ds,B = {fmt(dsB, 3)} m\")\n    L.append(f\"  zA = {fmt(zA, 5)} gon   zB = {fmt(zB, 5)} gon\")\n    L.append(f\"  IA = {fmt(IA, 4)} m  SA = {fmt(SA, 4)} m  (Δh1 = SA - IA = {fmt(SA - IA, 4)} m)\")\n    L.append(f\"  IB = {fmt(IB, 4)} m  SB = {fmt(SB, 4)} m  (Δh2 = SB - IB = {fmt(SB - IB, 4)} m)\")\n\n    dH0 = dH_streng(dsA, dsB, zA, zB, IA, SA, IB, SB, kappa0, R)\n    k0, zAg, zBg = kappa_streng(dH0, dsA, dsB, zA, zB, IA, SA, IB, SB, R)\n    L.append(f\"\\n1) Mit festem κ = {fmt(kappa0, 3)} (Gl. 2.25):\")\n    L.append(f\"   ΔH = {fmt(dH0, 4)} m\")\n    L.append(\"2) Refraktionskoeffizient aus Messung (Gl. 2.31) mit diesem ΔH:\")\n    L.append(f\"   zA,geo = {fmt(zAg, 5)} gon   zB,geo = {fmt(zBg, 5)} gon\")\n    L.append(f\"   Δz = zA + zB - (zA,geo + zB,geo) = {fmt(zA + zB - zAg - zBg, 5)} gon\")\n    L.append(f\"   κ = {fmt(k0, 3)}\")\n\n    # Iteration: κ in 2.25 == κ aus 2.31\n    kappa = kappa0\n    n_it = 0\n    dH = dH0\n    kn = k0\n    for n_it in range(1, 101):\n        dH = dH_streng(dsA, dsB, zA, zB, IA, SA, IB, SB, kappa, R)\n        kn, _, _ = kappa_streng(dH, dsA, dsB, zA, zB, IA, SA, IB, SB, R)\n        if abs(kn - kappa) \u003c 1e-9:\n            kappa = kn\n            break\n        kappa = kn\n    L.append(f\"\\n3) Iteration (κ in Gl. 2.25 = κ aus Gl. 2.31): {n_it} Durchläufe\")\n    L.append(f\"   ΔH = {fmt(dH, 4)} m     κ = {fmt(kappa, 3)}\")\n    L.append(f\"   Einfluss der Iteration auf ΔH: {fmt((dH - dH0) * 1000, 3)} mm\")\n\n    L.append(\"\")\n    L.append(f\"\u003e\u003e\u003e ΔH_AB (iteriert) = {fmt(dH, 4)} m\")\n    L.append(f\"\u003e\u003e\u003e κ    (iteriert)  = {fmt(kappa, 3)}\")\n    if HA is not None:\n        L.append(f\"\u003e\u003e\u003e HB = HA + ΔH_AB = {fmt(HA, 3)} + {fmt(dH, 4)} = {fmt(HA + dH, 4)} m\")\n    return \"\\n\".join(L)\n\n\n# ----------------------------------------------------------------------------\n#  GUI\n# ----------------------------------------------------------------------------\nclass OutputBox(ttk.Frame):\n    def __init__(self, master, height=18):\n        super().__init__(master)\n        self.text = tk.Text(self, height=height, font=(\"Courier New\", 10), wrap=\"none\")\n        sb = ttk.Scrollbar(self, command=self.text.yview)\n        self.text.configure(yscrollcommand=sb.set)\n        self.text.pack(side=\"left\", fill=\"both\", expand=True)\n        sb.pack(side=\"right\", fill=\"y\")\n        self.text.tag_configure(\"res\", font=(\"Courier New\", 10, \"bold\"), foreground=\"#0b5394\")\n\n    def set(self, s):\n        self.text.configure(state=\"normal\")\n        self.text.delete(\"1.0\", \"end\")\n        for line in s.split(\"\\n\"):\n            tag = \"res\" if line.startswith(\"\u003e\u003e\u003e\") else \"\"\n            self.text.insert(\"end\", line + \"\\n\", tag)\n        self.text.configure(state=\"disabled\")\n\n\ndef add_entry(parent, row, label, var, unit=\"\", width=30, col=0):\n    ttk.Label(parent, text=label).grid(row=row, column=col, sticky=\"w\", padx=4, pady=2)\n    ttk.Entry(parent, textvariable=var, width=width).grid(row=row, column=col + 1, sticky=\"we\", padx=4, pady=2)\n    if unit:\n        ttk.Label(parent, text=unit, foreground=\"#666\").grid(row=row, column=col + 2, sticky=\"w\")\n\n\nclass App:\n    def __init__(self, root):\n        self.root = root\n        root.title(\"Trigonometrische Höhenbestimmung – Angewandte Vermessung\")\n        root.geometry(\"900x860\")\n\n        V = tk.StringVar\n        # gemeinsame Variablen (in Tab 3 und 4 verwendet)\n        self.HA = V()\n        self.IA, self.SA, self.IB, self.SB = V(), V(), V(), V()\n        self.R = V(value=\"6371000\")\n\n        nb = ttk.Notebook(root)\n        nb.pack(fill=\"both\", expand=True, padx=6, pady=6)\n\n        self.build_anschluss(nb)\n        self.build_einseitig(nb)\n        self.build_gegenseitig(nb)\n        self.build_streng(nb)\n\n        bar = ttk.Frame(root)\n        bar.pack(fill=\"x\", padx=6, pady=(0, 6))\n        ttk.Button(bar, text=\"Beispiel Rechenübung 2.5 laden\", command=self.load_example).pack(side=\"left\")\n        ttk.Label(bar, text=\"  Erdradius R [m]:\").pack(side=\"left\")\n        ttk.Entry(bar, textvariable=self.R, width=10).pack(side=\"left\")\n\n    # ---------- Tab 1: Höhenanschluss ----------\n    def build_anschluss(self, nb):\n        tab = ttk.Frame(nb)\n        nb.add(tab, text=\"1  Höhenanschluss\")\n        ttk.Label(tab, wraplength=840, justify=\"left\",\n                  text=\"Instrumentenhöhe I über Höhenfestpunkt aus Zenitwinkeln zu den Ablesungen einer \"\n                       \"Nivellierlatte (Gl. 2.36/2.37). Bis zu 4 Ablesungen, Zeilen dürfen leer bleiben; \"\n                       \"Ablesung 1 = höchste ... Ablesung 4 = tiefste (wie im Skript). \"\n                       \"Winkel in 1. und 2. Lage.\").pack(anchor=\"w\", padx=6, pady=6)\n\n        self.anschluss = []\n        for name in (\"Standpunkt 1 (A)\", \"Standpunkt 2 (B)\"):\n            lf = ttk.LabelFrame(tab, text=name)\n            lf.pack(fill=\"x\", padx=6, pady=4)\n            for c, h in enumerate((\"\", \"Ablesung I_i [m]\", \"z 1. Lage [gon]\", \"z 2. Lage [gon]\")):\n                ttk.Label(lf, text=h).grid(row=0, column=c, padx=4)\n            rows = []\n            for i in range(4):\n                ttk.Label(lf, text=f\"{i+1}\").grid(row=i + 1, column=0)\n                vs = [tk.StringVar() for _ in range(3)]\n                for c, v in enumerate(vs):\n                    ttk.Entry(lf, textvariable=v, width=20).grid(row=i + 1, column=c + 1, padx=4, pady=1)\n                rows.append(vs)\n            res = {\"I\": None}\n            out = OutputBox(lf, height=9)\n            btns = ttk.Frame(lf)\n            btns.grid(row=5, column=0, columnspan=4, sticky=\"w\", pady=4)\n            entry = {\"rows\": rows, \"out\": out, \"res\": res}\n            ttk.Button(btns, text=\"Berechnen\",\n                       command=lambda e=entry: self.run_anschluss(e)).pack(side=\"left\", padx=4)\n            target_I = self.IA if name.startswith(\"Standpunkt 1\") else self.IB\n            target_S = self.SA if name.startswith(\"Standpunkt 1\") else self.SB\n            ttk.Button(btns, text=\"I übernehmen (→ Tab 3/4, S = I)\",\n                       command=lambda e=entry, ti=target_I, ts=target_S: self.take_I(e, ti, ts)\n                       ).pack(side=\"left\", padx=4)\n            out.grid(row=6, column=0, columnspan=4, sticky=\"we\")\n            self.anschluss.append(entry)\n\n    def run_anschluss(self, e):\n        try:\n            rows = []\n            for vi, v1, v2 in e[\"rows\"]:\n                if not vi.get().strip():\n                    continue\n                I = get_num(vi.get(), \"Ablesung\")\n                z = get_zenit(v1.get(), v2.get(), \"z\")\n                rows.append((I, z))\n            txt, Im = calc_hoehenanschluss(rows)\n            e[\"res\"][\"I\"] = Im\n            e[\"out\"].set(txt)\n        except Exception as ex:\n            messagebox.showerror(\"Eingabefehler\", str(ex))\n\n    def take_I(self, e, ti, ts):\n        if e[\"res\"][\"I\"] is None:\n            self.run_anschluss(e)\n        if e[\"res\"][\"I\"] is not None:\n            ti.set(fmt(e[\"res\"][\"I\"], 4))\n            if not ts.get().strip():\n                ts.set(fmt(e[\"res\"][\"I\"], 4))\n\n    # ---------- Tab 2: einseitig ----------\n    def build_einseitig(self, nb):\n        tab = ttk.Frame(nb)\n        nb.add(tab, text=\"2  Einseitig\")\n        f = ttk.LabelFrame(tab, text=\"Eingaben (Standpunkt A → Zielpunkt B)\")\n        f.pack(fill=\"x\", padx=6, pady=6)\n        V = tk.StringVar\n        self.e_HA, self.e_dist, self.e_z1, self.e_z2 = V(), V(), V(), V()\n        self.e_I, self.e_S, self.e_k = V(), V(), V(value=\"0,13\")\n        self.e_mode = V(value=\"ds\")\n        add_entry(f, 0, \"Höhe Standpunkt HA\", self.e_HA, \"m (optional)\")\n        ttk.Radiobutton(f, text=\"Schrägdistanz ds\", variable=self.e_mode, value=\"ds\").grid(row=1, column=0, sticky=\"w\")\n        ttk.Radiobutton(f, text=\"Horizontaldistanz dhor\", variable=self.e_mode, value=\"dhor\").grid(row=2, column=0, sticky=\"w\")\n        ttk.Entry(f, textvariable=self.e_dist, width=30).grid(row=1, column=1, rowspan=2, sticky=\"we\", padx=4)\n        ttk.Label(f, text=\"m  (mehrere: ;)\", foreground=\"#666\").grid(row=1, column=2, rowspan=2, sticky=\"w\")\n        add_entry(f, 3, \"Zenitwinkel z, 1. Lage\", self.e_z1, \"gon\")\n        add_entry(f, 4, \"Zenitwinkel z, 2. Lage\", self.e_z2, \"gon (optional)\")\n        add_entry(f, 5, \"Instrumentenhöhe I\", self.e_I, \"m\")\n        add_entry(f, 6, \"Zielhöhe S (Reflektor)\", self.e_S, \"m\")\n        add_entry(f, 7, \"Refraktionskoeffizient κ\", self.e_k, \"(Standard 0,13)\")\n        ttk.Button(f, text=\"Berechnen\", command=self.run_einseitig).grid(row=8, column=0, pady=6, sticky=\"w\", padx=4)\n        self.out_e = OutputBox(tab, height=22)\n        self.out_e.pack(fill=\"both\", expand=True, padx=6, pady=6)\n\n    def run_einseitig(self):\n        try:\n            R = get_num(self.R.get(), \"R\", R_ERDE)\n            HA = get_num(self.e_HA.get(), \"HA\", 0.0)\n            dist = get_num(self.e_dist.get(), \"Distanz\")\n            z = get_zenit(self.e_z1.get(), self.e_z2.get(), \"z\")\n            I = get_num(self.e_I.get(), \"I\")\n            S = get_num(self.e_S.get(), \"S\")\n            k = get_num(self.e_k.get(), \"κ\", 0.13)\n            self.out_e.set(calc_einseitig(HA, self.e_mode.get(), dist, z, I, S, k, R))\n        except Exception as ex:\n            messagebox.showerror(\"Eingabefehler\", str(ex))\n\n    # ---------- gemeinsame Eingabeblöcke für Tab 3/4 ----------\n    def instrument_block(self, parent, row):\n        add_entry(parent, row, \"Höhe Standpunkt HA\", self.HA, \"m (optional)\")\n        add_entry(parent, row + 1, \"Instrumentenhöhe IA\", self.IA, \"m\")\n        add_entry(parent, row + 2, \"Zielhöhe SA (Reflektor bei A)\", self.SA, \"m (leer = IA)\")\n        add_entry(parent, row + 3, \"Instrumentenhöhe IB\", self.IB, \"m\")\n        add_entry(parent, row + 4, \"Zielhöhe SB (Reflektor bei B)\", self.SB, \"m (leer = IB)\")\n\n    def read_IS(self):\n        IA = get_num(self.IA.get(), \"IA\")\n        IB = get_num(self.IB.get(), \"IB\")\n        SA = get_num(self.SA.get(), \"SA\", IA)\n        SB = get_num(self.SB.get(), \"SB\", IB)\n        HA = None if not self.HA.get().strip() else get_num(self.HA.get(), \"HA\")\n        return HA, IA, SA, IB, SB\n\n    # ---------- Tab 3: gegenseitig ----------\n    def build_gegenseitig(self, nb):\n        tab = ttk.Frame(nb)\n        nb.add(tab, text=\"3  Gegenseitig\")\n        ttk.Label(tab, wraplength=840, justify=\"left\",\n                  text=\"Gegenseitig-gleichzeitige Zenitwinkelmessung, Anzielung des Objektivmittelpunkts \"\n                       \"(Gl. 2.12 - 2.17). Erdkrümmung und Refraktion fallen heraus; κ wird mitbestimmt.\").pack(anchor=\"w\", padx=6, pady=6)\n        f = ttk.LabelFrame(tab, text=\"Eingaben\")\n        f.pack(fill=\"x\", padx=6, pady=4)\n        V = tk.StringVar\n        self.g = {k: V() for k in (\"dsA\", \"dsB\", \"zA1\", \"zA2\", \"zB1\", \"zB2\")}\n        add_entry(f, 0, \"Schrägdistanz A→B (ds,1-2)\", self.g[\"dsA\"], \"m (mehrere: ;)\")\n        add_entry(f, 1, \"Schrägdistanz B→A (ds,2-1)\", self.g[\"dsB\"], \"m (mehrere: ;)\")\n        add_entry(f, 2, \"zA 1. Lage (Standpunkt A)\", self.g[\"zA1\"], \"gon (mehrere: ;)\")\n        add_entry(f, 3, \"zA 2. Lage\", self.g[\"zA2\"], \"gon\")\n        add_entry(f, 4, \"zB 1. Lage (Standpunkt B)\", self.g[\"zB1\"], \"gon (mehrere: ;)\")\n        add_entry(f, 5, \"zB 2. Lage\", self.g[\"zB2\"], \"gon\")\n        self.instrument_block(f, 6)\n        ttk.Button(f, text=\"Berechnen\", command=self.run_gegenseitig).grid(row=11, column=0, pady=6, sticky=\"w\", padx=4)\n        self.out_g = OutputBox(tab, height=24)\n        self.out_g.pack(fill=\"both\", expand=True, padx=6, pady=6)\n\n    def run_gegenseitig(self):\n        try:\n            R = get_num(self.R.get(), \"R\", R_ERDE)\n            g = self.g\n            dsA = get_num(g[\"dsA\"].get(), \"ds A→B\")\n            dsB = get_num(g[\"dsB\"].get(), \"ds B→A\")\n            zA = get_zenit(g[\"zA1\"].get(), g[\"zA2\"].get(), \"zA\")\n            zB = get_zenit(g[\"zB1\"].get(), g[\"zB2\"].get(), \"zB\")\n            HA, IA, SA, IB, SB = self.read_IS()\n            self.out_g.set(calc_gegenseitig(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, R))\n        except Exception as ex:\n            messagebox.showerror(\"Eingabefehler\", str(ex))\n\n    # ---------- Tab 4: streng ----------\n    def build_streng(self, nb):\n        tab = ttk.Frame(nb)\n        nb.add(tab, text=\"4  Gegenseitig streng\")\n        ttk.Label(tab, wraplength=840, justify=\"left\",\n                  text=\"Gemeinsame Basis bzw. aufgesetzter Reflektor (Gl. 2.25, 2.31 / 2.34, 2.35): \"\n                       \"unterschiedliche Schrägstrecken ds,A ≠ ds,B und verschiedene I/S erlaubt. \"\n                       \"Bei aufgesetztem Reflektor: S = I + Adapteroffset (z. B. 0,242 m).\").pack(anchor=\"w\", padx=6, pady=6)\n        f = ttk.LabelFrame(tab, text=\"Eingaben\")\n        f.pack(fill=\"x\", padx=6, pady=4)\n        V = tk.StringVar\n        self.s = {k: V() for k in (\"dsA\", \"dsB\", \"zA1\", \"zA2\", \"zB1\", \"zB2\")}\n        self.s_k = V(value=\"0,13\")\n        add_entry(f, 0, \"Schrägstrecke ds,A (gemessen in A)\", self.s[\"dsA\"], \"m (mehrere: ;)\")\n        add_entry(f, 1, \"Schrägstrecke ds,B (gemessen in B)\", self.s[\"dsB\"], \"m (mehrere: ;)\")\n        add_entry(f, 2, \"zA 1. Lage\", self.s[\"zA1\"], \"gon (mehrere: ;)\")\n        add_entry(f, 3, \"zA 2. Lage\", self.s[\"zA2\"], \"gon\")\n        add_entry(f, 4, \"zB 1. Lage\", self.s[\"zB1\"], \"gon (mehrere: ;)\")\n        add_entry(f, 5, \"zB 2. Lage\", self.s[\"zB2\"], \"gon\")\n        self.instrument_block(f, 6)\n        add_entry(f, 11, \"κ Startwert\", self.s_k, \"(Standard 0,13)\")\n        ttk.Button(f, text=\"Berechnen\", command=self.run_streng).grid(row=12, column=0, pady=6, sticky=\"w\", padx=4)\n        self.out_s = OutputBox(tab, height=22)\n        self.out_s.pack(fill=\"both\", expand=True, padx=6, pady=6)\n\n    def run_streng(self):\n        try:\n            R = get_num(self.R.get(), \"R\", R_ERDE)\n            s = self.s\n            dsA = get_num(s[\"dsA\"].get(), \"ds,A\")\n            dsB = get_num(s[\"dsB\"].get(), \"ds,B\")\n            zA = get_zenit(s[\"zA1\"].get(), s[\"zA2\"].get(), \"zA\")\n            zB = get_zenit(s[\"zB1\"].get(), s[\"zB2\"].get(), \"zB\")\n            HA, IA, SA, IB, SB = self.read_IS()\n            k0 = get_num(self.s_k.get(), \"κ\", 0.13)\n            self.out_s.set(calc_streng(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, k0, R))\n        except Exception as ex:\n            messagebox.showerror(\"Eingabefehler\", str(ex))\n\n    # ---------- Beispiel ----------\n    def load_example(self):\n        ex1 = [(\"1,1\", \"98,675 92\", \"301,310 67\"), (\"0,9\", \"99,517 64\", \"300,468 56\"),\n               (\"0,5\", \"101,204 55\", \"298,780 98\"), (\"0,3\", \"102,048 43\", \"297,941 99\")]\n        ex2 = [(\"1,4\", \"98,607 65\", \"301,384 33\"), (\"1,3\", \"99,820 09\", \"300,171 64\"),\n               (\"1,2\", \"101,035 35\", \"298,957 86\"), (\"1,1\", \"102,250 43\", \"297,744 76\")]\n        for entry, data in zip(self.anschluss, (ex1, ex2)):\n            for vs, vals in zip(entry[\"rows\"], data):\n                for v, x in zip(vs, vals):\n                    v.set(x)\n            entry[\"res\"][\"I\"] = None\n        self.run_anschluss(self.anschluss[0])\n        self.run_anschluss(self.anschluss[1])\n        self.take_I(self.anschluss[0], self.IA, self.SA)\n        self.take_I(self.anschluss[1], self.IB, self.SB)\n        self.SA.set(self.IA.get())\n        self.SB.set(self.IB.get())\n        g = self.g\n        g[\"dsA\"].set(\"290,916\")\n        g[\"dsB\"].set(\"290,914\")\n        g[\"zA1\"].set(\"79,538 18; 79,538 79\")\n        g[\"zA2\"].set(\"320,448 42; 320,449 11\")\n        g[\"zB1\"].set(\"120,454 91; 120,454 91\")\n        g[\"zB2\"].set(\"279,545 13; 279,545 01\")\n        self.run_gegenseitig()\n        # Tab 4 mit gleichen Daten\n        for k in g:\n            self.s[k].set(g[k].get())\n\n\ndef main():\n    root = tk.Tk()\n    App(root)\n    root.mainloop()\n\n\nif __name__ == \"__main__\":\n    main()\n";
let pythonCodeLoaded = false;

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function highlightPython(code) {
    const tokenRegex = /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\b(?:import|from|def|class|return|if|elif|else|for|in|while|try|except|raise|with|as|not|and|or|is|None|True|False|break|continue|lambda)\b|\b\d+(?:\.\d+)?\b)/g;
    let out = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
        if (match.index > lastIndex) {
            out += escapeHtml(code.slice(lastIndex, match.index));
        }
        const tok = match[0];
        let cls = '';
        if (tok.startsWith('#')) {
            cls = 'tok-com';
        } else if (tok.startsWith('"') || tok.startsWith("'")) {
            cls = 'tok-str';
        } else if (/^\d/.test(tok)) {
            cls = 'tok-num';
        } else {
            cls = 'tok-kw';
        }
        out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
        lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < code.length) {
        out += escapeHtml(code.slice(lastIndex));
    }
    return out;
}

async function ensurePythonCodeLoaded() {
    if (pythonCodeLoaded) return;
    const output = document.getElementById('python-code-output');
    if (!output) return;

    let sourceText = PYTHON_SOURCE_FALLBACK;
    try {
        const res = await fetch('assets/trig_hoehenbestimmung.py');
        if (res.ok) {
            sourceText = await res.text();
        }
    } catch (_) {
        // Fallback to embedded source when opened locally via file://
    }

    output.innerHTML = highlightPython(sourceText);
    output.dataset.rawCode = sourceText;
    pythonCodeLoaded = true;
}

const copyCodeBtn = document.getElementById('copy-code-btn');
if (copyCodeBtn) {
    copyCodeBtn.addEventListener('click', async () => {
        const output = document.getElementById('python-code-output');
        const raw = (output && output.dataset.rawCode) || PYTHON_SOURCE_FALLBACK;
        try {
            await navigator.clipboard.writeText(raw);
            copyCodeBtn.textContent = 'Kopiert ✓';
            setTimeout(() => {
                copyCodeBtn.textContent = 'Code kopieren';
            }, 2000);
        } catch (_) {
            copyCodeBtn.textContent = 'Download nutzen';
            setTimeout(() => {
                copyCodeBtn.textContent = 'Code kopieren';
            }, 2000);
        }
    });
}
