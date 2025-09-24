import './style.css'
import CompteBancaire from "./compteBancaire.js";

const compteCree= document.getElementById("id_nom");

const compteChoisi= document.getElementById("id_compte");
const montantChoisi= document.getElementById("id_montant");
const crédit= document.getElementById("boutonCréditer");
const compteSource= document.getElementById("id_comptesource");
const compteCible= document.getElementById("id_comptecible");
const montantViré= document.getElementById("id_montantvire");
const creation= document.getElementById("boutonCréer");
const retrait= document.getElementById("boutonRetirer");
const virement= document.getElementById("boutonVirer");


//Créer les comptes (tableau CompteBancaire)
const comptes = [];

creation.addEventListener("click",function() {
    comptes.push(new CompteBancaire(compteCree.value))
    console.log(comptes)
    });

crédit.addEventListener("click",function() {
    for (let i=0;i<comptes.length; i++) {
        if (compteChoisi.value==comptes[i].nom) {    
                console.log("ok");
            comptes[i].crediter(parseInt(montantChoisi.value));
            console.log(comptes[i]);
        }
       
        }
    });

retrait.addEventListener("click",function() {
    for (let i=0;i<comptes.length; i++) {
        if (compteChoisi.value==comptes[i].nom) {    
            comptes[i].retirer(parseInt(montantChoisi.value));
            console.log(comptes[i]);
            }
        }
    console.log(comptes);
});

virement.addEventListener("click",function() {
    for (let i=0;i<comptes.length; i++) {
        if (compteSource.value==comptes[i].nom && compteCible.value==comptes[i].nom) {    
            comptes[i].virer(parseInt(montantViré.value));
            console.log(comptes[i]);
            }
        }
    console.log(comptes);
});
    