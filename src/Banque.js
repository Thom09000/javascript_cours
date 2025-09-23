export default class CompteBancaire {
    constructor (nom_compte, argent_compte) {
        this.Id=nom_compte;
        this.argent=argent_compte;
    };

    
    credit(n) {
        if (n>=0) {
            return this.argent=this.argent+n;
        }
        else {
            throw new Error("Les crédit négatifs ne sont pas autorisés");  
        } 
    };  


    debit(n) {
        if (n<=this.argent) {
        return this.argent=this.argent-n;
    }
        else { 
        throw new Error("Vous n'avez pas assez d'argent");
    }
};


     virement(compteReceveur, n) {
        this.debit(n);
        compteReceveur.credit(n);
    };

};