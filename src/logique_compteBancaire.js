import CompteBancaire from "./compteBancaire.js";
import * as tools from './tools.js';

function wash (valeurInput) { 
   return DOMPurify.sanitize(valeurInput);
}


//Récupération des élèments du DOM

// PARTIE AJOUTER UN COMPTE ----------------------------------------------------------
const nomCompte = document.querySelector('#id_nom');
const btCreate = document.querySelector('#id_create');

// PARTIE OPERATION DU COMPTE --------------------------------------------------------
const compteOperation = document.querySelector('#id_compte');
const montantOperation = document.querySelector('#id_montant');
const btCrediter = document.querySelector('#id_crediter');
const btRetirer = document.querySelector('#id_retirer');

// PARTIE VIREMENT DU COMPTE -----------------------------------------------------------
const compteSource = document.querySelector('#id_source');
const compteCible = document.querySelector('#id_cible');
const montantVirement = document.querySelector('#id_montant_virement');
const btVirement = document.querySelector('#id_virement');

// PARTIE SOLDE DE TOUS LES COMPTES -------------------------------------------------
const message = document.querySelector('#id_message');

const btSolde = document.querySelector('#id_solde');

//Tableau de comptes bancaires
const comptes = [];

//1 Créer un compte (CompteBancaire)

//écouteur événement sur le bouton créer un compte
btCreate.addEventListener('click', () => {
            const pureCompte=wash(nomCompte.value);
    try {
        //test si le champs id_nom est remplis

        if (pureCompte === "") {
            throw new Error(`Le champ nom est vide veuillez le remplir`);
            
        }
        //test si le compte existe déja
        if (tools.isCompteBancaireExist(comptes, pureCompte)) {
            throw new Error(`Le compte ${pureCompte} existe déja`);
        }
                    
        //Ajout du compte bancaire au tableau (comptes)
        comptes.push(new CompteBancaire(pureCompte));
        //Afficher le message
        message.innerText = `Le compte ${pureCompte} a été ajouté`;
        tools.messageColorValid(message);
    } catch (error) {
        message.innerText = error.message;
        tools.messageColorError(message);
    }
    //vider les champs du formulaire
    tools.clearInput();
    //vider la zone de message
    tools.resetMessage(message);

    console.log(comptes)
    console.log("Le nombre de comptes du tableau est de "+ comptes.length)
});

//2 Opérations sur compte bancaire (credit et retrait) du tableau (comptes)

//2.1 créditer le compte

//écouteur d'événement sur le bouton créditer
btCrediter.addEventListener('click', () => {
    try {
        //test si les 2 champs sont remplis
        let pureCompteOperation=wash(compteOperation.value);
        let pureMontantOperation=wash(montantOperation.value);
        if (pureCompteOperation === "" || pureMontantOperation === "") {
            throw new Error(`Veuillez renseigner les 2 champs nom et montant`);
        }
        //test si le montant n'est pas un nombre
        if (isNaN(pureMontantOperation)) {
            throw new Error(`Le montant à créditer : ${pureMontantOperation} n'est pas un nombre`);
        }
        //Test si le compte n'existe pas
        if (!tools.isCompteBancaireExist(comptes, pureCompteOperation)) {
            throw new Error(`Le compte ${pureCompteOperation} n'existe pas`);
        }
        //Opération credit du montant du compte
        //Récupérer le compte bancaire
        const compte = tools.trouverCompteParNom(comptes, pureCompteOperation);
        //Opération de credit du montant
        compte.credit(parseFloat(pureMontantOperation));
        //Message de confirmation
        message.innerText = `Le compte : ${pureCompteOperation} à été crédité de : ${pureMontantOperation} €, 
        ${compte.afficherCompte()}`;
        tools.messageColorValid(message);
    } catch (error) {
        message.innerText = error.message;
        tools.messageColorError(message);
    }
    //vider les champs du formulaire
    tools.clearInput();
    //vider la zone de message
    tools.resetMessage(message);
});

//2.2 retirer du compte

//écouteur d'événement sur le bouton retirer
btRetirer.addEventListener('click', () => {
    let pureCompteOperation=wash(compteOperation.value);
    let pureMontantOperation=wash(montantOperation.value);
    try {
        //test si les 2 champs sont remplis
        if (pureCompteOperation === "" || pureMontantOperation === "") {
            throw new Error(`Veuillez renseigner les 2 champs nom et montant`);
        }
        //test si le montant n'est pas un nombre
        if (isNaN(pureMontantOperation)) {
            throw new Error(`Le montant à retirer : ${pureMontantOperation} n'est pas un nombre`);
        }
        //Test si le compte n'existe pas
        if (!tools.isCompteBancaireExist(comptes, pureCompteOperation)) {
            throw new Error(`Le compte ${pureCompteOperation} n'existe pas`);
        }
        //Opération retrait du montant du compte
        //Récupérer le compte bancaire
        const compte = tools.trouverCompteParNom(comptes, pureCompteOperation);
        //Opération de retrait du montant
        compte.retrait(parseFloat(pureMontantOperation));
        //Message de confirmation
        message.innerText = `Le compte : ${pureCompteOperation} à été retirer de : ${pureMontantOperation} €, 
        ${compte.afficherCompte()}`;
        tools.messageColorValid(message);
    } catch (error) {
        message.innerText = error.message;
        tools.messageColorError(message);
    }
    //vider les champs du formulaire
    tools.clearInput();
    //vider la zone de message
    tools.resetMessage(message);
});

//3 virement entre compte bancaire

//écouteur sur le bouton virement
btVirement.addEventListener('click', () => {
    try {
        let pureCompteSource=wash(compteSource.value);
        let pureCompteCible=wash(compteCible.value);
        let pureMontantVirement=wash(montantVirement.value);
        //test si les champs ne sont remplis
        if (pureCompteSource === "" || pureCompteCible === "" || pureMontantVirement === "") {
            throw new Error(`Veuillez renseigner les 3 champs compte cible, compte source et montant du virement`);
        }
        //test si me montant n'est pas un nombre
        if (isNaN(pureMontantVirement)) {
            throw new Error(`Le montant à retirer : ${pureMontantVirement} n'est pas un nombre`);
        }
        //test si le compte source n'existe pas
        if (!tools.isCompteBancaireExist(comptes, pureCompteSource)) {
            throw new Error(`Le compte ${pureCompteSource} n'existe pas`);
        }
        //test si me compte cible n'existe pas
        if (!tools.isCompteBancaireExist(comptes, pureCompteCible)) {
            throw new Error(`Le compte ${pureCompteCible} n'existe pas`);
        }
        //Opération de virement entre compte bancaire
        //Compte source
        const source = tools.trouverCompteParNom(comptes, pureCompteSource);
        //Compte cible
        const cible = tools.trouverCompteParNom(comptes, pureCompteCible);
        //opération de virement
        source.virement(parseFloat(pureMontantVirement), cible);
        //Message de confirmation
        message.innerText = `Le compte : ${source.nom} a viré la somme de : ${pureMontantVirement} € à ${cible.nom}. 
        ${source.afficherCompte()},  
        ${cible.afficherCompte()}
        `;
        tools.messageColorValid(message);
    } catch (error) {
        message.innerText = error.message;
        tools.messageColorError(message);
    }
    //vider les champs du formulaire
    tools.clearInput();
    //vider la zone de message
    tools.resetMessage(message);
});

//4 solde des comptes
btSolde.addEventListener('click', () => {
    try {
        //test si le tableau est vide
        if (comptes.length === 0) {
            throw new Error(`Il n'y à pas de compte enregistré`);
        }
        //Boucle pour afficher tous les comptes
        comptes.forEach(compte =>{
            message.innerText += `${compte.afficherCompte()} \n`;
        });
        tools.messageColorValid(message);
    } catch (error) {
        message.innerText = error.message;
        tools.messageColorError(message);
    }
    //vider la zone de message
    tools.resetMessage(message);
});