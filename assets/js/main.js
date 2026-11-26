/* ═══════════════════════════════════════════
   RAJOSVAH MANOU — main.js (editorial light)
   ═══════════════════════════════════════════ */

'use strict';

const alertKeyByProject = {
    '06': 'alert.unavailable',
    '07': 'alert.unavailable'
};

function buildProjectCard(p) {
    const hasGallery = Array.isArray(p.gallery) && p.gallery.length > 0;
    const links = [];
    if (hasGallery) {
        links.push(`<a href="#"
        class="btn btn-primary js-open-gallery-modal"
        data-gallery="${p.gallery.join(', ')}"
        data-gallery-alt="${p.galleryAlt}"
        aria-haspopup="dialog"><i class="fas fa-external-link-alt" aria-hidden="true"></i> <span data-i18n="btn.view">${t('btn.view')}</span></a>`);
    }

    p.links.forEach(l => {
        if (l.type === 'github') {
            links.push(`<a href="${l.url}" class="btn btn-ghost" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> <span data-i18n="btn.source">${t('btn.source')}</span></a>`);
        } else if (l.type === 'private') {
            links.push(`<a href="javascript:void(0)" class="btn btn-ghost btn-private" title="${t('btn.private')}" data-i18n-title="btn.private"><i class="fas fa-lock" aria-hidden="true"></i> <span data-i18n="btn.private">${t('btn.private')}</span></a>`);
        } else if (l.type === 'alert') {
            const alertKey = alertKeyByProject[p.num] || 'alert.unavailable';
            links.push(`<a href="#" class="btn btn-ghost js-alert-link" data-alert-key="${alertKey}"><i class="fab fa-github" aria-hidden="true"></i> <span data-i18n="btn.source">${t('btn.source')}</span></a>`);
        } else if (l.type === 'contact') {
            links.push(`<a href="#contact" class="btn btn-ghost"><i class="fas fa-envelope" aria-hidden="true"></i> <span data-i18n="btn.contact">${t('btn.contact')}</span></a>`);
        }
    });

    const media = p.image
        ? `<figure class="proj-media${p.isLogo ? ' proj-media--logo' : ''}">
                <img src="${p.image}" alt="${p.alt}"${p.imageDark ? ' class="logo-light"' : ''} loading="lazy" decoding="async">
                ${p.imageDark ? `<img src="${p.imageDark}" alt="${p.alt}" class="logo-dark" loading="lazy" decoding="async">` : ''}
            </figure>`
        : `<div class="proj-media proj-media--placeholder" aria-hidden="true">
                <i class="${p.icon || 'fas fa-code'}"></i>
                <span>${p.badge || p.type}</span>
            </div>`;

    return `
        <article class="proj-card reveal">
            ${media}
            <div class="proj-info">
                <div class="proj-meta">
                    <h3 class="proj-title" data-i18n="proj.${p.num}.title">${p.title}</h3>
                    <span class="proj-type" data-i18n="proj.${p.num}.type">${p.type}</span>
                </div>
                <p class="proj-desc" data-i18n="proj.${p.num}.desc">${p.desc}</p>
                <div class="proj-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
                <div class="proj-actions">${links.join('')}</div>
            </div>
        </article>`;
}

function renderProjects() {
    const list = document.getElementById('projectsList');
    const hidden = document.getElementById('hiddenProjects');
    if (!list) return;
    PROJECTS.forEach(p => {
        const container = (p.featured) ? list : hidden;
        container.insertAdjacentHTML('beforeend', buildProjectCard(p));
    });
}

document.addEventListener('DOMContentLoaded', () => {

    /* ── Render projects from data ── */
    renderProjects();

    /* ── Render skills marquee ── */
    const SKILL_GROUPS = [
        { titleKey: 'skills.g1', titleFallback: 'Langages', icon: 'code', items: [
            { n: 'Java', d: 'java/java-original' },
            { n: 'C#', d: 'csharp/csharp-original' },
            { n: 'JavaScript', d: 'javascript/javascript-original' },
            { n: 'TypeScript', d: 'typescript/typescript-original' },
            { n: 'PHP', d: 'php/php-original' },
            { n: 'Python', d: 'python/python-original' },
            { n: 'Dart', d: 'dart/dart-original' },
            { n: 'SQL', s: 'db' }
        ]},
        { titleKey: 'skills.g2', titleFallback: 'Frameworks et bibliothèques', icon: 'layers', items: [
            { n: 'Spring Boot', d: 'spring/spring-original' },
            { n: 'Quarkus', si: 'quarkus/4695EB', fb: 'layers' },
            { n: 'ASP.NET Core / MVC', d: 'dotnetcore/dotnetcore-original' },
            { n: 'Node.js', d: 'nodejs/nodejs-original' },
            { n: 'Next.js', d: 'nextjs/nextjs-original', inv: true },
            { n: 'Express', d: 'express/express-original', inv: true },
            { n: 'React', d: 'react/react-original' },
            { n: 'Angular', d: 'angular/angular-original' },
            { n: 'Laravel', d: 'laravel/laravel-original' },
            { n: 'Blade', d: 'laravel/laravel-original', fb: 'code' },
            { n: 'Flask', d: 'flask/flask-original', inv: true },
            { n: 'Flutter', d: 'flutter/flutter-original' },
            { n: 'Tailwind CSS', d: 'tailwindcss/tailwindcss-original' }
        ]},
        { titleKey: 'skills.g3', titleFallback: 'Bases de données et sécurité', icon: 'db', items: [
            { n: 'PostgreSQL', d: 'postgresql/postgresql-original' },
            { n: 'MySQL', d: 'mysql/mysql-original' },
            { n: 'Hive', si: 'apachehive/FDEE21', fb: 'db' },
            { n: 'Keycloak', si: 'keycloak/4D4D4D', inv: true, fb: 'key' },
            { n: 'SSO', s: 'key' },
            { n: 'IAM', s: 'shield' }
        ]},
        { titleKey: 'skills.g4', titleFallback: 'Outils et méthodes', icon: 'tools', items: [
            { n: 'Git', d: 'git/git-original' },
            { n: 'GitLab', d: 'gitlab/gitlab-original' },
            { n: 'GitHub', d: 'github/github-original', inv: true },
            { n: 'Docker', d: 'docker/docker-original' },
            { n: 'API REST', s: 'rest' },
            { n: 'Swagger', si: 'swagger/85EA2D', fb: 'rest' },
            { n: 'Agile Scrum', s: 'loop' },
            { n: 'UML', s: 'uml' },
            { n: 'MERISE II', s: 'table' },
            { n: 'IIS', s: 'server' },
            { n: 'Figma', d: 'figma/figma-original' }
        ]},
        { titleKey: 'skills.g5', titleFallback: 'Systèmes, matériel et réseau', icon: 'network', items: [
            { key: 'skills.item.maint', n: 'Maintenance et assemblage des composants', s: 'tools' },
            { key: 'skills.item.diag', n: 'Diagnostic', s: 'pulse' },
            { key: 'skills.item.perf', n: 'Optimisation des performances', s: 'gauge' },
            { key: 'skills.item.netadmin', n: 'Administration réseau', s: 'network' },
            { n: 'TCP/UDP', s: 'swap' }
        ]}
    ];

    const DEVICON_CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
    const SIMPLE_CDN = 'https://cdn.simpleicons.org/';
    const SVG_NS = 'http://www.w3.org/2000/svg';

    function createSkillSvg(id, cls) {
        const s = document.createElementNS(SVG_NS, 'svg');
        if (cls) s.setAttribute('class', cls);
        s.setAttribute('aria-hidden', 'true');
        const u = document.createElementNS(SVG_NS, 'use');
        u.setAttribute('href', '#i-' + id);
        s.appendChild(u);
        return s;
    }

    function createSkillChip(it) {
        const li = document.createElement('li');
        const label = it.key ? t(it.key) : it.n;
        let el;
        if (it.d || it.si) {
            el = new Image();
            el.className = 'skills-logo' + (it.inv ? ' inv' : '');
            el.alt = '';
            el.loading = 'eager';
            el.width = 36;
            el.height = 36;
            el.src = it.d ? DEVICON_CDN + it.d + '.svg' : SIMPLE_CDN + it.si;
            el.onerror = () => {
                el.replaceWith(createSkillSvg(it.fb || 'code', 'skills-ico'));
            };
        } else {
            el = createSkillSvg(it.s, 'skills-ico');
        }
        const span = document.createElement('span');
        span.textContent = label;
        li.append(el, span);
        return li;
    }

    const totalGroups = SKILL_GROUPS.length;
    let activeSlideIdx = totalGroups;
    let currentTrackX = 0;
    let isSkillsPaused = false;
    let isSkillsInView = false;
    let skillsTimer = null;
    let snapTimer = null;
    let suppressSkillsClick = false;
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function getCurrentGroupIdx() {
        return ((activeSlideIdx % totalGroups) + totalGroups) % totalGroups;
    }

    function restartDotProgress() {
        const dots = document.getElementById('skillsDots');
        if (!dots) return;
        const activeFill = dots.querySelector('.skills-dot.is-active .skills-dot-fill');
        if (!activeFill) return;
        activeFill.style.animation = 'none';
        void activeFill.offsetWidth;
        activeFill.style.animation = '';
    }

    function updateSkillsUI() {
        const track = document.getElementById('skillsTrack');
        const dots = document.getElementById('skillsDots');
        const currentGroupIdx = getCurrentGroupIdx();

        if (track) {
            Array.from(track.children).forEach((el, i) => {
                const isActive = i === activeSlideIdx;
                el.classList.toggle('is-active', isActive);
                el.classList.toggle('is-paused', isActive && isSkillsPaused);
                el.setAttribute('aria-pressed', String(isActive && isSkillsPaused));
            });
        }
        if (dots) {
            dots.classList.toggle('is-idle', !isSkillsInView || document.hidden || isSkillsPaused || prefersReducedMotion);
            Array.from(dots.children).forEach((dot, i) => {
                const active = i === currentGroupIdx;
                dot.classList.toggle('is-active', active);
                dot.classList.toggle('is-paused', active && isSkillsPaused);
                dot.setAttribute('aria-selected', String(active));
            });
        }
    }

    function positionSkillsTrack(animate) {
        const marquee = document.getElementById('skillsMarquee');
        const track = document.getElementById('skillsTrack');
        if (!marquee || !track || !track.children.length || prefersReducedMotion) return;
        const activeEl = track.children[activeSlideIdx];
        if (!activeEl) return;

        const targetX = (marquee.clientWidth / 2) - (activeEl.offsetLeft + activeEl.offsetWidth / 2);
        currentTrackX = targetX;
        track.style.transition = animate ? 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
        track.style.transform = `translateX(${targetX}px)`;
        updateSkillsUI();
    }

    function normalizeSlideIndex() {
        if (activeSlideIdx >= totalGroups * 2 || activeSlideIdx < totalGroups) {
            activeSlideIdx = totalGroups + getCurrentGroupIdx();
            positionSkillsTrack(false);
            const track = document.getElementById('skillsTrack');
            if (track) void track.offsetWidth;
        }
    }

    function goToSlide(nextIdx, animate = true) {
        clearTimeout(snapTimer);
        activeSlideIdx = nextIdx;
        positionSkillsTrack(animate);
        if (animate && (activeSlideIdx >= totalGroups * 2 || activeSlideIdx < totalGroups)) {
            snapTimer = setTimeout(normalizeSlideIndex, 780);
        }
    }

    function stopSkillsAuto() {
        if (skillsTimer) {
            clearInterval(skillsTimer);
            skillsTimer = null;
        }
        updateSkillsUI();
    }

    function startSkillsAuto() {
        stopSkillsAuto();
        if (isSkillsPaused || !isSkillsInView || document.hidden || prefersReducedMotion) return;
        restartDotProgress();
        skillsTimer = setInterval(() => {
            goToSlide(activeSlideIdx + 1, true);
            restartDotProgress();
        }, 3600);
    }

    function renderSkillsMarquee() {
        const track = document.getElementById('skillsTrack');
        const dots = document.getElementById('skillsDots');
        if (!track) return;

        track.innerHTML = '';
        if (dots) dots.innerHTML = '';

        const sets = prefersReducedMotion ? SKILL_GROUPS : SKILL_GROUPS.concat(SKILL_GROUPS, SKILL_GROUPS);
        sets.forEach((g, idx) => {
            const sec = document.createElement('section');
            sec.className = 'skills-group';
            sec.tabIndex = (idx >= totalGroups && idx < totalGroups * 2) || prefersReducedMotion ? 0 : -1;
            sec.setAttribute('role', 'button');
            sec.dataset.slideIndex = String(idx);
            if (!prefersReducedMotion && (idx < totalGroups || idx >= totalGroups * 2)) {
                sec.setAttribute('aria-hidden', 'true');
            }
            const title = t(g.titleKey) !== g.titleKey ? t(g.titleKey) : g.titleFallback;
            sec.setAttribute('aria-label', title);

            const center = document.createElement('div');
            center.className = 'skills-group-center';
            const h = document.createElement('h3');
            h.textContent = title;
            center.append(createSkillSvg(g.icon, ''), h);

            const ul = document.createElement('ul');
            ul.className = 'skills-chips';
            g.items.forEach(it => ul.appendChild(createSkillChip(it)));

            sec.append(center, ul);
            track.appendChild(sec);
        });

        if (dots) {
            SKILL_GROUPS.forEach((g, i) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'skills-dot';
                dot.dataset.groupIndex = String(i);
                const title = t(g.titleKey) !== g.titleKey ? t(g.titleKey) : g.titleFallback;
                dot.setAttribute('aria-label', title);
                dot.setAttribute('role', 'tab');
                const fill = document.createElement('span');
                fill.className = 'skills-dot-fill';
                fill.setAttribute('aria-hidden', 'true');
                dot.appendChild(fill);
                dots.appendChild(dot);
            });
        }

        if (prefersReducedMotion) {
            activeSlideIdx = 0;
            track.style.transform = '';
            updateSkillsUI();
        } else {
            positionSkillsTrack(false);
        }
    }

    renderSkillsMarquee();

    const skillsTrackEl = document.getElementById('skillsTrack');
    const skillsMarqueeEl = document.getElementById('skillsMarquee');
    if (skillsTrackEl) {
        skillsTrackEl.addEventListener('click', e => {
            if (suppressSkillsClick) {
                suppressSkillsClick = false;
                return;
            }
            const groupEl = e.target.closest('.skills-group');
            if (!groupEl) return;
            const clickedIdx = Number(groupEl.dataset.slideIndex);
            const clickedGroup = ((clickedIdx % totalGroups) + totalGroups) % totalGroups;
            const currentGroup = getCurrentGroupIdx();

            if (isSkillsPaused && clickedGroup === currentGroup) {
                isSkillsPaused = false;
                updateSkillsUI();
                startSkillsAuto();
            } else {
                isSkillsPaused = true;
                stopSkillsAuto();
                if (prefersReducedMotion) {
                    activeSlideIdx = clickedGroup;
                    updateSkillsUI();
                } else {
                    goToSlide(clickedIdx, true);
                }
            }
        });

        skillsTrackEl.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                const groupEl = e.target.closest('.skills-group');
                if (groupEl) {
                    e.preventDefault();
                    groupEl.click();
                }
            } else if (e.key === 'ArrowRight' && !prefersReducedMotion) {
                e.preventDefault();
                goToSlide(activeSlideIdx + 1, true);
                if (!isSkillsPaused) startSkillsAuto();
            } else if (e.key === 'ArrowLeft' && !prefersReducedMotion) {
                e.preventDefault();
                goToSlide(activeSlideIdx - 1, true);
                if (!isSkillsPaused) startSkillsAuto();
            }
        });

        skillsTrackEl.addEventListener('transitionend', e => {
            if (e.target === skillsTrackEl && e.propertyName === 'transform') {
                normalizeSlideIndex();
            }
        });
    }

    if (skillsMarqueeEl && skillsTrackEl && !prefersReducedMotion) {
        let pointerActive = false;
        let isDragging = false;
        let pointerId = null;
        let startX = 0;
        let startY = 0;
        let dragBaseX = 0;
        let lastDx = 0;

        const getCurrentTransformX = () => {
            try {
                const tr = getComputedStyle(skillsTrackEl).transform;
                if (tr && tr !== 'none') return new DOMMatrix(tr).m41;
            } catch { /* fallback */ }
            return currentTrackX;
        };

        const findClosestSlideIdx = (x) => {
            const centerOffset = skillsMarqueeEl.clientWidth / 2;
            let bestIdx = activeSlideIdx;
            let bestDist = Infinity;
            Array.from(skillsTrackEl.children).forEach((el, i) => {
                const elCenter = x + el.offsetLeft + el.offsetWidth / 2;
                const dist = Math.abs(elCenter - centerOffset);
                if (dist < bestDist) {
                    bestDist = dist;
                    bestIdx = i;
                }
            });
            return bestIdx;
        };

        skillsMarqueeEl.addEventListener('pointerdown', e => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            pointerActive = true;
            isDragging = false;
            pointerId = e.pointerId;
            startX = e.clientX;
            startY = e.clientY;
            lastDx = 0;
            clearTimeout(snapTimer);
            dragBaseX = getCurrentTransformX();
        });

        skillsMarqueeEl.addEventListener('pointermove', e => {
            if (!pointerActive || e.pointerId !== pointerId) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            if (!isDragging) {
                if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
                    isDragging = true;
                    stopSkillsAuto();
                    skillsMarqueeEl.classList.add('is-dragging');
                    try { skillsMarqueeEl.setPointerCapture(pointerId); } catch { /* ignore */ }
                    skillsTrackEl.style.transition = 'none';
                } else if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
                    pointerActive = false;
                    return;
                } else {
                    return;
                }
            }

            lastDx = dx;
            currentTrackX = dragBaseX + dx;
            skillsTrackEl.style.transform = `translateX(${currentTrackX}px)`;
        });

        const finishDrag = (e) => {
            if (!pointerActive || e.pointerId !== pointerId) return;
            pointerActive = false;
            if (!isDragging) return;
            isDragging = false;
            skillsMarqueeEl.classList.remove('is-dragging');
            try { skillsMarqueeEl.releasePointerCapture(pointerId); } catch { /* ignore */ }

            suppressSkillsClick = true;
            setTimeout(() => { suppressSkillsClick = false; }, 60);

            let targetIdx = findClosestSlideIdx(currentTrackX);
            if (targetIdx === activeSlideIdx && Math.abs(lastDx) > 45) {
                targetIdx = activeSlideIdx + (lastDx < 0 ? 1 : -1);
            }
            targetIdx = Math.max(0, Math.min(skillsTrackEl.children.length - 1, targetIdx));
            goToSlide(targetIdx, true);
            if (!isSkillsPaused) startSkillsAuto();
        };

        skillsMarqueeEl.addEventListener('pointerup', finishDrag);
        skillsMarqueeEl.addEventListener('pointercancel', finishDrag);

        let wheelLocked = false;
        skillsMarqueeEl.addEventListener('wheel', e => {
            const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
            if (Math.abs(horiz) < 12) return;
            e.preventDefault();
            if (wheelLocked) return;
            wheelLocked = true;
            setTimeout(() => { wheelLocked = false; }, 450);

            const step = horiz > 0 ? 1 : -1;
            goToSlide(activeSlideIdx + step, true);
            if (!isSkillsPaused) startSkillsAuto();
        }, { passive: false });
    }

    const skillsDotsEl = document.getElementById('skillsDots');
    if (skillsDotsEl) {
        skillsDotsEl.addEventListener('click', e => {
            const dot = e.target.closest('.skills-dot');
            if (!dot) return;
            const targetGroup = Number(dot.dataset.groupIndex);
            if (isSkillsPaused && targetGroup === getCurrentGroupIdx()) {
                isSkillsPaused = false;
                updateSkillsUI();
                startSkillsAuto();
            } else {
                isSkillsPaused = true;
                stopSkillsAuto();
                if (prefersReducedMotion) {
                    activeSlideIdx = targetGroup;
                    updateSkillsUI();
                } else {
                    goToSlide(totalGroups + targetGroup, true);
                }
            }
        });
    }

    const skillsSectionEl = document.getElementById('skills');
    if (skillsSectionEl && 'IntersectionObserver' in window) {
        const skillsVisObserver = new IntersectionObserver(entries => {
            isSkillsInView = entries[0].isIntersecting;
            if (isSkillsInView) startSkillsAuto();
            else stopSkillsAuto();
        }, { threshold: 0.2 });
        skillsVisObserver.observe(skillsSectionEl);
    } else {
        isSkillsInView = true;
        startSkillsAuto();
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopSkillsAuto();
        else startSkillsAuto();
    });

    let skillsResizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(skillsResizeTimer);
        skillsResizeTimer = setTimeout(() => {
            positionSkillsTrack(false);
        }, 120);
    });

    document.addEventListener('click', e => {
        const alertLink = e.target.closest('.js-alert-link');
        if (alertLink) {
            e.preventDefault();
            alert(t(alertLink.dataset.alertKey || 'alert.unavailable'));
        }
    });

    /* ── Navigation: scroll + mobile ── */
    const nav = document.getElementById('mainNav');
    const burger = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });
    }

    const closeMobileMenu = () => {
        if (burger) {
            burger.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
        }
        if (navMenu) navMenu.classList.remove('open');
        if (nav) nav.classList.remove('menu-open');
        document.body.style.overflow = '';
    };

    if (burger && navMenu) {
        burger.addEventListener('click', () => {
            const isOpen = burger.classList.toggle('open');
            navMenu.classList.toggle('open', isOpen);
            if (nav) nav.classList.toggle('menu-open', isOpen);
            burger.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                closeMobileMenu();
            }
        });
    }

    /* ── Smooth scroll ── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            if (typeof target.scrollIntoView === 'function') {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.location.hash = href;
            }
            closeMobileMenu();
        });
    });

    /* ── Scroll Reveal ── */
    let revealObserver = null;
    const hasIO = 'IntersectionObserver' in window;

    function triggerReveal() {
        const revealEls = document.querySelectorAll('.reveal');
        if (!hasIO) {
            revealEls.forEach(el => el.classList.add('visible'));
            return;
        }
        if (revealObserver) {
            revealEls.forEach(el => revealObserver.observe(el));
            return;
        }
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = Number(el.dataset.delay || 0);
                    setTimeout(() => el.classList.add('visible'), delay);
                    revealObserver.unobserve(el);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll('.proj-card.reveal, .tl-item.reveal, .skill-row.reveal').forEach(el => {
            const group = el.closest('.proj-card, .tl-col, .skills-panel');
            const siblings = group ? group.querySelectorAll('.reveal') : [];
            const idx = Array.from(siblings).indexOf(el);
            el.dataset.delay = idx * 80;
        });

        revealEls.forEach(el => revealObserver.observe(el));
    }

    triggerReveal();

    /* ── Contact Form ── */
    const form = document.getElementById('contact-form');
    const resolveContactEndpoint = () => {
        const bytes = [33, 61, 61, 57, 58, 115, 102, 102, 47, 38, 59, 36, 58, 57, 59, 44, 44, 103, 32, 38, 102, 47, 102, 36, 38, 63, 34, 51, 63, 59, 51];
        return bytes.map(n => String.fromCharCode(n ^ 73)).join('');
    };

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = new FormData(form);
            if (data.get('_gotcha')) return;
            data.delete('_gotcha');

            const btn = form.querySelector('button[type="submit"]');
            const original = btn.innerHTML;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> ${t('form.sending')}`;
            btn.disabled = true;

            try {
                const res = await fetch(resolveContactEndpoint(), {
                    method: 'POST', body: data,
                    headers: { 'Accept': 'application/json' }
                });
                if (!res.ok) throw new Error('Request failed');

                btn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> ${t('form.success')}`;
                btn.style.background = 'var(--green)';
                form.reset();
            } catch {
                btn.innerHTML = `<i class="fas fa-times" aria-hidden="true"></i> ${t('form.error')}`;
                btn.style.background = '#C7402E';
            }

            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.background = '';
                btn.disabled = false;
            }, 4000);
        });
    }

    /* ── Active Nav Link on Scroll ── */
    const sections = document.querySelectorAll('section[id]');
    if (sections.length && navLinks.length) {
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                if (window.scrollY >= section.offsetTop - 220) {
                    current = section.id;
                }
            });
            navLinks.forEach(link => {
                link.classList.toggle('active-link', link.getAttribute('href') === '#' + current);
            });
        }, { passive: true });
    }

    /* ── Projects toggle (Voir plus / Voir moins) ── */
    const toggleBtn = document.getElementById('toggleProjectsBtn');
    const hiddenContainer = document.getElementById('hiddenProjects');

    if (toggleBtn && hiddenContainer) {
        let isExpanded = false;
        const toggleLabel = toggleBtn.querySelector('span');
        const toggleIcon = toggleBtn.querySelector('i');

        const renderToggle = () => {
            if (toggleLabel) toggleLabel.textContent = t(isExpanded ? 'projects.less' : 'projects.more');
            if (toggleIcon) toggleIcon.className = isExpanded ? 'fas fa-arrow-up' : 'fas fa-arrow-down';
            toggleBtn.setAttribute('aria-expanded', String(isExpanded));
            toggleBtn.setAttribute('aria-label', t(isExpanded ? 'projects.less' : 'projects.more'));
        };

        toggleBtn.addEventListener('click', () => {
            isExpanded = !isExpanded;

            if (isExpanded) {
                hiddenContainer.classList.add('open');
                hiddenContainer.querySelectorAll('.proj-card').forEach((item, index) => {
                    item.style.transitionDelay = `${index * 60}ms`;
                    item.classList.add('visible');
                    setTimeout(() => { item.style.transitionDelay = ''; }, 500 + index * 60);
                });
            } else {
                hiddenContainer.classList.remove('open');
                const projectsSection = document.getElementById('projects');
                if (projectsSection && typeof projectsSection.scrollIntoView === 'function') {
                    projectsSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
            renderToggle();
        });

        renderToggle();
    }

    window.onLanguageChanged = () => {
        renderSkillsMarquee();
        if (hiddenContainer && hiddenContainer.classList.contains('open')) {
            const label = toggleBtn ? toggleBtn.querySelector('span') : null;
            if (label) label.textContent = t('projects.less');
        }
    };

    /* ── Settings (theme + language) ── */
    const settingsModal = document.getElementById('settingsModal');
    const settingsBtnEl = document.getElementById('settingsBtn');

    const syncSettingsUI = (mode, lang) => {
        if (!settingsModal) return;
        settingsModal.querySelectorAll('.seg-btn[data-theme-choice]').forEach(b => {
            const active = b.dataset.themeChoice === mode;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
        });
        settingsModal.querySelectorAll('.seg-btn[data-lang-choice]').forEach(b => {
            const active = b.dataset.langChoice === lang;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
        });
    };

    const closeSettings = () => {
        if (!settingsModal) return;
        settingsModal.classList.remove('open');
        settingsModal.setAttribute('aria-hidden', 'true');
        if (settingsBtnEl) settingsBtnEl.setAttribute('aria-expanded', 'false');
    };

    if (settingsBtnEl && settingsModal) {
        settingsBtnEl.addEventListener('click', () => {
            if (settingsModal.classList.contains('open')) {
                closeSettings();
                return;
            }
            if (burger && navMenu && navMenu.classList.contains('open')) {
                closeMobileMenu();
            }
            settingsModal.classList.add('open');
            settingsModal.setAttribute('aria-hidden', 'false');
            settingsBtnEl.setAttribute('aria-expanded', 'true');
            settingsModal.querySelector('.settings-content')?.focus();
        });

        settingsModal.querySelectorAll('.js-close-settings').forEach(el => el.addEventListener('click', closeSettings));

        settingsModal.querySelectorAll('.seg-btn[data-theme-choice]').forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.themeChoice;
                try { localStorage.setItem('rmTheme', mode); } catch (e) { /* stockage indisponible */ }
                applyTheme(mode);
                syncSettingsUI(mode, getLang());
            });
        });

        settingsModal.querySelectorAll('.seg-btn[data-lang-choice]').forEach(btn => {
            btn.addEventListener('click', () => {
                setLang(btn.dataset.langChoice);
                syncSettingsUI(getThemeMode(), getLang());
            });
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && settingsModal.classList.contains('open')) closeSettings();
        });
    }

    const schemeMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    const onSchemeChange = () => { if (getThemeMode() === 'system') applyTheme('system'); };
    if (schemeMq) {
        if (typeof schemeMq.addEventListener === 'function') schemeMq.addEventListener('change', onSchemeChange);
        else if (typeof schemeMq.addListener === 'function') schemeMq.addListener(onSchemeChange);
    }

    /* ── Init locals ── */
    applyI18n();
    applyTheme(getThemeMode());
    syncSettingsUI(getThemeMode(), getLang());
});