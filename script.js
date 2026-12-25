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
// ELEMENT HTML
// =====================================

const container = document.getElementById("productsContainer");


// =====================================
// AFFICHER LES ORDINATEURS
// =====================================

function afficherOrdinateurs(liste) {

    container.innerHTML = "";

    liste.forEach((pc) => {

        const carte = document.createElement("div");

        carte.className = "product-card";


        // PHOTO PRINCIPALE

        const galerie = document.createElement("div");

        galerie.className = "gallery";


        const mainContainer = document.createElement("div");

        mainContainer.className = "main-image-container";


        const mainImage = document.createElement("img");

        mainImage.className = "main-image";

        mainImage.src = pc.images[0];

        mainImage.alt = pc.nom;


        mainContainer.appendChild(mainImage);


        // MINIATURES

        const thumbnails = document.createElement("div");

        thumbnails.className = "thumbnails";


        pc.images.forEach((image, index) => {

            const miniature = document.createElement("img");

            miniature.src = image;

            miniature.alt = pc.nom + " - Vue " + (index + 1);

            miniature.className = "thumbnail";


            // Première miniature active

            if (index === 0) {

                miniature.classList.add("active");

            }


            // CHANGER LA PHOTO PRINCIPALE AU CLIC

            miniature.addEventListener("click", () => {

                mainImage.src = image;

                thumbnails.querySelectorAll(".thumbnail")
                    .forEach(img => img.classList.remove("active"));

                miniature.classList.add("active");

            });


            thumbnails.appendChild(miniature);

        });


        galerie.appendChild(mainContainer);

        galerie.appendChild(thumbnails);


        // INFORMATIONS

        const informations = document.createElement("div");

        informations.className = "product-info";


        const message =
            `Bonjour BAGAYA-Tech, je suis intéressé par le ${pc.nom} à ${pc.prix.toLocaleString("fr-FR")} FCFA.`;


        informations.innerHTML = `

            <h3>${pc.nom}</h3>

            <p>${pc.processeur}</p>

            <p>${pc.ram}</p>

            <p>${pc.stockage}</p>

            <div class="price">
                ${pc.prix.toLocaleString("fr-FR")} FCFA
            </div>

            <a
                href="https://wa.me/226XXXXXXXX?text=${encodeURIComponent(message)}"
                target="_blank"
                class="order-btn">

                Commander sur WhatsApp

            </a>

        `;


        // ASSEMBLAGE DE LA CARTE

        carte.appendChild(galerie);

        carte.appendChild(informations);

        container.appendChild(carte);

    });

}


// =====================================
// FILTRER PAR MARQUE
// =====================================

document.querySelectorAll(".filter").forEach(bouton => {

    bouton.addEventListener("click", () => {

        document.querySelector(".filter.active")
            .classList.remove("active");

        bouton.classList.add("active");

        const marque = bouton.dataset.brand;


        if (marque === "Tous") {

            afficherOrdinateurs(ordinateurs);

        } else {

            const resultat = ordinateurs.filter(
                pc => pc.marque === marque
            );

            afficherOrdinateurs(resultat);

        }

    });

});


// =====================================
// AFFICHAGE INITIAL
// =====================================

afficherOrdinateurs(ordinateurs);