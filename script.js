// =====================================
// RÉGLAGES
// =====================================

// Numéro WhatsApp de la boutique (indicatif 226, sans "+" ni espaces)
const WHATSAPP = "22673222072";


// =====================================
// LISTE DES ORDINATEURS
// =====================================

const ordinateurs = [

    {
        nom: "Dell Latitude 7320",
        marque: "Dell",

        processeur: "Intel Core i5 11e génération",
        ram: "16 Go RAM",
        stockage: "256 Go SSD",

        prix: 185000,

        images: [
            "images/dell-7320/face.jpg",
            "images/dell-7320/cote.jpg",
            "images/dell-7320/arriere.jpg",
            "images/dell-7320/clavier.jpg",
            "images/dell-7320/ouvert.jpg"
        ]
    },


    {
        nom: "HP ProBook 630 G8",
        marque: "HP",

        processeur: "Intel Core i5 11e génération",
        ram: "8 Go RAM",
        stockage: "256 Go SSD",

        prix: 195000,

        images: [
            "images/hp-630-g8/face.jpg",
            "images/hp-630-g8/cote.jpg",
            "images/hp-630-g8/arriere.jpg",
            "images/hp-630-g8/clavier.jpg"
        ]
    },


    {
        nom: "HP ProBook 430 G8",
        marque: "HP",

        processeur: "Intel Core i5 11e génération",
        ram: "8 Go RAM",
        stockage: "256 Go SSD",

        prix: 185000,

        images: [
            "images/hp-430-g8/face.jpg",
            "images/hp-430-g8/cote.jpg",
            "images/hp-430-g8/arriere.jpg",
            "images/hp-430-g8/clavier.jpg"
        ]
    },


    {
        nom: "Lenovo ThinkPad T490s",
        marque: "Lenovo",

        processeur: "Intel Core i7 8e génération",
        ram: "32 Go RAM",
        stockage: "512 Go SSD",

        prix: 200000,

        images: [
            "images/lenovo-t490/face.jpg",
            "images/lenovo-t490/cote.jpg",
            "images/lenovo-t490/arriere.jpg",
            "images/lenovo-t490/clavier.jpg"
        ]
    },

    {
        nom: "ordinateur5",
        marque: "Lenovo",

        processeur: "Intel Core i7 8e génération",
        ram: "32 Go RAM",
        stockage: "512 Go SSD",

        prix: 200000,

        images: [
            "images/ordinateur5/face.jpg",
            "images/ordinateur5/cote.jpg",
            "images/ordinateur5/arriere.jpg",
            "images/ordinateur5/clavier.jpg"
        ]
    },

    {
        nom: "ordinateur6",
        marque: "Lenovo",

        processeur: "Intel Core i7 8e génération",
        ram: "32 Go RAM",
        stockage: "512 Go SSD",

        prix: 200000,

        images: [
            "images/ordinateur6/face.jpg",
            "images/ordinateur6/cote.jpg",
            "images/ordinateur6/arriere.jpg",
            "images/ordinateur6/clavier.jpg"
        ]
    },

    {
        nom: "ordinateur7",
        marque: "Lenovo",

        processeur: "Intel Core i7 8e génération",
        ram: "32 Go RAM",
        stockage: "512 Go SSD",

        prix: 200000,

        images: [
            "images/ordinateur7/face.jpg",
            "images/ordinateur7/cote.jpg",
            "images/ordinateur7/arriere.jpg",
            "images/ordinateur7/clavier.jpg"
        ]
    }

];


// =====================================
// OUTILS
// =====================================

const container = document.getElementById("productsContainer");
const filtres = document.getElementById("filters");
const compteur = document.getElementById("resultCount");

const formaterPrix = prix => prix.toLocaleString("fr-FR") + " FCFA";

const lienWhatsApp = message =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function creer(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte) element.textContent = texte;
    return element;
}

// Affiche "Photo bientôt disponible" si un fichier image est introuvable
function surveillerImage(image) {
    image.addEventListener("error", () => image.parentElement.classList.add("missing"));
    image.addEventListener("load", () => image.parentElement.classList.remove("missing"));
}

// Passe à la photo suivante quand on glisse le doigt
function activerGlissement(zone, avancer) {
    let depart = null;
    zone.addEventListener("touchstart", e => depart = e.touches[0].clientX, { passive: true });
    zone.addEventListener("touchend", e => {
        if (depart === null) return;
        const distance = e.changedTouches[0].clientX - depart;
        if (Math.abs(distance) > 40) avancer(distance < 0 ? 1 : -1);
        depart = null;
    });
}


// =====================================
// PHOTO EN GRAND
// =====================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
let photos = [];
let position = 0;
let nomAffiche = "";

function montrerPhoto(index) {
    position = (index + photos.length) % photos.length;
    lightboxImage.src = photos[position];
    lightboxImage.alt = `${nomAffiche} - Vue ${position + 1}`;
}

lightbox.querySelector(".lb-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lb-prev").addEventListener("click", () => montrerPhoto(position - 1));
lightbox.querySelector(".lb-next").addEventListener("click", () => montrerPhoto(position + 1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });
lightbox.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") montrerPhoto(position - 1);
    if (e.key === "ArrowRight") montrerPhoto(position + 1);
});
activerGlissement(lightbox, sens => montrerPhoto(position + sens));


// =====================================
// CARTE D'UN ORDINATEUR
// =====================================

function creerCarte(pc) {

    const carte = creer("article", "product-card");

    // Grande photo (cliquable)
    const cadre = creer("button", "main-image-container");
    cadre.type = "button";
    cadre.setAttribute("aria-label", `Agrandir la photo : ${pc.nom}`);

    const photo = creer("img", "main-image");
    photo.loading = "lazy";
    photo.alt = pc.nom;
    surveillerImage(photo);
    photo.src = pc.images[0];
    cadre.appendChild(photo);

    // Miniatures
    const miniatures = creer("div", "thumbnails");
    let actuelle = 0;

    function choisir(index) {
        actuelle = (index + pc.images.length) % pc.images.length;
        photo.src = pc.images[actuelle];
        photo.animate([{ opacity: 0.3 }, { opacity: 1 }], 250);
        [...miniatures.children].forEach((bouton, i) => {
            bouton.classList.toggle("active", i === actuelle);
            bouton.setAttribute("aria-pressed", i === actuelle);
        });
    }

    pc.images.forEach((chemin, index) => {
        const bouton = creer("button", "thumbnail" + (index === 0 ? " active" : ""));
        bouton.type = "button";
        bouton.setAttribute("aria-label", `Vue ${index + 1}`);
        bouton.setAttribute("aria-pressed", index === 0);

        const image = creer("img");
        image.loading = "lazy";
        image.alt = "";
        image.addEventListener("error", () => image.remove());
        image.src = chemin;

        bouton.appendChild(image);
        bouton.addEventListener("click", () => choisir(index));
        miniatures.appendChild(bouton);
    });

    activerGlissement(cadre, sens => choisir(actuelle + sens));

    cadre.addEventListener("click", () => {
        photos = pc.images;
        nomAffiche = pc.nom;
        montrerPhoto(actuelle);
        lightbox.showModal();
    });

    // Informations
    const infos = creer("div", "product-info");
    const caracteristiques = creer("ul", "specs");
    [pc.processeur, pc.ram, pc.stockage].forEach(texte =>
        caracteristiques.appendChild(creer("li", "", texte)));

    const commander = creer("a", "btn btn-whatsapp", "Commander sur WhatsApp");
    commander.href = lienWhatsApp(
        `Bonjour BAGAYA-Tech, je suis intéressé par le ${pc.nom} à ${formaterPrix(pc.prix)}.`);
    commander.target = "_blank";
    commander.rel = "noopener";

    infos.append(
        creer("h3", "", pc.nom),
        caracteristiques,
        creer("p", "price", formaterPrix(pc.prix)),
        commander
    );

    carte.append(cadre, miniatures, infos);
    return carte;
}


// =====================================
// AFFICHAGE ET FILTRES
// =====================================

// Les cartes sont créées une seule fois, puis réutilisées
const cartes = ordinateurs.map(pc => ({ marque: pc.marque, element: creerCarte(pc) }));

function filtrer(marque) {
    const visibles = cartes
        .filter(carte => marque === "Tous" || carte.marque === marque)
        .map(carte => carte.element);

    container.replaceChildren(...visibles);
    compteur.textContent = `${visibles.length} ordinateur${visibles.length > 1 ? "s" : ""}`;

    visibles.forEach((element, i) => element.style.setProperty("--delai", `${i * 50}ms`));

    [...filtres.children].forEach(bouton => {
        const actif = bouton.textContent === marque;
        bouton.classList.toggle("active", actif);
        bouton.setAttribute("aria-pressed", actif);
    });
}

["Tous", ...new Set(ordinateurs.map(pc => pc.marque))].forEach(marque => {
    const bouton = creer("button", "filter", marque);
    bouton.type = "button";
    bouton.addEventListener("click", () => filtrer(marque));
    filtres.appendChild(bouton);
});

filtrer("Tous");
