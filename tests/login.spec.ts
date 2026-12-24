import {test, expect, Page} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import connexion from '../data/connexion.json';
import users from '../data/users.json';

//Fonction réutilisable --------
test.describe('Login tests', () => {

 
//ajout tag smoke 
  test('Login test', {tag:'@smoke'}, async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login(connexion.username, connexion.password);

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

 /* test('Connexion réussie', async({page}) => {
    await page.goto('https://www.saucedemo.com');
    //await page.locator('#user-name').fill('standard_user'); //selectteur #
    //await page.locator("#password").fill('secret_sauce');  //selectteur #
    //await page.locator("#login-button").click(); //selectteur #
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button').click();

  }); */




  test('Connexion avec un utilisateur bloqué', async({page}) => {
    /*  await page.goto('https://www.saucedemo.com');
      await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
      await page.getByPlaceholder('Password').fill('secret_sauce');
      await page.getByRole('button').click();
      await expect(page.getByRole('alert', { name: 'Epic sadface: Sorry, this user has been locked out.' })).toHaveText('Epic sadface: Sorry, this user has been locked out.'); 
    */
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    await loginPage.login('locked_out_user', 'secret_sauce');
    //await expect(page.getByRole('alert', { name: 'Epic sadface: Sorry, this user has been locked out.' })).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(loginPage.errorMessage).toContainText(' Sorry, this user has been locked out.');
      });


  test('Connexion avec mauvais mot de passe', async({page}) => {
      /*await page.goto('https://www.saucedemo.com');
      await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
      await page.getByPlaceholder('Password').fill('wrong_password');
      await page.getByRole('button').click();
      await page.getByRole('alert', { name: 'Epic sadface: Username and password do not match any user in this service' })
      */
      const loginPage = new LoginPage(page);
      await loginPage.gotosaucedemo();
      await loginPage.login('standard_user', 'wrong_password');
     // await expect(page.getByRole('alert', { name: 'Epic sadface: Username and password do not match any user in this service' })).toHaveText('Epic sadface: Username and password do not match any user in this service');
      await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
  });


   //connexion avec plusieurs users 
   test ('Connexion avec plusieurs utilisateurs', async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotosaucedemo();
    for (const user of users) {
      await loginPage.login(user.username, user.password);
      
      console.log(`Testé avec l'utilisateur: ${user.username} et le mot de passe: ${user.password}`);
      console.log(`Message d'erreur attendu: ${user.error}`);
    }
  });

});