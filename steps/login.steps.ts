import { createBdd } from "playwright-bdd";
import {test, expect} from '../fixtures/pages';

//On donne nos fixtures à cucumber 
const {Given, When, Then} = createBdd(test);

Given ('I am on the login page', async({outilConnexion}) => {
    await outilConnexion.gotosaucedemo();

});

When ('I enter the my username {string}', async({outilConnexion}, username: string) => {
    await outilConnexion.usernameInput.fill(username);
});

When ('I enter my password {string}', async({outilConnexion}, password: string) => {
    await outilConnexion.passwordInput.fill(password);
});

When ('I click on the login button', async({outilConnexion}) => {
    await outilConnexion.loginButton.click();
});

Then ('I should see the products page', async({inventoryPage}) => {
    await expect(inventoryPage.title).toHaveText('Products');
});

Then ('I should see the error message :{string}', async({outilConnexion}, message : string) =>{
    await expect(outilConnexion.errorMessage).toContainText(message);
});