import {test,expect} from "@playwright/test";
import { loginPom } from "../pages/loginPom.page";
import { homePOM } from "../pages/homePOM.page";


let lp : loginPom
let hp : homePOM


test.beforeEach("login valide",async({page})=>{


    await page.goto("https://adjuge.thrundrz.fr/")
    lp = new loginPom(page)
    hp = new homePOM(page)

})
test("login valide",async({page})=>{
    
    await hp.loginClick()

    await lp.seConnecter("membre1@adjuge.test","Password123!")
    await expect(page).toHaveURL("https://adjuge.thrundrz.fr")
    await expect( hp.LogoutClick()).toBeVisible()
    
})

//chedi
/// lounis


test("login invalid", async ({ page }) => {
    await hp.loginClick()
    await lp.seConnecter("cdhj@fd.com","invalidmdp")

    await expect(lp.getMsgError()).toBeVisible()



})
