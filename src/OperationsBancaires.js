import CompteBancaire from './Banque.js';
const compte1 = new CompteBancaire("Alex",1000);
const compte2 = new CompteBancaire("Marco",1000);
const compte3 = new CompteBancaire("Clovis",1000);

console.log("salut");
console.log("Le compte de "+ compte1.Id+" est maintenant de "+ compte1.credit(200)+" euros.");

console.log("Le compte de "+ compte2.Id+" est maintenant de "+ compte2.debit(1000)+" euros.")