// Liste des ordinateurs disponibles

const ordinateurs = [

    {
        nom: "Dell Latitude 7320",
        marque: "Dell",
        processeur: "Intel Core i5 11e génération",
        ram: "16 Go RAM",
        stockage: "256 Go SSD",
        prix: 185000,
        image: "images/dell-7320.jpg"
    },

    {
        nom: "HP ProBook 630 G8",
        marque: "HP",
        processeur: "Intel Core i5 11e génération",
        ram: "8 Go RAM",
        stockage: "256 Go SSD",
        prix: 195000,
        image: "images/hp-630-g8.jpg"
    },

    {
        nom: "HP ProBook 430 G8",
        marque: "HP",
        processeur: "Intel Core i5 11e génération",
        ram: "8 Go RAM",
        stockage: "256 Go SSD",
        prix: 185000,
        image: "images/hp-430-g8.jpg"
    },

    {
        nom: "Lenovo ThinkPad T490s",
        marque: "Lenovo",
        processeur: "Intel Core i7 8e génération",
        ram: "32 Go RAM",
        stockage: "512 Go SSD",
        prix: 200000,
        image: "images/lenovo-t490.jpg"
    }

];

const container = document.getElementById("productsContainer");

// Afficher les ordinateurs

function afficherOrdinateurs(liste) {

    container.innerHTML = "";

    liste.forEach(pc => {

        const message = `Bonjour BAGAYA-Tech, je suis intéressé par le ${pc.nom} à ${pc.prix.toLocaleString("fr-FR")} FCFA.`;

        const carte = document.createElement("div");

        carte.className = "product-card";

        carte.innerHTML = `

            <img src="${pc.image}" alt="${pc.nom}">

            <div class="product-info">

                <h3>${pc.nom}</h3>

                <p>${pc.processeur}</p>

                <p>${pc.ram}</p>

                <p>${pc.stockage}</p>

                <div class="price">
                    ${pc.prix.toLocaleString("fr-FR")} FCFA
                </div>

                <a href="https://wa.me/226XXXXXXXX?text=${encodeURIComponent(message)}"
                   target="_blank"
                   class="order-btn">
                   Commander sur WhatsApp
                </a>

            </div>
        `;

        container.appendChild(carte);

    });

}

// Filtrage par marque

document.querySelectorAll(".filter").forEach(bouton => {

    bouton.addEventListener("click", () => {

        document.querySelector(".filter.active").classList.remove("active");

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

// Affichage initial

afficherOrdinateurs(ordinateurs);