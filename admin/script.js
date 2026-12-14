/* =========================================================
   1. CONFIGURATION DES IDENTIFIANTS ADMIN (MODIFIABLES ICI)
========================================================= */
const ADMIN_CREDENTIALS = {
    email: "admin@edumatching.ma",
    password: "Admin2026@",
    name: "Samira Chelh (Admin)"
};

const SESSION_KEY = "edumatching_admin_session";
const STORAGE_KEY = "edumatching_chtouka_db";

/* =========================================================
   2. DONNÉES INITIALES PARTAGÉES AVEC LE SITE PRINCIPAL
========================================================= */
const DEFAULT_DB = {
    demandes: [
        {
            id: "dem-101",
            type: "CANDIDATURE_PROF",
            nom: "Mr. Rachid Benali",
            tel: "0661223344",
            zone: "Belfaa",
            objet: "Physique-Chimie (2ème Bac)",
            tarif: 35,
            cv: "Master Physique Appliquée — 4 ans d'expérience en soutien scolaire (Collège & Bac). Maîtrise des programmes marocains et préparation aux examens nationaux.",
            cvFileName: "CV_Rachid_Benali_Physique.pdf",
            cvUrl: "",
            details: "Disponible Mercredi & Samedi (14h-19h) à Belfaa.",
            commentaire: "Candidat sérieux avec dossier complet.",
            date: "14/12/2026",
            statut: "En attente"
        },
        {
            id: "dem-102",
            type: "DEMANDE_ELEVE",
            nom: "Salma Ouahbi",
            tel: "0670556677",
            zone: "Biougra",
            niveau: "Lycée (Bac)",
            objet: "Cours Maths avec Mme. Samira C.",
            details: "Élève 2ème Bac Sciences Maths, veut des séances de soutien et exercices corrigés.",
            commentaire: "Préfère les séances après 17h30 à Biougra.",
            date: "14/12/2026",
            statut: "En attente"
        },
        {
            id: "dem-103",
            type: "COURS_ONLINE",
            nom: "Mr. Youssef E.",
            tel: "0668990011",
            zone: "En Ligne",
            objet: "Communication Professionnelle en Français (Live Zoom)",
            formateur: "Mr. Youssef E.",
            duree: "12h",
            prix: 200,
            details: "Proposition d'un nouveau cours en ligne interactif pour étudiants.",
            commentaire: "Sessions enregistrées + support PDF inclus.",
            date: "14/12/2026",
            statut: "En attente"
        },
        {
            id: "dem-104",
            type: "ACHAT_PACK",
            nom: "Coopérative Tifawin",
            tel: "0655443322",
            zone: "Massa",
            objet: "Pack Marketing Digital & E-Commerce (250 DH)",
            details: "Inscription de 2 membres de la coopérative au Pack Marketing.",
            commentaire: "Demande facture et attestation de formation.",
            date: "13/12/2026",
            statut: "En attente"
        },
        {
            id: "dem-105",
            type: "RESERVATION_SALLE",
            nom: "Association Tafoukt",
            tel: "0662118899",
            zone: "Belfaa",
            objet: "Salle Ammouri M'barek - Belfaa",
            details: "Réservation de 3 heures pour atelier de formation (Samedi 10h-13h).",
            commentaire: "Besoin de vidéoprojecteur et tableau blanc.",
            date: "14/12/2026",
            statut: "En attente"
        }
    ],
    profs: [
        {
            id: "prof-1",
            nom: "Mme. Samira C.",
            matiere: "Mathématiques & Physique (Bac)",
            zone: "Belfaa & Biougra",
            dispo: "Mar & Jeu (16h-19h), Sam (09h-13h)",
            tarif: 30,
            cv: "Licence & DEUG Validés"
        },
        {
            id: "prof-2",
            nom: "Mr. Youssef E.",
            matiere: "Français & Communication",
            zone: "Biougra",
            dispo: "Mer & Ven (15h-18h), Dim (10h-14h)",
            tarif: 35,
            cv: "Licence professionnelle Validée"
        }
    ],
    etudiants: [
        {
            id: "etud-1",
            nom: "Fatima-Zahra K.",
            tel: "0661234567",
            niveau: "Lycée (Bac)",
            cours: "Mathématiques (Mme. Samira C.)",
            commentaire: "Veut renforcer la géométrie et les suites numériques.",
            statut: "Actif"
        }
    ],
    cours: [
        {
            id: "cours-1",
            titre: "Pack Marketing Digital & E-Commerce",
            type: "Pack Pro Certifiant",
            formateur: "Équipe EduMatching",
            duree: "15h",
            prix: 250,
            description: "Social Media, Ads Meta/TikTok et digitalisation des coopératives."
        },
        {
            id: "cours-2",
            titre: "Pack Développeur Web Front-End",
            type: "Cours en Ligne (Live)",
            formateur: "Équipe Digital",
            duree: "20h",
            prix: 350,
            description: "HTML5, CSS3, JavaScript moderne en ligne."
        }
    ],
    salles: [
        {
            id: "salle-1",
            nom: "Salle Ammouri M'barek - Belfaa",
            commune: "Belfaa",
            capacite: 30,
            prix: 70,
            reservation: "Aucune réservation active",
            statut: "Disponible"
        },
        {
            id: "salle-2",
            nom: "Salle INDH Executive - Biougra",
            commune: "Biougra",
            capacite: 45,
            prix: 120,
            reservation: "Réservée par Atelier Numérique (14h-17h)",
            statut: "Occupée"
        }
    ]
};

let db = loadDB();
let currentTypeFilter = "ALL";

function loadDB() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
            return JSON.parse(JSON.stringify(DEFAULT_DB));
        }
        return JSON.parse(raw);
    } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_DB));
    }
}

function saveDB(msg = "") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    renderAll();
    if (msg) showToast(msg);
}

/* =========================================================
   3. AUTHENTIFICATION (LOGIN / LOGOUT)
========================================================= */
function checkAuth() {
    const isLogged = sessionStorage.getItem(SESSION_KEY) === "true";
    const loginScreen = document.getElementById("login-screen");
    const dashScreen = document.getElementById("dashboard-screen");

    if (isLogged) {
        loginScreen.style.display = "none";
        dashScreen.style.display = "flex";
        document.getElementById("logged-admin-name").textContent = ADMIN_CREDENTIALS.name;
        document.getElementById("logged-admin-email").textContent = ADMIN_CREDENTIALS.email;
        renderAll();
    } else {
        loginScreen.style.display = "flex";
        dashScreen.style.display = "none";
    }
}

function handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById("admin-email").value.trim().toLowerCase();
    const pass = document.getElementById("admin-password").value;
    const errorEl = document.getElementById("login-error");

    if (email === ADMIN_CREDENTIALS.email.toLowerCase() && pass === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem(SESSION_KEY, "true");
        errorEl.style.display = "none";
        checkAuth();
        showToast("Bienvenue dans votre espace administrateur !");
    } else {
        errorEl.style.display = "block";
    }
}

function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById("admin-login-form").reset();
    checkAuth();
}

function togglePasswordVisibility() {
    const input = document.getElementById("admin-password");
    const icon = document.getElementById("pass-eye-icon");
    if (input.type === "password") {
        input.type = "text";
        icon.className = "fa-solid fa-eye-slash";
    } else {
        input.type = "password";
        icon.className = "fa-solid fa-eye";
    }
}

/* =========================================================
   4. NAVIGATION & UTILITAIRES UI
========================================================= */
function switchPanel(panelId, btn) {
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    document.getElementById(`panel-${panelId}`).classList.add("active");
    if (btn) btn.classList.add("active");
}

function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
}

function openModal(id) {
    document.getElementById(id).classList.add("open");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-gold"></i> <span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

function escapeHTML(str = "") {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/* =========================================================
   5. GESTION, APERÇU CV PDF & VALIDATION DES DEMANDES
========================================================= */
function filterDemandeType(type, btn) {
    currentTypeFilter = type;
    document.querySelectorAll(".cat-tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    renderDemandes();
}

function getCategoryBadge(type) {
    switch (type) {
        case "CANDIDATURE_PROF":
            return `<span class="badge badge-gold"><i class="fa-solid fa-user-tie"></i> Candidature Prof</span>`;
        case "DEMANDE_ELEVE":
            return `<span class="badge badge-teal"><i class="fa-solid fa-user-graduate"></i> Demande Étudiant</span>`;
        case "COURS_ONLINE":
            return `<span class="badge badge-purple"><i class="fa-solid fa-laptop-file"></i> Cours en Ligne</span>`;
        case "ACHAT_PACK":
            return `<span class="badge badge-gold"><i class="fa-solid fa-box-open"></i> Pack Pro</span>`;
        default:
            return `<span class="badge badge-teal"><i class="fa-solid fa-door-open"></i> Réservation Salle</span>`;
    }
}

function renderDemandes() {
    const q = (document.getElementById("search-demandes").value || "").toLowerCase();
    const statut = document.getElementById("filter-statut").value;
    const tbody = document.getElementById("tbody-demandes");

    const list = db.demandes.filter(d => {
        const matchType = currentTypeFilter === "ALL" || d.type === currentTypeFilter;
        const matchStatut = !statut || d.statut === statut;
        const matchQ = !q ||
            d.nom.toLowerCase().includes(q) ||
            d.tel.toLowerCase().includes(q) ||
            d.objet.toLowerCase().includes(q) ||
            (d.commentaire || "").toLowerCase().includes(q);
        return matchType && matchStatut && matchQ;
    });

    if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px; color:var(--text-muted);">Aucune demande correspondante.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(d => {
        const statusClass = d.statut === "Acceptée" ? "badge-success" : (d.statut === "Refusée" ? "badge-danger" : "badge-warning");
        const waPhone = d.tel.replace(/\D/g, "").replace(/^0/, "212");
        const waLink = `https://wa.me/${waPhone}?text=${encodeURIComponent("Bonjour " + d.nom + ", votre demande (" + d.objet + ") sur EduMatching Chtouka a été traitée.")}`;

        const hasCV = d.type === "CANDIDATURE_PROF" && (d.cv || d.cvFileName || d.cvUrl);
        const cvBadge = hasCV
            ? `<div style="margin-top:6px;"><span class="badge badge-gold"><i class="fa-solid fa-file-pdf"></i> ${escapeHTML(d.cvFileName || "CV_Professeur.pdf")}</span></div>`
            : "";

        const commentHTML = d.commentaire
            ? `<div class="comment-box-inline"><i class="fa-solid fa-comment-dots text-teal"></i> <strong>Commentaire :</strong> ${escapeHTML(d.commentaire)}</div>`
            : "";

        return `
            <tr>
                <td>${getCategoryBadge(d.type)}</td>
                <td>
                    <strong>${escapeHTML(d.nom)}</strong>
                    <div style="font-size:0.78rem; color:var(--text-muted);">${escapeHTML(d.tel)} • ${escapeHTML(d.zone || "")}</div>
                    ${d.niveau ? `<div style="margin-top:4px;"><span class="badge badge-teal">${escapeHTML(d.niveau)}</span></div>` : ""}
                </td>
                <td>
                    <div style="font-weight:700;">${escapeHTML(d.objet)}</div>
                    <div style="font-size:0.8rem; color:var(--text-muted);">${escapeHTML(d.details)}</div>
                    ${cvBadge}
                    ${commentHTML}
                </td>
                <td style="font-size:0.8rem;">${escapeHTML(d.date)}</td>
                <td><span class="badge ${statusClass}">${escapeHTML(d.statut)}</span></td>
                <td>
                    <div class="action-btns">
                        ${d.type === "CANDIDATURE_PROF" ? `
                            <button type="button" class="btn btn-xs btn-outline" onclick="openCVModal('${d.id}')">
                                <i class="fa-solid fa-file-pdf"></i> Voir CV
                            </button>
                        ` : ""}
                        ${d.statut === "En attente" ? `
                            <button type="button" class="btn btn-xs btn-success" onclick="acceptDemande('${d.id}')">
                                <i class="fa-solid fa-check"></i> Accepter
                            </button>
                            <button type="button" class="btn btn-xs btn-danger-soft" onclick="refuseDemande('${d.id}')">
                                <i class="fa-solid fa-xmark"></i> Refuser
                            </button>
                        ` : ""}
                        <a href="${waLink}" target="_blank" class="btn btn-xs btn-outline" title="Contacter sur WhatsApp">
                            <i class="fa-brands fa-whatsapp" style="color:var(--success);"></i>
                        </a>
                        <button type="button" class="btn btn-xs btn-danger-soft" onclick="deleteItem('demandes', '${d.id}')">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function openCVModal(id) {
    const d = db.demandes.find(x => x.id === id);
    if (!d) return;

    const viewer = document.getElementById("cv-viewer-content");
    const actions = document.getElementById("cv-viewer-actions");

    const fileName = d.cvFileName || `CV_${d.nom.replace(/\s+/g, "_")}.pdf`;
    const fileLinkHTML = d.cvUrl
        ? `<div style="margin-top:14px;">
               <a href="${escapeHTML(d.cvUrl)}" target="_blank" class="btn btn-sm btn-primary">
                   <i class="fa-solid fa-up-right-from-square"></i> Ouvrir le fichier PDF (${escapeHTML(fileName)})
               </a>
           </div>`
        : `<div style="margin-top:14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; background:#F1F5F9; padding:10px 12px; border-radius:8px; font-size:0.82rem;">
               <span><i class="fa-solid fa-file-pdf text-danger"></i> Document PDF : <strong>${escapeHTML(fileName)}</strong></span>
               <button type="button" class="btn btn-xs btn-outline" onclick="window.print()">
                   <i class="fa-solid fa-print"></i> Imprimer / PDF
               </button>
           </div>`;

    viewer.innerHTML = `
        <div class="pdf-doc-banner">
            <div>
                <span class="pdf-doc-tag">DOCUMENT PDF • CV CANDIDAT</span>
                <h4 style="font-size:1.25rem; font-weight:800; color:#0B192C; margin-top:6px;">${escapeHTML(d.nom)}</h4>
                <div style="font-size:0.84rem; color:#475569;">
                    <i class="fa-solid fa-phone"></i> ${escapeHTML(d.tel)} &nbsp;|&nbsp;
                    <i class="fa-solid fa-location-dot"></i> ${escapeHTML(d.zone || "Chtouka")} &nbsp;|&nbsp;
                    <i class="fa-solid fa-coins"></i> ${Number(d.tarif) || 30} DH/h
                </div>
            </div>
            <div style="text-align:right;">
                <span class="badge badge-gold">${escapeHTML(d.objet)}</span>
                <div style="font-size:0.75rem; color:#64748B; margin-top:4px;">Réf : ${escapeHTML(d.id.toUpperCase())} • ${escapeHTML(d.date)}</div>
            </div>
        </div>

        <div class="pdf-section-box">
            <strong style="font-size:0.85rem; color:#0B192C; text-transform:uppercase;">Contenu du CV / Parcours & Diplômes :</strong>
            <p style="margin-top:8px; font-size:0.92rem; color:#1E293B; white-space:pre-line;">${escapeHTML(d.cv || "Aucun résumé CV renseigné.")}</p>
        </div>

        <div class="pdf-section-box" style="border-left-color:#00ADB5;">
            <strong style="font-size:0.85rem; color:#0B192C; text-transform:uppercase;">Disponibilités & Commentaire :</strong>
            <p style="margin-top:6px; font-size:0.88rem; color:#334155;">${escapeHTML(d.details || "-")}</p>
            ${d.commentaire ? `<p style="margin-top:6px; font-size:0.85rem; color:#0F766E;"><strong>Commentaire :</strong> ${escapeHTML(d.commentaire)}</p>` : ""}
        </div>

        ${fileLinkHTML}
    `;

    actions.innerHTML = `
        ${d.statut === "En attente" ? `
            <button type="button" class="btn btn-sm btn-success" onclick="acceptDemande('${d.id}'); closeModal('modal-cv');">
                <i class="fa-solid fa-check"></i> Valider le CV & Publier Prof
            </button>
            <button type="button" class="btn btn-sm btn-danger" onclick="refuseDemande('${d.id}'); closeModal('modal-cv');">
                <i class="fa-solid fa-xmark"></i> Refuser le CV
            </button>
        ` : `<span class="badge ${d.statut === "Acceptée" ? "badge-success" : "badge-danger"}">Statut : ${escapeHTML(d.statut)}</span>`}
        <button type="button" class="btn btn-sm btn-outline" onclick="closeModal('modal-cv')">Fermer</button>
    `;

    openModal("modal-cv");
}

function acceptDemande(id) {
    const d = db.demandes.find(x => x.id === id);
    if (!d) return;
    d.statut = "Acceptée";

    let toastMsg = "Demande acceptée avec succès !";

    if (d.type === "CANDIDATURE_PROF") {
        db.profs.unshift({
            id: `prof-${Date.now()}`,
            nom: d.nom,
            matiere: d.objet,
            zone: d.zone || "Belfaa",
            dispo: d.details,
            tarif: Number(d.tarif) || 30,
            cv: d.cvFileName ? `CV PDF Validé (${d.cvFileName})` : (d.cv ? d.cv.slice(0, 45) + "..." : "CV PDF Validé")
        });
        toastMsg = `CV PDF validé ! Professeur ${d.nom} ajouté au catalogue.`;
    } else if (d.type === "DEMANDE_ELEVE" || d.type === "ACHAT_PACK") {
        db.etudiants.unshift({
            id: `etud-${Date.now()}`,
            nom: d.nom,
            tel: d.tel,
            niveau: d.niveau || (d.type === "ACHAT_PACK" ? "Formation Pro / Pack" : "Lycée (Bac)"),
            cours: `${d.objet} — ${d.details}`,
            commentaire: d.commentaire || "Demande acceptée par l'administration.",
            statut: "Actif"
        });
        toastMsg = `Demande et commentaire de ${d.nom} enregistrés dans Étudiants !`;
    } else if (d.type === "COURS_ONLINE") {
        db.cours.unshift({
            id: `cours-${Date.now()}`,
            titre: d.objet,
            type: "Cours en Ligne (Live)",
            formateur: d.formateur || d.nom,
            duree: d.duree || "15h",
            prix: Number(d.prix) || 200,
            description: d.details
        });
        toastMsg = `Cours en ligne "${d.objet}" publié !`;
    } else if (d.type === "RESERVATION_SALLE") {
        const salle = db.salles.find(s =>
            d.objet.toLowerCase().includes(s.nom.toLowerCase()) ||
            s.nom.toLowerCase().includes(d.objet.toLowerCase())
        );
        const resumeResa = `Réservée par ${d.nom} (${d.tel}) • ${d.details}${d.commentaire ? " [" + d.commentaire + "]" : ""}`;
        if (salle) {
            salle.statut = "Occupée";
            salle.reservation = resumeResa;
        } else {
            db.salles.unshift({
                id: `salle-${Date.now()}`,
                nom: d.objet,
                commune: d.zone || "Belfaa",
                capacite: 30,
                prix: 70,
                reservation: resumeResa,
                statut: "Occupée"
            });
        }
        toastMsg = `Réservation de salle acceptée pour ${d.nom} !`;
    }

    saveDB(toastMsg);
}

function refuseDemande(id) {
    const d = db.demandes.find(x => x.id === id);
    if (!d) return;
    d.statut = "Refusée";
    saveDB("Demande refusée.");
}

/* =========================================================
   6. CRUD PROFESSEURS, ÉTUDIANTS, COURS & SALLES
========================================================= */
function renderProfs() {
    const q = (document.getElementById("search-profs").value || "").toLowerCase();
    const tbody = document.getElementById("tbody-profs");
    const list = db.profs.filter(p => !q || p.nom.toLowerCase().includes(q) || p.matiere.toLowerCase().includes(q));

    tbody.innerHTML = list.map(p => `
        <tr>
            <td><strong>${escapeHTML(p.nom)}</strong></td>
            <td><span class="badge badge-gold">${escapeHTML(p.matiere)}</span></td>
            <td>${escapeHTML(p.zone)}</td>
            <td style="font-size:0.8rem;">${escapeHTML(p.dispo)}</td>
            <td><strong>${p.tarif} DH/h</strong></td>
            <td><span class="badge badge-teal">${escapeHTML(p.cv)}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-xs btn-outline" onclick="editProf('${p.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-xs btn-danger-soft" onclick="deleteItem('profs', '${p.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join("");
}

function openProfModal() {
    document.getElementById("prof-id").value = "";
    document.getElementById("prof-nom").value = "";
    document.getElementById("prof-matiere").value = "";
    document.getElementById("prof-cv").value = "";
    document.getElementById("prof-dispo").value = "";
    document.getElementById("modal-prof-title").textContent = "Ajouter un Professeur";
    openModal("modal-prof");
}

function editProf(id) {
    const p = db.profs.find(x => x.id === id);
    if (!p) return;
    document.getElementById("prof-id").value = p.id;
    document.getElementById("prof-nom").value = p.nom;
    document.getElementById("prof-zone").value = p.zone;
    document.getElementById("prof-matiere").value = p.matiere;
    document.getElementById("prof-tarif").value = p.tarif;
    document.getElementById("prof-cv").value = p.cv;
    document.getElementById("prof-dispo").value = p.dispo;
    document.getElementById("modal-prof-title").textContent = "Modifier le Professeur";
    openModal("modal-prof");
}

function saveProf(e) {
    e.preventDefault();
    const id = document.getElementById("prof-id").value;
    const obj = {
        id: id || `prof-${Date.now()}`,
        nom: document.getElementById("prof-nom").value.trim(),
        zone: document.getElementById("prof-zone").value,
        matiere: document.getElementById("prof-matiere").value.trim(),
        tarif: Number(document.getElementById("prof-tarif").value) || 30,
        cv: document.getElementById("prof-cv").value.trim(),
        dispo: document.getElementById("prof-dispo").value.trim()
    };
    db.profs = id ? db.profs.map(x => x.id === id ? obj : x) : [obj, ...db.profs];
    closeModal("modal-prof");
    saveDB(id ? "Professeur modifié." : "Nouveau professeur ajouté !");
}

function renderEtudiants() {
    const q = (document.getElementById("search-etudiants").value || "").toLowerCase();
    const tbody = document.getElementById("tbody-etudiants");
    const list = db.etudiants.filter(s =>
        !q ||
        s.nom.toLowerCase().includes(q) ||
        s.cours.toLowerCase().includes(q) ||
        (s.commentaire || "").toLowerCase().includes(q)
    );

    tbody.innerHTML = list.map(s => `
        <tr>
            <td><strong>${escapeHTML(s.nom)}</strong></td>
            <td>${escapeHTML(s.tel)}</td>
            <td><span class="badge badge-teal">${escapeHTML(s.niveau)}</span></td>
            <td><strong>${escapeHTML(s.cours)}</strong></td>
            <td style="max-width:260px; font-size:0.82rem; color:var(--text-muted);">${escapeHTML(s.commentaire || "-")}</td>
            <td><span class="badge badge-success">${escapeHTML(s.statut)}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-xs btn-outline" onclick="editEtudiant('${s.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-xs btn-danger-soft" onclick="deleteItem('etudiants', '${s.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join("");
}

function openEtudiantModal() {
    document.getElementById("etud-id").value = "";
    document.getElementById("etud-nom").value = "";
    document.getElementById("etud-tel").value = "";
    document.getElementById("etud-cours").value = "";
    document.getElementById("etud-commentaire").value = "";
    document.getElementById("modal-etudiant-title").textContent = "Inscrire un Étudiant";
    openModal("modal-etudiant");
}

function editEtudiant(id) {
    const s = db.etudiants.find(x => x.id === id);
    if (!s) return;
    document.getElementById("etud-id").value = s.id;
    document.getElementById("etud-nom").value = s.nom;
    document.getElementById("etud-tel").value = s.tel;
    document.getElementById("etud-niveau").value = s.niveau;
    document.getElementById("etud-statut").value = s.statut;
    document.getElementById("etud-cours").value = s.cours;
    document.getElementById("etud-commentaire").value = s.commentaire || "";
    document.getElementById("modal-etudiant-title").textContent = "Modifier l'Étudiant";
    openModal("modal-etudiant");
}

function saveEtudiant(e) {
    e.preventDefault();
    const id = document.getElementById("etud-id").value;
    const obj = {
        id: id || `etud-${Date.now()}`,
        nom: document.getElementById("etud-nom").value.trim(),
        tel: document.getElementById("etud-tel").value.trim(),
        niveau: document.getElementById("etud-niveau").value,
        statut: document.getElementById("etud-statut").value,
        cours: document.getElementById("etud-cours").value.trim(),
        commentaire: document.getElementById("etud-commentaire").value.trim()
    };
    db.etudiants = id ? db.etudiants.map(x => x.id === id ? obj : x) : [obj, ...db.etudiants];
    closeModal("modal-etudiant");
    saveDB(id ? "Étudiant modifié." : "Étudiant inscrit !");
}

function renderCours() {
    const q = (document.getElementById("search-cours").value || "").toLowerCase();
    const tbody = document.getElementById("tbody-cours");
    const list = db.cours.filter(c => !q || c.titre.toLowerCase().includes(q));

    tbody.innerHTML = list.map(c => `
        <tr>
            <td><strong>${escapeHTML(c.titre)}</strong><div style="font-size:0.78rem; color:var(--text-muted);">${escapeHTML(c.description || "")}</div></td>
            <td><span class="badge badge-purple">${escapeHTML(c.type)}</span></td>
            <td>${escapeHTML(c.formateur || "EduMatching")}</td>
            <td>${escapeHTML(c.duree)}</td>
            <td><strong>${c.prix} DH</strong></td>
            <td>
                <div class="action-btns">
                    <button class="btn btn-xs btn-outline" onclick="editCours('${c.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-xs btn-danger-soft" onclick="deleteItem('cours', '${c.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join("");
}

function openCoursModal() {
    document.getElementById("cours-id").value = "";
    document.getElementById("cours-titre").value = "";
    document.getElementById("cours-formateur").value = "";
    document.getElementById("cours-duree").value = "";
    document.getElementById("cours-desc").value = "";
    document.getElementById("modal-cours-title").textContent = "Ajouter un Cours en Ligne / Pack";
    openModal("modal-cours");
}

function editCours(id) {
    const c = db.cours.find(x => x.id === id);
    if (!c) return;
    document.getElementById("cours-id").value = c.id;
    document.getElementById("cours-titre").value = c.titre;
    document.getElementById("cours-type").value = c.type;
    document.getElementById("cours-formateur").value = c.formateur || "";
    document.getElementById("cours-duree").value = c.duree;
    document.getElementById("cours-prix").value = c.prix;
    document.getElementById("cours-desc").value = c.description || "";
    document.getElementById("modal-cours-title").textContent = "Modifier le Cours / Pack";
    openModal("modal-cours");
}

function saveCours(e) {
    e.preventDefault();
    const id = document.getElementById("cours-id").value;
    const obj = {
        id: id || `cours-${Date.now()}`,
        titre: document.getElementById("cours-titre").value.trim(),
        type: document.getElementById("cours-type").value,
        formateur: document.getElementById("cours-formateur").value.trim(),
        duree: document.getElementById("cours-duree").value.trim(),
        prix: Number(document.getElementById("cours-prix").value) || 0,
        description: document.getElementById("cours-desc").value.trim()
    };
    db.cours = id ? db.cours.map(x => x.id === id ? obj : x) : [obj, ...db.cours];
    closeModal("modal-cours");
    saveDB(id ? "Cours mis à jour." : "Cours / Pack ajouté !");
}

function renderSalles() {
    const q = (document.getElementById("search-salles")?.value || "").toLowerCase();
    const tbody = document.getElementById("tbody-salles");
    const list = db.salles.filter(s =>
        !q ||
        s.nom.toLowerCase().includes(q) ||
        s.commune.toLowerCase().includes(q) ||
        (s.reservation || "").toLowerCase().includes(q)
    );

    if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:26px; color:var(--text-muted);">Aucune salle enregistrée.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(s => `
        <tr>
            <td><strong>${escapeHTML(s.nom)}</strong></td>
            <td>${escapeHTML(s.commune)}</td>
            <td>${s.capacite} sièges</td>
            <td><strong>${s.prix} DH/h</strong></td>
            <td style="max-width:250px; font-size:0.82rem; color:var(--text-muted);">${escapeHTML(s.reservation || "Aucune réservation active")}</td>
            <td><span class="badge ${s.statut === "Disponible" ? "badge-success" : "badge-danger"}">${escapeHTML(s.statut)}</span></td>
            <td>
                <div class="action-btns">
                    <button type="button" class="btn btn-xs btn-outline" onclick="toggleSalle('${s.id}')">Changer Statut</button>
                    <button type="button" class="btn btn-xs btn-danger-soft" onclick="deleteItem('salles', '${s.id}')" title="Supprimer la salle">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join("");
}

function openSalleModal() {
    document.getElementById("salle-id").value = "";
    document.getElementById("salle-nom").value = "";
    document.getElementById("salle-reservation").value = "Aucune réservation active";
    document.getElementById("modal-salle-title").textContent = "Ajouter une Salle";
    openModal("modal-salle");
}

function saveSalle(e) {
    e.preventDefault();
    const obj = {
        id: `salle-${Date.now()}`,
        nom: document.getElementById("salle-nom").value.trim(),
        commune: document.getElementById("salle-commune").value,
        capacite: Number(document.getElementById("salle-capacite").value) || 30,
        prix: Number(document.getElementById("salle-prix").value) || 70,
        reservation: document.getElementById("salle-reservation").value.trim() || "Aucune réservation active",
        statut: document.getElementById("salle-statut").value
    };
    db.salles.unshift(obj);
    closeModal("modal-salle");
    saveDB("Salle ajoutée !");
}

function toggleSalle(id) {
    db.salles = db.salles.map(s =>
        s.id === id
            ? {
                ...s,
                statut: s.statut === "Disponible" ? "Occupée" : "Disponible",
                reservation: s.statut === "Occupée" ? "Aucune réservation active" : (s.reservation || "Réservée par l'administration")
            }
            : s
    );
    saveDB("Statut de la salle modifié.");
}

function deleteItem(key, id) {
    db[key] = db[key].filter(item => item.id !== id);
    saveDB("Élément supprimé.");
}

function exportDataJSON() {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `edumatching-admin-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function renderAll() {
    const pendingCount = db.demandes.filter(d => d.statut === "En attente").length;
    document.getElementById("badge-pending").textContent = pendingCount;
    document.getElementById("kpi-pending").textContent = pendingCount;

    document.getElementById("badge-profs").textContent = db.profs.length;
    document.getElementById("kpi-profs").textContent = db.profs.length;

    document.getElementById("badge-etudiants").textContent = db.etudiants.length;
    document.getElementById("kpi-etudiants").textContent = db.etudiants.length;

    document.getElementById("badge-cours").textContent = db.cours.length;
    document.getElementById("kpi-cours").textContent = db.cours.length;

    document.getElementById("badge-salles").textContent = db.salles.length;
    const kpiSalles = document.getElementById("kpi-salles");
    if (kpiSalles) kpiSalles.textContent = db.salles.length;

    renderDemandes();
    renderProfs();
    renderEtudiants();
    renderCours();
    renderSalles();
}

window.addEventListener("DOMContentLoaded", checkAuth);