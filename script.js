//const btn = document.querySelector('.button_afficher');

//btn.addEventListener('click', () => btn.classList.toggle('active'));

fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic")
    .then(reponse => reponse.json())
    .then(donnees => {
        const zoneActualites = document.getElementById("actualites")
        console.log(donnees);
        donnees.forEach(index => {
            
            zoneActualites.insertAdjacentHTML("beforeend",
            `
                <h3 class="apod_title" >${index.title}</h3>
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
                <hr>
            `);
        });
    })
    .catch(erreur => {
        console.log("Erreur :", erreur);
    });
    

