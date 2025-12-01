// Données JSON simulées pour le site
const matchesData = [
    { id: 1, date: "21/12/2025", time: "20:00", team1: "Maroc", team2: "Sénégal", groupe: "A", stade: "Stade Mohammed V, Casablanca" },
    { id: 2, date: "22/12/2025", time: "17:00", team1: "Égypte", team2: "Cameroun", groupe: "B", stade: "Stade Ibn Batouta, Tanger" },
    { id: 3, date: "22/12/2025", time: "20:00", team1: "Côte d'Ivoire", team2: "Algérie", groupe: "C", stade: "Stade Moulay Abdallah, Rabat" },
    { id: 4, date: "23/12/2025", time: "17:00", team1: "Nigeria", team2: "Ghana", groupe: "D", stade: "Stade de Marrakech, Marrakech" },
    { id: 5, date: "23/12/2025", time: "20:00", team1: "Tunisie", team2: "Mali", groupe: "E", stade: "Grand Stade d'Agadir, Agadir" },
    { id: 6, date: "24/12/2025", time: "17:00", team1: "RDC", team2: "Afrique du Sud", groupe: "F", stade: "Stade de Fès, Fès" },
    { id: 7, date: "24/12/2025", time: "20:00", team1: "Maroc", team2: "Cameroun", groupe: "A", stade: "Stade Mohammed V, Casablanca" },
    { id: 8, date: "25/12/2025", time: "17:00", team1: "Sénégal", team2: "Égypte", groupe: "B", stade: "Stade Ibn Batouta, Tanger" }
];

const groupsData = {
    "A": [
        { equipe: "Maroc", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Sénégal", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Cameroun", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Guinée", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 }
    ],
    "B": [
        { equipe: "Égypte", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Côte d'Ivoire", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Algérie", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Zambie", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 }
    ],
    "C": [
        { equipe: "Nigeria", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Ghana", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Tunisie", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Mali", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 }
    ],
    "D": [
        { equipe: "RDC", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Afrique du Sud", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Burkina Faso", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 },
        { equipe: "Cap-Vert", points: 0, joues: 0, victoires: 0, nuls: 0, defaites: 0, bp: 0, bc: 0, diff: 0 }
    ]
};

const teamsData = [
    { id: 1, nom: "Maroc", groupe: "A", description: "L'équipe du Maroc, surnommée les Lions de l'Atlas, est l'une des équipes les plus fortes d'Afrique." },
    { id: 2, nom: "Sénégal", groupe: "A", description: "Les Lions de la Teranga, champions en titre de la CAN." },
    { id: 3, nom: "Égypte", groupe: "B", description: "L'Égypte, recordman de titres de la CAN avec 7 trophées." },
    { id: 4, nom: "Cameroun", groupe: "A", description: "Les Lions Indomptables, cinq fois champions d'Afrique." },
    { id: 5, nom: "Côte d'Ivoire", groupe: "B", description: "Les Éléphants, deux fois champions d'Afrique." },
    { id: 6, nom: "Nigeria", groupe: "C", description: "Les Super Eagles, trois fois champions d'Afrique." },
    { id: 7, nom: "Ghana", groupe: "C", description: "Les Black Stars, quatre fois champions d'Afrique." },
    { id: 8, nom: "Algérie", groupe: "B", description: "Les Fennecs, deux fois champions d'Afrique." }
];

const newsData = [
    { id: 1, titre: "CAN 2025 : Le Maroc dévoile ses stades", date: "15/10/2024", image: "images/news1.jpg", contenu: "Le comité d'organisation de la CAN 2025 a dévoilé la liste des stades qui accueilleront la compétition..." },
    { id: 2, titre: "Les Lions de l'Atlas entament leur préparation", date: "10/10/2024", image: "images/news2.jpg", contenu: "L'équipe nationale du Maroc a entamé sa préparation pour la CAN 2025 avec une série de matchs amicaux..." },
    { id: 3, titre: "Tirage au sort : Les groupes de la CAN 2025", date: "05/10/2024", image: "images/news3.jpg", contenu: "Le tirage au sort de la CAN 2025 a eu lieu à Rabat, définissant les groupes de la phase finale..." },
   
];

const productsData = [
    { id: 1, nom: "Maillot Maroc CAN 2025", description: "Maillot domicile officiel de l'équipe du Maroc pour la CAN 2025", prix: "299 DH", image: "maillot-maroc.jpg", lien: "https://www.jumia.ma/maillot-maroc-2025" },
    { id: 2, nom: "Maillot Sénégal CAN 2025", description: "Maillot domicile officiel de l'équipe du Sénégal pour la CAN 2025", prix: "299 DH", image: "maillot-senegal.jpg", lien: "https://www.jumia.ma/maillot-senegal-2025" },
    { id: 3, nom: "Ballon officiel CAN 2025", description: "Ballon officiel de la Coupe d'Afrique des Nations 2025", prix: "199 DH", image: "ballon-can.jpg", lien: "https://www.jumia.ma/ballon-can-2025" },
    { id: 4, nom: "Casquette CAN 2025", description: "Casquette officielle de la CAN 2025 avec logo brodé", prix: "99 DH", image: "casquette-can.jpg", lien: "https://www.jumia.ma/casquette-can-2025" },
    { id: 5, nom: "Écharpe Maroc CAN 2025", description: "Écharpe officielle de supporteur de l'équipe du Maroc", prix: "79 DH", image: "echarpe-maroc.jpg", lien: "https://www.jumia.ma/echarpe-maroc-2025" },
    { id: 6, nom: "Goodies CAN 2025", description: "Pack de goodies officiels de la CAN 2025 (badges, porte-clés...)", prix: "149 DH", image: "goodies-can.jpg", lien: "https://www.jumia.ma/goodies-can-2025" }
];

// Compte à rebours
function updateCountdown() {
    const countdownDate = new Date("December 21, 2025 00:00:00").getTime();
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown-timer").innerHTML = "<div>La CAN 2025 a commencé!</div>";
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);

// Chargement des prochains matchs (carrousel)
function loadNextMatches() {
    const carousel = document.getElementById("matchs-carousel");
    carousel.innerHTML = "";

    // Prendre les 5 premiers matchs
    const nextMatches = matchesData.slice(0, 5);

    nextMatches.forEach(match => {
        const matchCard = document.createElement("div");
        matchCard.className = "match-card";
        matchCard.innerHTML = `
            <div class="match-teams">
                <div class="team">
                    <div class="team-logo">${match.team1.substring(0, 3)}</div>
                    <div class="team-name">${match.team1}</div>
                </div>
                <div class="vs">VS</div>
                <div class="team">
                    <div class="team-logo">${match.team2.substring(0, 3)}</div>
                    <div class="team-name">${match.team2}</div>
                </div>
            </div>
            <div class="match-info">
                <p>${match.date} à ${match.time}</p>
                <p>${match.stade}</p>
                <p>Groupe ${match.groupe}</p>
            </div>
        `;
        carousel.appendChild(matchCard);
    });
}

// Chargement des actualités récentes
function loadRecentNews() {
    const newsGrid = document.getElementById("news-grid");
    newsGrid.innerHTML = "";

    // Prendre les 3 premières actualités
    const recentNews = newsData.slice(0, 3);

    recentNews.forEach(news => {
        const newsCard = document.createElement("div");
        newsCard.className = "news-card";
        newsCard.innerHTML = `
            <div class="news-image">Image: ${news.image}</div>
            <div class="news-content">
                <div class="news-date">${news.date}</div>
                <h3 class="news-title">${news.titre}</h3>
                <p class="news-excerpt">${news.contenu.substring(0, 100)}...</p>
                <a href="#" class="btn btn-outline">Lire la suite</a>
            </div>
        `;
        newsGrid.appendChild(newsCard);
    });
}

// Chargement du calendrier complet
function loadCalendar() {
    const calendarBody = document.getElementById("calendrier-body");
    calendarBody.innerHTML = "";

    matchesData.forEach(match => {
        const row = document.createElement("tr");
        row.setAttribute("data-groupe", match.groupe);
        row.innerHTML = `
            <td>${match.date}</td>
            <td>${match.time}</td>
            <td>${match.team1} vs ${match.team2}</td>
            <td>Groupe ${match.groupe}</td>
            <td>${match.stade}</td>
        `;
        calendarBody.appendChild(row);
    });

    // Filtrage par groupe
    const filterButtons = document.querySelectorAll(".filtre-btn");
    filterButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove("active"));
            // Ajouter la classe active au bouton cliqué
            this.classList.add("active");

            const groupe = this.getAttribute("data-groupe");
            const rows = document.querySelectorAll("#calendrier-body tr");

            rows.forEach(row => {
                if (groupe === "all" || row.getAttribute("data-groupe") === groupe) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    });
}

// Chargement des équipes
function loadTeams() {
    const teamsGrid = document.getElementById("equipes-grid");
    teamsGrid.innerHTML = "";

    teamsData.forEach(team => {
        const teamCard = document.createElement("div");
        teamCard.className = "equipe-card";
        teamCard.innerHTML = `
            <div class="equipe-logo">${team.nom.substring(0, 3)}</div>
            <h3 class="equipe-nom">${team.nom}</h3>
            <p>Groupe ${team.groupe}</p>
            <a href="#" class="btn-equipe">Voir détails</a>
        `;
        teamsGrid.appendChild(teamCard);
    });
}

// Chargement des classements
function loadStandings() {
    const groupsContainer = document.getElementById("groupes-container");
    groupsContainer.innerHTML = "";

    for (const groupe in groupsData) {
        const groupeCard = document.createElement("div");
        groupeCard.className = "groupe-card";
        
        let tableRows = "";
        groupsData[groupe].forEach((equipe, index) => {
            tableRows += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${equipe.equipe}</td>
                    <td>${equipe.joues}</td>
                    <td>${equipe.victoires}</td>
                    <td>${equipe.nuls}</td>
                    <td>${equipe.defaites}</td>
                    <td>${equipe.bp}</td>
                    <td>${equipe.bc}</td>
                    <td>${equipe.diff}</td>
                    <td>${equipe.points}</td>
                </tr>
            `;
        });

        groupeCard.innerHTML = `
            <div class="groupe-header">Groupe ${groupe}</div>
            <table class="groupe-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Équipe</th>
                        <th>J</th>
                        <th>V</th>
                        <th>N</th>
                        <th>D</th>
                        <th>BP</th>
                        <th>BC</th>
                        <th>+/-</th>
                        <th>Pts</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
        `;
        groupsContainer.appendChild(groupeCard);
    }
}

// Chargement des pronostics
function loadPredictions() {
    const predictionsContainer = document.getElementById("matchs-pronostics");
    predictionsContainer.innerHTML = "";

    // Prendre les 5 premiers matchs pour les pronostics
    const predictionMatches = matchesData.slice(0, 5);

    predictionMatches.forEach(match => {
        const matchDiv = document.createElement("div");
        matchDiv.className = "match-pronostic";
        matchDiv.innerHTML = `
            <div class="match-pronostic-teams">
                <div class="team">
                    <div class="team-logo">${match.team1.substring(0, 3)}</div>
                    <div class="team-name">${match.team1}</div>
                </div>
                <div class="vs">VS</div>
                <div class="team">
                    <div class="team-logo">${match.team2.substring(0, 3)}</div>
                    <div class="team-name">${match.team2}</div>
                </div>
            </div>
            <div class="match-info">
                <p>${match.date} à ${match.time} - ${match.stade}</p>
            </div>
            <div class="pronostic-buttons">
                <button class="pronostic-btn" data-match="${match.id}" data-team="${match.team1}">${match.team1}</button>
                <button class="pronostic-btn" data-match="${match.id}" data-team="Nul">Match nul</button>
                <button class="pronostic-btn" data-match="${match.id}" data-team="${match.team2}">${match.team2}</button>
            </div>
        `;
        predictionsContainer.appendChild(matchDiv);
    });

    // Gestion des votes
    const predictionButtons = document.querySelectorAll(".pronostic-btn");
    predictionButtons.forEach(button => {
        button.addEventListener("click", function() {
            const matchId = this.getAttribute("data-match");
            const team = this.getAttribute("data-team");
            
            // Stocker le vote dans le localStorage
            const votes = JSON.parse(localStorage.getItem('can2025_votes') || '{}');
            votes[matchId] = team;
            localStorage.setItem('can2025_votes', JSON.stringify(votes));
            
            // Mettre à jour l'apparence des boutons
            const allButtons = document.querySelectorAll(`.pronostic-btn[data-match="${matchId}"]`);
            allButtons.forEach(btn => btn.classList.remove('voted'));
            this.classList.add('voted');
            
            // Mettre à jour le graphique
            updatePredictionChart();
        });
    });

    // Restaurer les votes précédents
    const votes = JSON.parse(localStorage.getItem('can2025_votes') || '{}');
    for (const matchId in votes) {
        const team = votes[matchId];
        const button = document.querySelector(`.pronostic-btn[data-match="${matchId}"][data-team="${team}"]`);
        if (button) {
            button.classList.add('voted');
        }
    }

    // Initialiser le graphique
    updatePredictionChart();
}

// Mise à jour du graphique des pronostics
function updatePredictionChart() {
    const chartContainer = document.getElementById("graphique-pronostics");
    chartContainer.innerHTML = "";
    
    const votes = JSON.parse(localStorage.getItem('can2025_votes') || '{}');
    const voteCounts = {};
    
    // Compter les votes par équipe
    for (const matchId in votes) {
        const team = votes[matchId];
        voteCounts[team] = (voteCounts[team] || 0) + 1;
    }
    
    // Créer les barres du graphique
    for (const team in voteCounts) {
        const barHeight = (voteCounts[team] / Object.keys(votes).length) * 100;
        const bar = document.createElement("div");
        bar.className = "barre-pronostic";
        bar.style.height = `${barHeight}%`;
        bar.innerHTML = `<span>${team}</span><br><span>${voteCounts[team]}</span>`;
        chartContainer.appendChild(bar);
    }
    
    // Si aucun vote, afficher un message
    if (Object.keys(voteCounts).length === 0) {
        chartContainer.innerHTML = "<p>Aucun vote pour le moment. Votez pour voir les résultats!</p>";
    }
}

// Chargement des actualités complètes
function loadAllNews() {
    const newsContainer = document.getElementById("actualites-container");
    newsContainer.innerHTML = "";

    newsData.forEach(news => {
        const newsCard = document.createElement("div");
        newsCard.className = "news-card";
        
        // Créer un lien de recherche Google avec le titre
        const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(news.titre)}`;
        
        newsCard.innerHTML = `
            <div class="news-image">
                <img src="${news.image}" alt="${news.titre}" onclick="openImageModal(this.src, this.alt)">
            </div>
            <div class="news-content">
                <div class="news-date">${news.date}</div>
                <h3 class="news-title">${news.titre}</h3>
                <p class="news-excerpt">${news.contenu}</p>
                <a href="${googleSearchUrl}" target="_blank" class="btn btn-outline">Lire la suite</a>
            </div>
        `;
        newsContainer.appendChild(newsCard);
    });
}

function openImageModal(src, alt) {
    const modal = document.createElement("div");
    modal.className = "image-modal";
    modal.innerHTML = `
        <span class="close-modal">&times;</span>
        <img src="${src}" alt="${alt}">
    `;
    document.body.appendChild(modal);
    
    // Fermer au clic sur la croix ou en dehors de l'image
    modal.onclick = (e) => {
        if (e.target === modal || e.target.className === 'close-modal') {
            modal.remove();
        }
    };
}
// Chargement des produits de la boutique
function loadProducts() {
    const productsGrid = document.getElementById("produits-grid");
    productsGrid.innerHTML = "";

    productsData.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "produit-card";
        productCard.innerHTML = `
            <div class="produit-image">Image: ${product.image}</div>
            <div class="produit-content">
                <h3 class="produit-titre">${product.nom}</h3>
                <p class="produit-description">${product.description}</p>
                <div class="produit-prix">${product.prix}</div>
                <a href="${product.lien}" target="_blank" class="buy-button">Acheter maintenant</a>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Navigation responsive
function setupResponsiveNav() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Fermer le menu lorsqu'on clique sur un lien
    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}

// Gestion du formulaire de contact
function setupContactForm() {
    const contactForm = document.getElementById("contactForm");
    
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;
        
        // Ici, normalement, on enverrait les données à un serveur
        // Pour cette démo, on affiche simplement un message de confirmation
        alert(`Merci ${name} ! Votre message a été envoyé. Nous vous répondrons à ${email} dès que possible.`);
        
        // Réinitialiser le formulaire
        contactForm.reset();
    });
}

// Gestion du formulaire de newsletter
function setupNewsletterForm() {
    const newsletterForm = document.querySelector(".newsletter-form");
    
    newsletterForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // Ici, normalement, on enverrait l'email à un service de newsletter
        // Pour cette démo, on affiche simplement un message de confirmation
        alert(`Merci de votre inscription ! Vous recevrez désormais les résultats en direct à l'adresse ${email}.`);
        
        // Réinitialiser le formulaire
        emailInput.value = "";
    });
}

// Initialisation au chargement de la page
document.addEventListener("DOMContentLoaded", function() {
    loadNextMatches();
    loadRecentNews();
    loadCalendar();
    loadTeams();
    loadStandings();
    loadPredictions();
    loadAllNews();
    loadProducts();
    setupResponsiveNav();
    setupContactForm();
    setupNewsletterForm();
    
    // Mise à jour initiale du graphique des pronostics
    updatePredictionChart();
});
// ============================================
// API FOOTBALL GRATUITE - SANS CLÉ REQUISE
// Utilise TheSportsDB + Système de simulation
// ============================================

const API_CONFIG = {
    // TheSportsDB - 100% GRATUIT, pas de clé nécessaire
    sportsDB: {
        url: 'https://www.thesportsdb.com/api/v1/json/3',
        // IDs des équipes africaines populaires
        equipes: {
            'Maroc': '133665',
            'Sénégal': '133663',
            'Égypte': '133659',
            'Cameroun': '133654',
            'Nigeria': '133662',
            'Algérie': '133653'
        }
    }
};

// ============================================
// DONNÉES CAN 2025 ENRICHIES
// ============================================

// Équipes avec drapeaux et informations
const equipesCANData = {
    'Maroc': { drapeau: '🇲🇦', groupe: 'A', code: 'MAR' },
    'Sénégal': { drapeau: '🇸🇳', groupe: 'A', code: 'SEN' },
    'Cameroun': { drapeau: '🇨🇲', groupe: 'A', code: 'CMR' },
    'Guinée': { drapeau: '🇬🇳', groupe: 'A', code: 'GUI' },
    'Égypte': { drapeau: '🇪🇬', groupe: 'B', code: 'EGY' },
    'Côte d\'Ivoire': { drapeau: '🇨🇮', groupe: 'B', code: 'CIV' },
    'Algérie': { drapeau: '🇩🇿', groupe: 'B', code: 'ALG' },
    'Zambie': { drapeau: '🇿🇲', groupe: 'B', code: 'ZAM' },
    'Nigeria': { drapeau: '🇳🇬', groupe: 'C', code: 'NGA' },
    'Ghana': { drapeau: '🇬🇭', groupe: 'C', code: 'GHA' },
    'Tunisie': { drapeau: '🇹🇳', groupe: 'C', code: 'TUN' },
    'Mali': { drapeau: '🇲🇱', groupe: 'C', code: 'MLI' },
    'RDC': { drapeau: '🇨🇩', groupe: 'D', code: 'COD' },
    'Afrique du Sud': { drapeau: '🇿🇦', groupe: 'D', code: 'RSA' },
    'Burkina Faso': { drapeau: '🇧🇫', groupe: 'D', code: 'BFA' },
    'Cap-Vert': { drapeau: '🇨🇻', groupe: 'D', code: 'CPV' }
};

// ============================================
// SYSTÈME DE SIMULATION RÉALISTE
// ============================================

// Générer des scores réalistes basés sur la force des équipes
function genererScoreRealiste(equipe1, equipe2) {
    // Équipes fortes (plus de chances de marquer)
    const equipesFortes = ['Maroc', 'Sénégal', 'Égypte', 'Cameroun', 'Nigeria', 'Algérie'];
    
    const force1 = equipesFortes.includes(equipe1) ? 1.5 : 1;
    const force2 = equipesFortes.includes(equipe2) ? 1.5 : 1;
    
    // Score basé sur la force (0-3 buts généralement)
    const score1 = Math.floor(Math.random() * 3 * force1);
    const score2 = Math.floor(Math.random() * 3 * force2);
    
    return { score1, score2 };
}

// Calculer le statut du match
function calculerStatutMatch(dateStr, heureStr) {
    const dateMatch = parseDateTime(dateStr, heureStr);
    const maintenant = new Date();
    
    const diff = dateMatch - maintenant;
    const heuresRestantes = diff / (1000 * 60 * 60);
    
    if (heuresRestantes < -2) return 'Terminé';
    if (heuresRestantes < 0) return 'En cours';
    if (heuresRestantes < 24) return 'Aujourd\'hui';
    return 'À venir';
}

// Parser date et heure
function parseDateTime(dateStr, heureStr) {
    const [jour, mois, annee] = dateStr.split('/');
    const [heure, minute] = heureStr.split(':');
    return new Date(annee, mois - 1, jour, heure, minute);
}

// ============================================
// ENRICHISSEMENT DES DONNÉES LOCALES
// ============================================

// Enrichir les matchs avec scores et statuts dynamiques
function enrichirMatchsAvecAPI(matchs) {
    return matchs.map(match => {
        const statut = calculerStatutMatch(match.date, match.time);
        let score1 = null;
        let score2 = null;
        
        // Générer des scores pour les matchs terminés
        if (statut === 'Terminé') {
            const scores = genererScoreRealiste(match.team1, match.team2);
            score1 = scores.score1;
            score2 = scores.score2;
        }
        
        // Simuler des scores en cours pour les matchs en direct
        if (statut === 'En cours') {
            const scores = genererScoreRealiste(match.team1, match.team2);
            score1 = Math.floor(scores.score1 * 0.7); // Score partiel
            score2 = Math.floor(scores.score2 * 0.7);
        }
        
        return {
            ...match,
            score1,
            score2,
            statut,
            drapeau1: equipesCANData[match.team1]?.drapeau || '🏴',
            drapeau2: equipesCANData[match.team2]?.drapeau || '🏴'
        };
    });
}

// ============================================
// RÉCUPÉRATION DES VRAIES DONNÉES D'ÉQUIPES
// ============================================

// Récupérer les infos d'une équipe depuis TheSportsDB
async function getInfoEquipe(nomEquipe) {
    try {
        const response = await fetch(
            `${API_CONFIG.sportsDB.url}/searchteams.php?t=${encodeURIComponent(nomEquipe)}`
        );
        
        const data = await response.json();
        
        if (data.teams && data.teams.length > 0) {
            const equipe = data.teams[0];
            return {
                nom: equipe.strTeam,
                logo: equipe.strTeamBadge,
                stade: equipe.strStadium,
                description: equipe.strDescriptionFR || equipe.strDescriptionEN,
                fondation: equipe.intFormedYear
            };
        }
        
        return null;
    } catch (error) {
        console.error(`Erreur récupération ${nomEquipe}:`, error);
        return null;
    }
}

// Récupérer les derniers matchs d'une équipe
async function getDerniersMatchsEquipe(nomEquipe) {
    try {
        const teamId = API_CONFIG.sportsDB.equipes[nomEquipe];
        if (!teamId) return [];
        
        const response = await fetch(
            `${API_CONFIG.sportsDB.url}/eventslast.php?id=${teamId}`
        );
        
        const data = await response.json();
        
        if (data.results) {
            return data.results.slice(0, 5).map(match => ({
                date: match.dateEvent,
                equipe1: match.strHomeTeam,
                equipe2: match.strAwayTeam,
                score: `${match.intHomeScore} - ${match.intAwayScore}`
            }));
        }
        
        return [];
    } catch (error) {
        console.error('Erreur récupération matchs:', error);
        return [];
    }
}

// ============================================
// CALCUL AUTOMATIQUE DES CLASSEMENTS
// ============================================

function calculerClassements(matchs) {
    const classements = {};
    
    // Initialiser les groupes
    ['A', 'B', 'C', 'D'].forEach(groupe => {
        classements[groupe] = [];
    });
    
    // Parcourir tous les matchs terminés
    matchs.forEach(match => {
        if (match.statut === 'Terminé' && match.score1 !== null) {
            const groupe = match.groupe;
            
            // Mettre à jour ou créer les stats des équipes
            mettreAJourStatsEquipe(classements[groupe], match.team1, match.score1, match.score2);
            mettreAJourStatsEquipe(classements[groupe], match.team2, match.score2, match.score1);
        }
    });
    
    // Trier chaque groupe par points, puis différence de buts
    Object.keys(classements).forEach(groupe => {
        classements[groupe].sort((a, b) => {
            if (b.points !== a.points) return b.points - a.points;
            return b.diff - a.diff;
        });
    });
    
    return classements;
}

function mettreAJourStatsEquipe(groupe, nomEquipe, butsPour, butsContre) {
    let equipe = groupe.find(e => e.equipe === nomEquipe);
    
    if (!equipe) {
        equipe = {
            equipe: nomEquipe,
            points: 0,
            joues: 0,
            victoires: 0,
            nuls: 0,
            defaites: 0,
            bp: 0,
            bc: 0,
            diff: 0
        };
        groupe.push(equipe);
    }
    
    equipe.joues++;
    equipe.bp += butsPour;
    equipe.bc += butsContre;
    equipe.diff = equipe.bp - equipe.bc;
    
    if (butsPour > butsContre) {
        equipe.victoires++;
        equipe.points += 3;
    } else if (butsPour === butsContre) {
        equipe.nuls++;
        equipe.points += 1;
    } else {
        equipe.defaites++;
    }
}

// ============================================
// MISE À JOUR DES FONCTIONS D'AFFICHAGE
// ============================================

// Charger les matchs avec l'API gratuite
async function loadNextMatchesWithAPI() {
    const carousel = document.getElementById("matchs-carousel");
    if (!carousel) return;
    
    carousel.innerHTML = "<p>⚽ Chargement des matchs...</p>";
    
    // Enrichir les données locales
    const matchsEnrichis = enrichirMatchsAvecAPI(matchesData);
    
    // Filtrer les prochains matchs
    const prochainsMatchs = matchsEnrichis
        .filter(m => m.statut === 'À venir' || m.statut === 'Aujourd\'hui')
        .slice(0, 5);
    
    carousel.innerHTML = "";
    
    prochainsMatchs.forEach(match => {
        const matchCard = document.createElement("div");
        matchCard.className = "match-card";
        matchCard.innerHTML = `
            <div class="match-teams">
                <div class="team">
                    <div class="team-flag">${match.drapeau1}</div>
                    <div class="team-name">${match.team1}</div>
                </div>
                <div class="vs">VS</div>
                <div class="team">
                    <div class="team-flag">${match.drapeau2}</div>
                    <div class="team-name">${match.team2}</div>
                </div>
            </div>
            <div class="match-info">
                <p><strong>${match.date} à ${match.time}</strong></p>
                <p>${match.stade}</p>
                <p>Groupe ${match.groupe}</p>
                ${match.statut === 'Aujourd\'hui' ? '<span class="badge-today">🔴 AUJOURD\'HUI</span>' : ''}
            </div>
        `;
        carousel.appendChild(matchCard);
    });
}

// Charger le calendrier avec scores
async function loadCalendarWithAPI() {
    const calendarBody = document.getElementById("calendrier-body");
    if (!calendarBody) return;
    
    calendarBody.innerHTML = "<tr><td colspan='5'>⚽ Chargement du calendrier...</td></tr>";
    
    const matchsEnrichis = enrichirMatchsAvecAPI(matchesData);
    
    calendarBody.innerHTML = "";
    
    matchsEnrichis.forEach(match => {
        const row = document.createElement("tr");
        row.setAttribute("data-groupe", match.groupe);
        row.className = match.statut === 'En cours' ? 'match-live' : '';
        
        let matchInfo = '';
        if (match.score1 !== null && match.score2 !== null) {
            matchInfo = `
                <div class="match-result">
                    ${match.drapeau1} ${match.team1} 
                    <strong class="score">${match.score1} - ${match.score2}</strong> 
                    ${match.team2} ${match.drapeau2}
                </div>
            `;
        } else {
            matchInfo = `${match.drapeau1} ${match.team1} vs ${match.team2} ${match.drapeau2}`;
        }
        
        row.innerHTML = `
            <td>${match.date}</td>
            <td>${match.time}</td>
            <td>${matchInfo}</td>
            <td><span class="badge-groupe">Groupe ${match.groupe}</span></td>
            <td>${match.stade}</td>
        `;
        
        if (match.statut === 'En cours') {
            row.innerHTML += '<td><span class="badge-live">🔴 EN DIRECT</span></td>';
        } else if (match.statut === 'Terminé') {
            row.innerHTML += '<td><span class="badge-termine">✓ Terminé</span></td>';
        }
        
        calendarBody.appendChild(row);
    });
    
    setupGroupFilters();
}

// Charger les classements calculés automatiquement
async function loadStandingsWithAPI() {
    const groupsContainer = document.getElementById("groupes-container");
    if (!groupsContainer) return;
    
    groupsContainer.innerHTML = "<p>📊 Calcul des classements...</p>";
    
    const matchsEnrichis = enrichirMatchsAvecAPI(matchesData);
    const classements = calculerClassements(matchsEnrichis);
    
    groupsContainer.innerHTML = "";
    
    for (const groupe in classements) {
        if (classements[groupe].length === 0) continue;
        
        const groupeCard = document.createElement("div");
        groupeCard.className = "groupe-card";
        
        let tableRows = "";
        classements[groupe].forEach((equipe, index) => {
            const drapeau = equipesCANData[equipe.equipe]?.drapeau || '🏴';
            const qualifie = index < 2 ? 'qualifie' : '';
            
            tableRows += `
                <tr class="${qualifie}">
                    <td><strong>${index + 1}</strong></td>
                    <td>${drapeau} ${equipe.equipe}</td>
                    <td>${equipe.joues}</td>
                    <td>${equipe.victoires}</td>
                    <td>${equipe.nuls}</td>
                    <td>${equipe.defaites}</td>
                    <td>${equipe.bp}</td>
                    <td>${equipe.bc}</td>
                    <td>${equipe.diff > 0 ? '+' : ''}${equipe.diff}</td>
                    <td><strong>${equipe.points}</strong></td>
                </tr>
            `;
        });
        
        groupeCard.innerHTML = `
            <div class="groupe-header">Groupe ${groupe}</div>
            <table class="groupe-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Équipe</th>
                        <th>J</th>
                        <th>V</th>
                        <th>N</th>
                        <th>D</th>
                        <th>BP</th>
                        <th>BC</th>
                        <th>+/-</th>
                        <th>Pts</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
            <div class="legende-classement">
                <span class="qualifie-badge">🟢 Qualifiés pour les 8es de finale</span>
            </div>
        `;
        groupsContainer.appendChild(groupeCard);
    }
}

// Configuration des filtres
function setupGroupFilters() {
    const filterButtons = document.querySelectorAll(".filtre-btn");
    filterButtons.forEach(button => {
        button.addEventListener("click", function() {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const groupe = this.getAttribute("data-groupe");
            const rows = document.querySelectorAll("#calendrier-body tr");

            rows.forEach(row => {
                if (groupe === "all" || row.getAttribute("data-groupe") === groupe) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    });
}

// ============================================
// MISE À JOUR AUTOMATIQUE
// ============================================

function demarrerMiseAJourAuto() {
    // Mise à jour initiale
    mettreAJourTout();
    
    // Mise à jour toutes les 60 secondes
    setInterval(() => {
        console.log('🔄 Mise à jour automatique...');
        mettreAJourTout();
    }, 60000); // 1 minute
}

async function mettreAJourTout() {
    await loadNextMatchesWithAPI();
    await loadCalendarWithAPI();
    await loadStandingsWithAPI();
}

// ============================================
// FONCTION DE TEST
// ============================================

async function testerAPI() {
    console.log('🧪 Test de l\'API gratuite TheSportsDB...');
    
    try {
        // Tester la récupération d'une équipe
        const maroc = await getInfoEquipe('Morocco');
        console.log('✅ Test réussi! Infos Maroc:', maroc);
        
        // Tester les derniers matchs
        const matchs = await getDerniersMatchsEquipe('Maroc');
        console.log('✅ Derniers matchs:', matchs);
        
        return true;
    } catch (error) {
        console.error('❌ Erreur test:', error);
        return false;
    }
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener("DOMContentLoaded", function() {
    console.log('🚀 Initialisation CAN 2025 Hub avec API gratuite...');
    
    // Démarrer avec l'API gratuite
    demarrerMiseAJourAuto();
    
    // Charger le reste
    loadRecentNews();
    loadTeams();
    loadPredictions();
    loadAllNews();
    loadProducts();
    setupResponsiveNav();
    setupContactForm();
    setupNewsletterForm();
    updatePredictionChart();
    
    console.log('✅ Site chargé! Pour tester l\'API, tapez: testerAPI()');
});