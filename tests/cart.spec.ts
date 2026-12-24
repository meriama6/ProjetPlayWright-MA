import {test, expect, Page} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {InventoryPage} from '../pages/InventoryPage';
import {CartPage} from '../pages/CartePage';
import {CheckoutPage} from '../pages/Checkoutpage';
import { uniqueName,uniqueLastName, randomPostalCode } from '../helpers/random';

 /* test('Ajout au panier',async({page}) =>{
    await page.goto('https://www.saucedemo.com');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button').click();
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('shopping_cart_badge')).toHaveText('1');
    await page.locator('shopping_cart_link').click(); 
    await expect(page.locator(".cart_item")).toHaveCount(1);

  }); */

test("ajout d'un produit au panier", async({page}) => {   
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);    
    const checkoutPage = new CheckoutPage(page);
    //connexion 
    await loginPage.gotosaucedemo();
    await loginPage.login('standard_user', 'secret_sauce');

    //ajout d'un produit au panier
    await inventoryPage.addBackpackToCart();    
    await expect(inventoryPage.cardBadge).toHaveText('1');

    //ouverture du panier et vérifier que le produit est présent 
    await inventoryPage.openCart();
    await expect(cartPage.item).toHaveCount(1); 

    //clique sur le bouton de checkout
    await cartPage.checkout();  
  
    await checkoutPage.fillInformation(uniqueName('John'),uniqueLastName('Dupont'), randomPostalCode());
    await checkoutPage.finishCheckout();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
}) ;
