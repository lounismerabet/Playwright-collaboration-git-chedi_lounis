import { Page } from "@playwright/test";

export class loginPom {
    readonly page : Page

   
    constructor(P:Page){
        this.page = P;

    }

    //definir les locators 
    element = {
        email : () => this.page.getByTestId('champ-email'),
        password : () => this.page.getByTestId('champ-password'),
        seConnecterBtn : () => this.page.getByTestId('bouton-connexion'),
         msgerr: () => this.page.getByTestId('message-erreur-texte')

        

    }

    //définir les méthodes(actions)
    async remplirUserName(email:string){
        await this.element.email().fill(email)
        
    }
    async remplirPassword(pwd:string){
        await this.element.password().fill(pwd)
    }
    //si y a pas de jdd on laisse () vide 
    async clickLogin(){
        await this.element.seConnecterBtn().click()

    }

    async seConnecter(user:string,pwd:string){
        await this.remplirUserName(user)
        await this.remplirPassword(pwd)
        await this.clickLogin()
    }

       getMsgError() {
      return this.element.msgerr()
   }


   

}

