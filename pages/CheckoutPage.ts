import {Page,Locator} from '@playwright/test';

export class CheckoutPage {
    page : Page;
    firstName : Locator;
    lastName : Locator;
    postalCode : Locator;
    continueButton : Locator;
    finishButton : Locator;
    completeHeader : Locator;

    constructor(page : Page){
        this.page = page;
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
    }   

    async fillInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
        await this.continueButton.click();
    }
    
    //Finish checkout
    async finishCheckout() {
        await this.finishButton.click();
    }
}
