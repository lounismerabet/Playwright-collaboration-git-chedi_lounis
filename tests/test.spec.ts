import {test,expect} from "@playwright/test";
import { loginPom } from "../pages/loginPom.page";
import { homePOM } from "../pages/homePOM.page";


let lp : loginPom
let hp : homePOM
let acc: HomePage
let cnx: LoginPage

test.beforeEach("login valide",async({page})=>{


    await page.goto("https://adjuge.thrundrz.fr/")
    lp = new loginPom(page)
    hp = new homePOM(page)

})
test("login valide",async({page})=>{
    
    await hp.loginClick()

    await lp.seConnecter("membre1@adjuge.test","Password123!")
    await expect(page).toHaveURL("https://adjuge.thrundrz.fr")
    await expect(await hp.LogoutClick()).toBeVisible()
    
})




test(" login invalid", async ({ page }) => {
    await acc.clickConnexion()
    await cnx.saisirEmail("membrde@test.com")
    await cnx.saisirMdp("Prd123!")
    await cnx.clickSConncter()

    await expect(cnx.getMsgError()).toBeVisible()



})
