/* ═══════════════════════════════════════════
   RAJOSVAH MANOU — i18n.js
   Traductions FR / EN + paramètres (thème, langue)
   ═══════════════════════════════════════════ */

'use strict';

const I18N = {
    fr: {
        /* meta */
        'meta.title': 'Rajosvah Manou — Dev',
        'meta.desc': 'Portfolio de Rajosvah Manou, développeur et technicien informatique à Antananarivo (Madagascar) : projets web, desktop, mobile, compétences et contact.',

        /* nav */
        'nav.home': 'Accueil',
        'nav.about': 'À propos',
        'nav.skills': 'Compétences',
        'nav.projects': 'Projets',
        'nav.exp': 'Parcours',
        'nav.contact': 'Contact',
        'nav.settings': 'Paramètres',

        /* hero */
        'hero.label': 'Développeur & Technicien Informatique',
        'hero.sub': 'Je transforme des idées en réalités digitales — du frontend au backend, du code au composant.',
        'hero.view': 'Voir mes projets',
        'hero.contact': 'Me contacter',
        'hero.stat1': "ans d'expérience",
        'hero.stat2': 'projets livrés',
        'hero.stat3': 'Informatique - EMIT',
        'hero.scroll': 'scroll',

        /* about */
        'tag.about': 'À propos',
        'about.h2': 'Qui suis-je<em>?</em>',
        'about.lead': 'Je suis <strong>RAJOSVAH Manohisoa Hasimandimby</strong>, titulaire d’une Licence en Informatique (parcours DA2I) et étudiant en 1ʳᵉ année de Master (M1) en Informatique à l’EMIT, Université de Fianarantsoa.',
        'about.p1': 'Chaque projet est une nouvelle aventure où j’explore des solutions innovantes pour répondre aux défis technologiques d’aujourd’hui. Je valorise la précision, qu’il s’agisse d’architecture logicielle, de performance système ou de stabilité matérielle.',
        'about.dl': 'Télécharger mon CV',

        /* skills */
        'tag.skills': 'Expertise',
        'skills.h2': 'Expertise <em>Technique</em>',
        'skills.hint': 'Technologies, outils et savoir-faire — glissez pour défiler ou cliquez sur un groupe pour figer.',
        'skills.marquee.aria': 'Compétences par groupe',
        'skills.dots.aria': 'Groupes de compétences',
        'skills.g1': 'Langages',
        'skills.g2': 'Frameworks et bibliothèques',
        'skills.g3': 'Bases de données et sécurité',
        'skills.g4': 'Outils et méthodes',
        'skills.g5': 'Systèmes, matériel et réseau',
        'skills.item.maint': 'Maintenance et assemblage des composants',
        'skills.item.diag': 'Diagnostic',
        'skills.item.perf': 'Optimisation des performances',
        'skills.item.netadmin': 'Administration réseau',

        /* projects */
        'tag.projects': 'Réalisations',
        'projects.h2': 'Mes <em>Projets</em>',
        'projects.sub': 'Mes projets témoignent de ma maîtrise de technologies variées et de ma capacité à m’adapter à différents environnements.',
        'projects.more': 'Voir plus',
        'projects.less': 'Voir moins',
        'btn.view': 'Voir',
        'btn.source': 'Code Source',
        'btn.private': 'Privé',
        'btn.contact': 'Me contacter',
        'alert.unavailable': 'Le code source est actuellement indisponible.',
        'alert.private': 'Code source privé (projet client).',
        'proj.01.title': 'ERP — Gestion de contrats Relia',
        'proj.01.type': 'Back-end & API',
        'proj.01.desc': 'Développement du back-end et conception d’API REST sécurisées (JWT / Keycloak), migrations Flyway, notifications WebSocket et documentation OpenAPI/Swagger pour la gestion contractuelle de l’ERP Relia.',
        'proj.02.title': 'MGO — Plateforme Transport',
        'proj.02.type': 'App Web',
        'proj.02.desc': 'Conception et développement en équipe d’une plateforme web pour des agences de transport chez Relia Consulting (API REST Quarkus, ORM Panache, migrations Flyway, stockage MinIO et front-end Angular 17).',
        'proj.03.title': 'ERP — Relia CRM',
        'proj.03.type': 'ERP / CRM',
        'proj.03.desc': 'Développement d’un ERP de gestion de la relation client et de suivi commercial chez Relia Consulting : authentification SSO Keycloak, notifications WebSocket, exports PDF/Excel et conteneurisation Docker.',
        'proj.04.title': 'Suivi des Dossiers du Ministère',
        'proj.04.type': 'App Web',
        'proj.04.desc': 'Application web développée pour le Ministère de l’Agriculture et de l’Élevage (MINAE) — Anosy, Antananarivo. Centralise le suivi des dossiers, déployée sur serveur IIS.',
        'proj.05.title': 'DiabetesTrack',
        'proj.05.type': 'App Mobile',
        'proj.05.desc': 'Suivi du diabète : glycémie, médicaments, alimentation et visualisation graphique des données.',
        'proj.06.title': 'Gestion Scolaire EMIT',
        'proj.06.type': 'App Web',
        'proj.06.desc': 'Application académique de gestion des salles et des emplois du temps de l’EMIT.',
        'proj.07.title': 'FlowlessTech',
        'proj.07.type': 'E-commerce',
        'proj.07.desc': 'Site e-commerce moderne dédié à la vente de PC gamer et matériel informatique. Gestion complète des produits, panier, commandes et paiements (variante Java Spring Boot).',
        'proj.08.title': 'SONATRA+ (C#)',
        'proj.08.type': 'Desktop C#',
        'proj.08.desc': 'Version desktop du projet SONATRA+ développée en C# avec interface Windows Forms et base de données SQL Server.',
        'proj.09.title': 'Gestion Hospitalière',
        'proj.09.type': 'Desktop Java',
        'proj.09.desc': 'Application desktop de gestion hospitalière — patients, données médicales, prescriptions et fiches médicales. Développée en Java avec NetBeans.',
        'proj.10.title': 'Excellente maîtrise du hardware',
        'proj.10.type': 'Matériel',
        'proj.10.desc': 'Assemblage complet de PC, diagnostic matériel, maintenance préventive/corrective et optimisation des performances (overclocking / undervolting).',

        /* experience */
        'tag.exp': 'Parcours',
        'exp.h2': 'Expérience & <em>Formation</em>',
        'exp.col.work': 'Expériences',
        'exp.col.edu': 'Formation',
        'exp.work1.t': 'Développeur back-end & API — Relia Consulting',
        'exp.work1.p': 'Antananarivo · Gestion de contrats (ERP Relia) : développement du back-end et conception d’API REST (Java 21, Spring Boot, PostgreSQL, Flyway, Keycloak OAuth2/JWT, WebSocket, OpenAPI/Swagger, Docker).',
        'exp.work2.t': 'Développeur Full Stack — Relia Consulting',
        'exp.work2.loc': 'Antananarivo',
        'exp.work2.mgo': '<strong>MGO :</strong> Conception et développement en équipe d’une plateforme web pour des agences de transport (Angular 17, TypeScript, Tailwind CSS, Java 21, Quarkus, PostgreSQL, Keycloak, MinIO).',
        'exp.work2.crm': '<strong>Relia CRM :</strong> Développement d’un ERP de gestion de la relation client et de suivi commercial (Java 21, Spring Boot, Thymeleaf, PostgreSQL, Keycloak OAuth2/SSO, WebSocket, exports PDF/Excel, Docker).',
        'exp.work3.t': 'Développeur Web Full Stack & Support Admin — MINAE',
        'exp.work3.p': 'Stage au Ministère de l’Agriculture et de l’Élevage (Antananarivo) : application web de suivi des dossiers déployée sur IIS (Laravel, PHP, Blade, Tailwind CSS, PostgreSQL) et Secrétaire de la DRH (p.i.).',
        'exp.work4.t': 'Technicien informatique indépendant',
        'exp.work4.p': 'Maintenance, diagnostic, assemblage PC, optimisation des performances (overclocking / undervolting) et résolution de problèmes matériels et logiciels complexes.',
        'exp.badge.today': "Aujourd'hui",
        'exp.badge.inprogress': 'En cours',
        'exp.edu1.t': 'M1 — Master Informatique',
        'exp.edu1.p': 'EMIT, Université de Fianarantsoa. Master 1 en Informatique : approfondissement en génie logiciel, architectures avancées, recherche et projets de spécialisation.',
        'exp.badge.done': 'Validée',
        'exp.edu2.t': 'L3 — Licence Informatique',
        'exp.edu2.p': 'EMIT, Université de Fianarantsoa. Obtention du diplôme de Licence en Informatique, parcours Développement d’Applications Internet et Intranet (DA2I).',
        'exp.badge.done2': 'Validée',
        'exp.edu3.t': 'L2 — Licence Informatique',
        'exp.edu3.p': 'EMIT, Université de Fianarantsoa. Algorithmique avancée, bases de données relationnelles, architectures client-serveur.',
        'exp.badge.got': 'Obtenu',
        'exp.edu4.t': 'L1 — Licence Informatique',
        'exp.edu4.p': 'EMIT, Université de Fianarantsoa. Bases fondamentales : algorithmique, programmation structurée, architecture des ordinateurs.',
        'exp.edu5.t': 'Baccalauréat Scientifique (Série S)',
        'exp.edu5.p': 'Lycée Moderne Ampefiloha (LMA), Antananarivo. Base matière : mathématiques et sciences physiques.',

        /* contact */
        'tag.contact': 'Contact',
        'contact.h2': 'Travaillons <em>Ensemble</em>',
        'contact.intro': 'Disponible pour des missions freelance, des collaborations ou un poste à temps plein. N’hésitez pas à me contacter !',
        'contact.email': 'Email',
        'contact.phone': 'Téléphone & WhatsApp',
        'contact.loc': 'Localisation',
        'form.name': 'Nom complet',
        'form.namePh': 'Votre nom et prénom',
        'form.email': 'Email',
        'form.emailPh': 'votre.email@exemple.com',
        'form.message': 'Message',
        'form.messagePh': 'Décrivez votre projet, vos besoins et vos attentes...',
        'form.send': 'Envoyer',
        'form.sending': 'Envoi en cours...',
        'form.success': 'Message envoyé !',
        'form.error': 'Erreur, réessayez',

        /* footer */
        'footer.tagline': 'Créateur d’expériences digitales — du code au composant.',
        'footer.copy': '© 2026 — rajosvahmanou@gmail.com · Tous droits réservés.',

        /* gallery */
        'gallery.aria': 'Captures d’écran de l’application',
        'gallery.close': 'Fermer la galerie',
        'gallery.h2': 'Captures d’écran',
        'gallery.hint': '— cliquez pour voir',
        'gallery.thumbFallback': 'Capture d’écran',

        /* preview */
        'preview.aria': 'Aperçu image en grand',
        'preview.fsOn': 'Activer le plein écran',
        'preview.fsOff': 'Quitter le plein écran',
        'preview.close': 'Fermer l’aperçu',
        'preview.prev': 'Image précédente',
        'preview.next': 'Image suivante',
        'preview.alt': 'Capture d’écran en très grand',

        /* settings */
        'settings.aria': 'Paramètres',
        'settings.close': 'Fermer',
        'settings.title': 'Paramètres',
        'settings.mode': "Mode d'affichage",
        'settings.mode.aria': "Mode d'affichage",
        'settings.light': 'Clair',
        'settings.dark': 'Sombre',
        'settings.system': 'Système',
        'settings.lang': 'Langue',
        'settings.lang.aria': 'Langue',
        'lang.fr': 'Français',
        'lang.en': 'English'
    },

    en: {
        /* meta */
        'meta.title': 'Rajosvah Manou — Developer',
        'meta.desc': 'Portfolio of Rajosvah Manou, developer and IT technician in Antananarivo (Madagascar): web, desktop and mobile projects, skills and contact.',

        /* nav */
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.exp': 'Journey',
        'nav.contact': 'Contact',
        'nav.settings': 'Settings',

        /* hero */
        'hero.label': 'Developer & IT Technician',
        'hero.sub': 'I turn ideas into digital realities — from frontend to backend, from code to component.',
        'hero.view': 'View my projects',
        'hero.contact': 'Contact me',
        'hero.stat1': 'years of experience',
        'hero.stat2': 'projects delivered',
        'hero.stat3': 'Computer Science - EMIT',
        'hero.scroll': 'scroll',

        /* about */
        'tag.about': 'About',
        'about.h2': 'Who I am<em>?</em>',
        'about.lead': 'I am <strong>RAJOSVAH Manohisoa Hasimandimby</strong>, holding a Bachelor’s degree in Computer Science (DA2I track) and currently a 1st-year Master’s (M1) student in Computer Science at EMIT, University of Fianarantsoa.',
        'about.p1': 'Every project is a new adventure where I explore innovative solutions to today’s technological challenges. I value precision, whether in software architecture, system performance or hardware stability.',
        'about.dl': 'Download my CV',

        /* skills */
        'tag.skills': 'Expertise',
        'skills.h2': 'Technical <em>Expertise</em>',
        'skills.hint': 'Technologies, tools & expertise — swipe or drag to browse, click a group to pause.',
        'skills.marquee.aria': 'Skills by group',
        'skills.dots.aria': 'Skill groups',
        'skills.g1': 'Languages',
        'skills.g2': 'Frameworks & Libraries',
        'skills.g3': 'Databases & Security',
        'skills.g4': 'Tools & Methods',
        'skills.g5': 'Systems, Hardware & Network',
        'skills.item.maint': 'Hardware assembly & maintenance',
        'skills.item.diag': 'Diagnostics',
        'skills.item.perf': 'Performance optimization',
        'skills.item.netadmin': 'Network administration',

        /* projects */
        'tag.projects': 'Work',
        'projects.h2': 'My <em>Projects</em>',
        'projects.sub': 'My projects reflect my command of a wide range of technologies and my ability to adapt to different environments.',
        'projects.more': 'Show more',
        'projects.less': 'Show less',
        'btn.view': 'View',
        'btn.source': 'Source Code',
        'btn.private': 'Private',
        'btn.contact': 'Contact me',
        'alert.unavailable': 'The source code is currently unavailable.',
        'alert.private': 'Private source code (client project).',
        'proj.01.title': 'ERP — Relia Contract Management',
        'proj.01.type': 'Back-end & API',
        'proj.01.desc': 'Back-end development and secure REST API design (JWT / Keycloak), Flyway migrations, WebSocket notifications, and OpenAPI/Swagger documentation for Relia ERP contract management.',
        'proj.02.title': 'MGO — Transport Platform',
        'proj.02.type': 'Web App',
        'proj.02.desc': 'Team design and development of a web platform for transport agencies at Relia Consulting (Quarkus REST API, Panache ORM, Flyway migrations, MinIO storage, and Angular 17 front-end).',
        'proj.03.title': 'ERP — Relia CRM',
        'proj.03.type': 'ERP / CRM',
        'proj.03.desc': 'Development of a CRM and commercial tracking ERP at Relia Consulting: Keycloak SSO authentication, WebSocket notifications, PDF/Excel exports, and Docker containerization.',
        'proj.04.title': 'Ministry Case Tracking',
        'proj.04.type': 'Web App',
        'proj.04.desc': 'Web application built for the Ministry of Agriculture and Livestock (MINAE) — Anosy, Antananarivo. Centralizes case tracking, deployed on an IIS server.',
        'proj.05.title': 'DiabetesTrack',
        'proj.05.type': 'Mobile App',
        'proj.05.desc': 'Diabetes tracking: blood sugar, medication, diet and data visualization charts.',
        'proj.06.title': 'EMIT School Management',
        'proj.06.type': 'Web App',
        'proj.06.desc': 'Academic web application for managing classrooms and timetables at EMIT.',
        'proj.07.title': 'FlowlessTech',
        'proj.07.type': 'E-commerce',
        'proj.07.desc': 'Modern e-commerce site dedicated to gaming PCs and computer hardware. Complete product, cart, order and payment management (Java Spring Boot variant).',
        'proj.08.title': 'SONATRA+ (C#)',
        'proj.08.type': 'C# Desktop',
        'proj.08.desc': 'Desktop version of the SONATRA+ project built in C# with a Windows Forms interface and a SQL Server database.',
        'proj.09.title': 'Hospital Management',
        'proj.09.type': 'Java Desktop',
        'proj.09.desc': 'Desktop hospital management application — patients, medical data, prescriptions and medical records. Built in Java with NetBeans.',
        'proj.10.title': 'Advanced Hardware Expertise',
        'proj.10.type': 'Hardware',
        'proj.10.desc': 'Full PC assembly, hardware diagnostics, preventive/corrective maintenance and performance optimization (overclocking / undervolting).',

        /* experience */
        'tag.exp': 'Journey',
        'exp.h2': 'Experience & <em>Education</em>',
        'exp.col.work': 'Experience',
        'exp.col.edu': 'Education',
        'exp.work1.t': 'Back-end & API Developer — Relia Consulting',
        'exp.work1.p': 'Antananarivo · Contract management (ERP Relia): back-end development and REST API design (Java 21, Spring Boot, PostgreSQL, Flyway, Keycloak OAuth2/JWT, WebSocket, OpenAPI/Swagger, Docker).',
        'exp.work2.t': 'Full Stack Developer — Relia Consulting',
        'exp.work2.loc': 'Antananarivo',
        'exp.work2.mgo': '<strong>MGO:</strong> Team design and development of a web platform for transport agencies (Angular 17, TypeScript, Tailwind CSS, Java 21, Quarkus, PostgreSQL, Keycloak, MinIO).',
        'exp.work2.crm': '<strong>Relia CRM:</strong> Development of a customer relationship management and commercial tracking ERP (Java 21, Spring Boot, Thymeleaf, PostgreSQL, Keycloak OAuth2/SSO, WebSocket, PDF/Excel exports, Docker).',
        'exp.work3.t': 'Full Stack Web Developer & Admin Support — MINAE',
        'exp.work3.p': 'Internship at the Ministry of Agriculture and Livestock (Antananarivo): case-tracking web app deployed on IIS (Laravel, PHP, Blade, Tailwind CSS, PostgreSQL), plus acting HRM Secretary.',
        'exp.work4.t': 'Independent IT Technician',
        'exp.work4.p': 'Maintenance, diagnostics, PC assembly, performance tuning (overclocking / undervolting) and troubleshooting complex hardware and software issues.',
        'exp.badge.today': 'Present',
        'exp.badge.inprogress': 'In progress',
        'exp.edu1.t': 'Master’s (1st year) — Computer Science',
        'exp.edu1.p': 'EMIT, University of Fianarantsoa. Master’s (1st year) in Computer Science: advanced software engineering, distributed architectures, research and specialization projects.',
        'exp.badge.done': 'Completed',
        'exp.edu2.t': 'Bachelor (3rd year) — Computer Science',
        'exp.edu2.p': 'EMIT, University of Fianarantsoa. Earned Bachelor’s degree in Computer Science, Internet & Intranet Application Development (DA2I) track.',
        'exp.badge.done2': 'Completed',
        'exp.edu3.t': 'Bachelor (2nd year) — Computer Science',
        'exp.edu3.p': 'EMIT, University of Fianarantsoa. Advanced algorithms, relational databases, client-server architectures.',
        'exp.badge.got': 'Obtained',
        'exp.edu4.t': 'Bachelor (1st year) — Computer Science',
        'exp.edu4.p': 'EMIT, University of Fianarantsoa. Core foundations: algorithms, structured programming, computer architecture.',
        'exp.edu5.t': 'Scientific Baccalaureate (Science track)',
        'exp.edu5.p': 'Lycée Moderne Ampefiloha (LMA), Antananarivo. Core subjects: mathematics and physical sciences.',

        /* contact */
        'tag.contact': 'Contact',
        'contact.h2': 'Let’s work <em>together</em>',
        'contact.intro': 'Available for freelance missions, collaborations or a full-time position. Feel free to reach out!',
        'contact.email': 'Email',
        'contact.phone': 'Phone & WhatsApp',
        'contact.loc': 'Location',
        'form.name': 'Full name',
        'form.namePh': 'Your first and last name',
        'form.email': 'Email',
        'form.emailPh': 'your.email@example.com',
        'form.message': 'Message',
        'form.messagePh': 'Describe your project, your needs and expectations...',
        'form.send': 'Send',
        'form.sending': 'Sending...',
        'form.success': 'Message sent!',
        'form.error': 'Error, try again',

        /* footer */
        'footer.tagline': 'Creator of digital experiences — from code to component.',
        'footer.copy': '© 2026 — rajosvahmanou@gmail.com · All rights reserved.',

        /* gallery */
        'gallery.aria': 'Application screenshots',
        'gallery.close': 'Close gallery',
        'gallery.h2': 'Screenshots',
        'gallery.hint': '— click to view',
        'gallery.thumbFallback': 'Screenshot',

        /* preview */
        'preview.aria': 'Large image preview',
        'preview.fsOn': 'Enable fullscreen',
        'preview.fsOff': 'Exit fullscreen',
        'preview.close': 'Close preview',
        'preview.prev': 'Previous image',
        'preview.next': 'Next image',
        'preview.alt': 'Large screenshot',

        /* settings */
        'settings.aria': 'Settings',
        'settings.close': 'Close',
        'settings.title': 'Settings',
        'settings.mode': 'Display mode',
        'settings.mode.aria': 'Display mode',
        'settings.light': 'Light',
        'settings.dark': 'Dark',
        'settings.system': 'System',
        'settings.lang': 'Language',
        'settings.lang.aria': 'Language',
        'lang.fr': 'Français',
        'lang.en': 'English'
    }
};

let currentLang = 'fr';

function getLang() {
    return currentLang;
}

function t(key) {
    const dict = I18N[currentLang] || I18N.fr;
    return key in dict ? dict[key] : key;
}

function setLang(lang) {
    currentLang = I18N[lang] ? lang : 'fr';
    try { localStorage.setItem('rmLang', currentLang); } catch (e) { /* privé/stockage indisponible */ }
    applyI18n();
}

function applyI18n() {
    document.documentElement.setAttribute('lang', currentLang);
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = t(el.dataset.i18n);
        if (el.textContent !== value) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.setAttribute('placeholder', t(el.dataset.i18nPh));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        el.setAttribute('alt', t(el.dataset.i18nAlt));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.setAttribute('title', t(el.dataset.i18nTitle));
    });

    if (window.onLanguageChanged) window.onLanguageChanged(currentLang);
}

function getThemeMode() {
    try {
        const stored = localStorage.getItem('rmTheme');
        return ['light', 'dark', 'system'].includes(stored) ? stored : 'system';
    } catch (e) { return 'system'; }
}

function resolveTheme(mode) {
    if (mode === 'system') {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return mode;
}

function applyTheme(mode) {
    const theme = resolveTheme(mode);
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0E1410' : '#F6F4EF');
    if (window.onThemeChanged) window.onThemeChanged(theme, mode);
}

(function initFromStorage() {
    try {
        const lang = localStorage.getItem('rmLang');
        if (I18N[lang]) currentLang = lang;
    } catch (e) { /* stockage indisponible */ }
})();