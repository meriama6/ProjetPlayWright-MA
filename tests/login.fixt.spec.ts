import {test, expect} from '../Fixtures/pages';

test('connexion avec fixture', async({outilConnexion, inventoryPage, cartPage, checkoutPage }) => { 
    await outilConnexion.gotosaucedemo();
    await outilConnexion.login('standard_user', 'secret_sauce');    
    await expect(outilConnexion.page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cardBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.item).toHaveCount(1); 
    await cartPage.checkout();

    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.finishCheckout();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');

});
