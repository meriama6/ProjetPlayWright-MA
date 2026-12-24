import {test, expect, Page} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {priceToNumber} from '../helpers/price'
import connexion from '../data/connexion.json';
import {InventoryPage} from '../pages/InventoryPage';

  test('le sac coute moins de 50 $ ', async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login(connexion.username, connexion.password);
    const inventoryPage = new InventoryPage(page);
    const text = await inventoryPage.text.textContent();
    const price = priceToNumber(text||'');
    expect(price).toBeLessThan(50);
    console.log('Prix du sac à dos :', price);
  });
