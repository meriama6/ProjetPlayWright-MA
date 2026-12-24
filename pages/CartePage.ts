import {Page,Locator} from '@playwright/test';

export class CartPage {
    page : Page;
    item : Locator;
    checkoutButton : Locator;

    constructor(page : Page){
        this.page = page;
        this.item = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
    }   

    async checkout() {
        await this.checkoutButton.click();
    }
}