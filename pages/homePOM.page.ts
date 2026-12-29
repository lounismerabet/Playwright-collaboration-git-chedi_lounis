import { Page } from "@playwright/test";

export class homePOM {
    readonly page : Page

   
    constructor(P:Page){
        this.page = P;

    }

    //definir les locators 
    element = {
        logoutBtn : () => this.page.locator('#bouton-deconnexion'),

        loginBtn : () => this.page.getByTestId('lien-connexion'),

        

    }

     LogoutClick(){
        return this.element.logoutBtn()

    }

        async loginClick(){
       await   this.element.loginBtn().click()

    }


   

}


