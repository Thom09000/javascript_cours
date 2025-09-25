import { apiKey } from './env';

// const { createElement } = require("react"); ??????????? s'est mis eul ??

// Elements attrapés du HTML-------------------------------------------------------
const blocMeteo=document.getElementById("bloc_meteo");
const inputVille=document.getElementById("city");
const boutonChargement=document.getElementById("charger");


// bloc meteo cree pour le HTML, ses caractéristiques et sa mise en apparition -----------------------------------------------------

const box=document.createElement("div");
    box.style.display="flex";
    box.style.flexDirection="column";

blocMeteo.appendChild(box);

// bloc titre h2 cree pour le HTML, ses caractéristiques et sa mise en apparition -----------------------------------------------------

for (let i=1; i<4; i++) {
    const divh2=document.createElement("h2");

    divh2.textContent="";
    divh2.style.width="auto";
    divh2.style.height="10vh";
    divh2.style.backgroundColor="grey";
    divh2.style.textAlign="center";
    divh2.style.alignContent="center";
    divh2.style.paddingTop="20px";
    divh2.style.paddingBottom="20px";
    divh2.setAttribute("id", "id_title"+i);

    box.appendChild(divh2);
}

const divH2Id1=document.getElementById("id_title1");
const divH2Id2=document.getElementById("id_title2");
const divH2Id3=document.getElementById("id_title3");

console.log(divH2Id1)

// Mise en place API OpenWeather-------------------------------------------------

const getMeteoJson = async (city) =>{
	return await fetch('https://api.openweathermap.org/data/2.5/weather?q='+city+'&fdggfdsgdfg&appid=' + apiKey)
		.then(response => {
// Test de la reponse API--------------------------------------------------------
            if (response.status==200)
            {
			return response.json();
            }
            if (response.status!=200) {
// dont/retour de la reponse API----------------------------------------------------------
            return response
            }
		});
}

//Appel de la méthode (traitement)------------------------------------------------------


boutonChargement.addEventListener("click", function () {
    getMeteoJson(inputVille.value).then(json/*nom que l'on veut mettre*/ => {

        if (inputVille.value!="") {
            if (json.status == undefined) {
                // console.log(json.name)
                divH2Id1.innerText=json/*rmettre nom mis dans le then, pareil pour le reste dans le listener*/.name;
                divH2Id2.innerText="La température moyenne est de "+(Math.round(json.main.temp-273,15))+" C°";
                divH2Id3.innerText="Au global, le temps sera ainsi : "+json.weather[0].description;
                console.log(json.description);
            }
            else {
            divH2Id1.innerText="La ville n'existe pas";
            divH2Id2.innerText="";
            divH2Id3.innerText="";

            }
        }

        // else if (inputVille.value=="") {
        //     divH2Id1.innerText="Le champs est vide";
        // };

    });

});






