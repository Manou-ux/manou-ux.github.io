/* ═══════════════════════════════════════════
   RAJOSVAH MANOU — data.js
   Données des projets (rendu piloté par main.js)
   ═══════════════════════════════════════════ */

const PROJECTS = [
    {
        num: '01',
        title: 'ERP — Gestion de contrats Relia',
        type: 'Back-end & API',
        desc: 'Développement du back-end et conception d\u2019API REST sécurisées (JWT / Keycloak), migrations Flyway, notifications WebSocket et documentation OpenAPI/Swagger pour la gestion contractuelle de l\u2019ERP Relia.',
        tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Keycloak', 'Swagger / OpenAPI', 'Flyway', 'Docker'],
        image: 'assets/images/logo-relia-contrat.png',
        imageDark: 'assets/images/logo-relia-contrat-dark.png',
        alt: 'Logo Relia Contrat',
        isLogo: true,
        gallery: [],
        links: [
            { type: 'private', label: 'Code Source' }
        ],
        featured: true
    },

    {
        num: '02',
        title: 'MGO — Plateforme Transport',
        type: 'App Web',
        desc: 'Conception et développement en équipe d\u2019une plateforme web pour des agences de transport chez Relia Consulting (API REST Quarkus, ORM Panache, migrations Flyway, stockage MinIO et front-end Angular 17).',
        tags: ['Angular 17', 'TypeScript', 'Java 21', 'Quarkus', 'PostgreSQL', 'Keycloak', 'MinIO', 'Tailwind CSS'],
        image: 'assets/images/logo-mgo.png',
        imageDark: 'assets/images/logo-mgo-dark.png',
        alt: 'Logo MGO',
        isLogo: true,
        gallery: [],
        links: [
            { type: 'private', label: 'Code Source' }
        ],
        featured: true
    },

    {
        num: '03',
        title: 'ERP — Relia CRM',
        type: 'ERP / CRM',
        desc: 'Développement d\u2019un ERP de gestion de la relation client et de suivi commercial chez Relia Consulting : authentification SSO Keycloak, notifications WebSocket, exports PDF/Excel et conteneurisation Docker.',
        tags: ['Java 21', 'Spring Boot', 'Thymeleaf', 'PostgreSQL', 'Keycloak', 'WebSocket', 'Docker'],
        image: 'assets/images/logo-relia-crm.png',
        imageDark: 'assets/images/logo-relia-crm-dark.png',
        alt: 'Logo Relia CRM',
        isLogo: true,
        gallery: [],
        links: [
            { type: 'private', label: 'Code Source' }
        ],
        featured: true
    },

    {
        num: '04',
        title: 'Suivi des Dossiers du Ministère',
        type: 'App Web',
        desc: 'Application web développée pour le Ministère de l\u2019Agriculture et de l\u2019Élevage (MINAE) — Anosy, Antananarivo. Centralise le suivi des dossiers, déployée sur serveur IIS.',
        tags: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'PostgreSQL', 'IIS'],
        image: 'assets/images/MINAE.webp',
        alt: 'Application MINAE',
        galleryAlt: 'Captures d\u2019ecran MINAE',
        gallery: [
            'assets/images/minae/Admin.webp',
            'assets/images/minae/ajout-user.webp',
            'assets/images/minae/crud-user.webp',
            'assets/images/minae/dash-admin.webp',
            'assets/images/minae/dash-sat.webp',
            'assets/images/minae/dash-sgcc.webp',
            'assets/images/minae/insert-donnee-sat.webp',
            'assets/images/minae/lecture-sgcc.webp',
            'assets/images/minae/login-admin.webp',
            'assets/images/minae/minae-dashboard-2.webp',
            'assets/images/minae/minae-dashboard.webp',
            'assets/images/minae/minae-login.webp',
            'assets/images/minae/minae-recherche.webp',
            'assets/images/minae/send.webp'
        ],
        links: [
            { type: 'private', label: 'Code Source', msg: 'Code source privé (projet client).' }
        ],
        featured: false
    },

    {
        num: '05',
        title: 'DiabetesTrack',
        type: 'App Mobile',
        desc: 'Suivi du diabète : glycémie, médicaments, alimentation et visualisation graphique des données.',
        tags: ['Flutter', 'Dart', 'Hive (NoSQL)'],
        image: 'assets/images/app_icon.webp',
        alt: 'DiabetesTrack',
        galleryAlt: 'Captures d\u2019ecran DiabetesTrack',
        gallery: [
            'assets/images/diabetesTrack/img1.webp',
            'assets/images/diabetesTrack/img2.webp',
            'assets/images/diabetesTrack/img3.webp',
            'assets/images/diabetesTrack/img4.webp',
            'assets/images/diabetesTrack/img5.webp',
            'assets/images/diabetesTrack/img5-1.webp',
            'assets/images/diabetesTrack/img6.webp',
            'assets/images/diabetesTrack/img7.webp',
            'assets/images/diabetesTrack/img8.webp',
            'assets/images/diabetesTrack/img9.webp'
        ],
        links: [
            { type: 'github', label: 'Code Source', url: 'https://github.com/Manou-ux/DiabetesTrack.git' }
        ],
        featured: false
    },

    {
        num: '06',
        title: 'Gestion Scolaire EMIT',
        type: 'App Web',
        desc: 'Application académique de gestion des salles et des emplois du temps de l\u2019EMIT.',
        tags: ['C#', 'ASP.NET Core MVC'],
        image: 'assets/images/logo-emit.png',
        imageDark: 'assets/images/logo-emit-dark.png',
        alt: 'Logo EMIT',
        isLogo: true,
        gallery: [],
        links: [
            { type: 'alert', label: 'Code Source' }
        ],
        featured: false
    },

    {
        num: '07',
        title: 'FlowlessTech',
        type: 'E-commerce',
        desc: 'Site e-commerce moderne dédié à la vente de PC gamer et matériel informatique. Gestion complète des produits, panier, commandes et paiements (variante Java Spring Boot).',
        tags: ['WordPress', 'WooCommerce', 'MySQL', 'Spring Boot'],
        image: 'assets/images/flowlesstech.webp',
        alt: 'FlowlessTech',
        galleryAlt: 'Captures d\u2019ecran FlowlessTech',
        gallery: [
            'assets/images/flowlesstech/flw-dash.webp',
            'assets/images/flowlesstech/flw-dash-prod.webp',
            'assets/images/flowlesstech/boutique1.webp',
            'assets/images/flowlesstech/produit1.webp',
            'assets/images/flowlesstech/produit2.webp',
            'assets/images/flowlesstech/panier1.webp',
            'assets/images/flowlesstech/panier+promo.webp',
            'assets/images/flowlesstech/paiment.webp',
            'assets/images/flowlesstech/flw-footer.webp'
        ],
        links: [
            { type: 'alert', label: 'Code Source', msg: 'Le code source est actuellement indisponible.' }
        ],
        featured: false
    },

    {
        num: '08',
        title: 'SONATRA+ (C#)',
        type: 'Desktop C#',
        desc: 'Version desktop du projet SONATRA+ développée en C# avec interface Windows Forms et base de données SQL Server.',
        tags: ['C#', 'SQL Server', 'Visual Studio'],
        image: 'assets/images/sonatraCsharp.webp',
        alt: 'SONATRA+ C#',
        galleryAlt: 'Captures d\u2019ecran SONATRA+ C#',
        gallery: [
            'assets/images/sonatraCsharp/chargement.webp',
            'assets/images/sonatraCsharp/chauffeur.webp',
            'assets/images/sonatraCsharp/connexion.webp',
            'assets/images/sonatraCsharp/dash.webp',
            'assets/images/sonatraCsharp/reservation.webp',
            'assets/images/sonatraCsharp/stats.webp',
            'assets/images/sonatraCsharp/trajet.webp',
            'assets/images/sonatraCsharp/voiture.webp'
        ],
        links: [
            { type: 'github', label: 'Code Source', url: 'https://github.com/Manou-ux/SONATRA_PLUS-Windows-Form-CSharp.git' }
        ],
        featured: false
    },

    {
        num: '09',
        title: 'Gestion Hospitalière',
        type: 'Desktop Java',
        desc: 'Application desktop de gestion hospitalière — patients, données médicales, prescriptions et fiches médicales. Développée en Java avec NetBeans.',
        tags: ['Java SE', 'MySQL', 'NetBeans'],
        image: 'assets/images/hospitalJAVA.webp',
        alt: 'Gestion Hospitalière',
        galleryAlt: 'Captures d\u2019ecran Gestion Hospitalière',
        gallery: [
            'assets/images/hospitalJAVA/add.webp',
            'assets/images/hospitalJAVA/diag.webp',
            'assets/images/hospitalJAVA/facts.webp',
            'assets/images/hospitalJAVA/fiche1.webp',
            'assets/images/hospitalJAVA/fiche2.webp',
            'assets/images/hospitalJAVA/liste.webp',
            'assets/images/hospitalJAVA/login.webp',
            'assets/images/hospitalJAVA/maj.webp',
            'assets/images/hospitalJAVA/menu.webp',
            'assets/images/hospitalJAVA/stat-sang.webp',
            'assets/images/hospitalJAVA/stat-sex.webp'
        ],
        links: [
            { type: 'github', label: 'Code Source', url: 'https://github.com/Manou-ux/Hospital-Management-System.git' }
        ],
        featured: false
    },

    {
        num: '10',
        title: 'Excellente maîtrise du hardware',
        type: 'Matériel',
        desc: 'Assemblage complet de PC, diagnostic matériel, maintenance préventive/corrective et optimisation des performances (overclocking / undervolting).',
        tags: ['Assemblage', 'Diagnostic', 'Overclocking', 'Undervolting'],
        image: 'assets/images/autres/pc1.webp',
        alt: 'Assemblage et diagnostic matériel',
        galleryAlt: 'Photos matériel informatique',
        gallery: [
            'assets/images/autres/pc1.webp',
            'assets/images/autres/pc2.webp',
            'assets/images/autres/pc4.webp',
            'assets/images/autres/pc5.webp',
            'assets/images/autres/pc6.webp'
        ],
        links: [
            { type: 'contact', label: 'Me contacter' }
        ],
        featured: false
    }
];

const SITE = {
    name: 'Rajosvah Manou',
    role: 'Développeur & Technicien Informatique',
    email: 'rajosvahmanou@gmail.com',
    phone: '+261388338001',
    city: 'Ilanivato, Antananarivo · Madagascar & Remote',
    url: 'https://rajosvah-Portfolio.vercel.app',
    github: 'https://github.com/Manou-ux',
    linkedin: 'https://linkedin.com/in/manou-rajosvah-ba5448390'
};
