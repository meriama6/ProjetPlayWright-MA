//import {test as base} from '@playwright/test';
import {test as base} from 'playwright-bdd';
import{LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import{CartPage} from '../pages/CartePage';
import {CheckoutPage} from '../pages/Checkoutpage';


//1 Liste de nos fixtures et leur type 
type MyFixtures = {
    outilConnexion : LoginPage;
    inventoryPage :  InventoryPage;
    cartPage : CartPage;
    checkoutPage : CheckoutPage;


};

//2 On etend le test de playwright
export const test = base.extend<MyFixtures>({
    outilConnexion: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
});


    //3.On ré-exporte expect pout tout importer d'ici 
    export { expect } from '@playwright/test';