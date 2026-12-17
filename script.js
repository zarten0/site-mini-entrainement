
//----------------------------Actualitées--------------------------------------------------------------//

const search_bar = document.getElementById("search_bar")
const zoneActualites = document.getElementById("actualites")
const zoneSommaire = document.getElementById("sommaire")
const buttonSommaire = document.getElementById("button_sommaire")

fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic")
    .then(reponse => reponse.json())
    .then(donnees => {

        console.log(donnees)

        buttonSommaire.addEventListener("click", () => {    

            if (zoneSommaire.innerHTML === "") {

                donnees.forEach((index) => {

                    const affichage = `
                        <div class="apod_sommaire">
                            <h3 class="apod_title_sommaire">${index.title}</h3>
                            <p class="apod_date_sommaire">${index.date}</p>
                        </div>
                        <hr>`

                    zoneSommaire.insertAdjacentHTML("beforeend", affichage)
                })

                buttonSommaire.textContent = "Masquer le sommaire"

            } else {
                zoneSommaire.innerHTML = ""
                buttonSommaire.textContent = "Afficher le sommaire"
            }
        })
            
        buttonSommaire.dispatchEvent(new Event("click"))        

        search_bar.addEventListener("input", () => {

            zoneActualites.innerHTML = ""

            if (search_bar.value === "") {

                donnees.forEach((index) => {

                    const affichage = 
                    `
                    <h3 class="apod_title">${index.title}</h3>
                    <p class="apod_date">${index.date}</p>
                    <div class="apod_img_descritpion">
                        <img class="apod_img" src="${index.hdurl}">
                        <p class="apod_description">${index.explanation}</p>
                    </div>
                    <div class="apod_credit_copyright">
                        <p class="apod_credit">Credit : ${index.credit}</p>
                        <p class="apod_copyright">Copyright : ${index.copyright}</p>
                    </div>
                    <p class="apod_alt">${index.alt}</p>
                    <p class="apod_url">${index.url}</p>
                    <hr> `

                    zoneActualites.insertAdjacentHTML("beforeend",affichage)

                })

            } else {

                const recherche = search_bar.value.toLowerCase()

                const display_filter = donnees.filter((donne) => donne["title"].toLowerCase().includes(recherche))

                display_filter.forEach((recherche) => {

                    const affichage = 
                    `
                    <h3 class="apod_title">${recherche.title}</h3>
                    <p class="apod_date">${recherche.date}</p>
                    <div class="apod_img_descritpion">
                        <img class="apod_img" src="${recherche.hdurl}">
                        <p class="apod_description">${recherche.explanation}</p>
                    </div>
                    <div class="apod_credit_copyright">
                        <p class="apod_credit">Credit : ${recherche.credit}</p>
                        <p class="apod_copyright">Copyright : ${recherche.copyright}</p>
                    </div>
                    <p class="apod_alt">${recherche.alt}</p>
                    <p class="apod_url">${recherche.url}</p>
                    <hr> `

                    zoneActualites.insertAdjacentHTML("beforeend",affichage)

                })
            }
        })

        search_bar.dispatchEvent(new Event("input"))

    })
    .catch(erreur => {
        console.log("Erreur :", erreur)
    })



//--------------------------------Acceuil--------------------------------------------------------------//

fetch("info.json")
    .then(reponse => reponse.json())
    .then(donnees => {
        const zoneNotion = document.getElementById("notion")
        console.log(donnees);
        donnees.forEach(index => {
            
            zoneNotion.insertAdjacentHTML("beforeend",
            `
            <h2 class="theme">${index.title}</h2><br>

            <div class="text_img">
                <p class="texte">
                    ${index.description}
                </p>
                <img class="img" src="${index.img}" width="400">
            </div>
            <hr>

            `);
        });
    })
    .catch(erreur => {
        console.log("Erreur :", erreur);
    }); 