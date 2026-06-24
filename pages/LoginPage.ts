import {Page} from "@playwright/test"

export class LoginPage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async sauceDemoLogin(username = process.env.TEST_USERNAME!, password = process.env.TEST_PASSWORD!){
        await this.page.getByRole('textbox', {name: 'Username'}).fill(username)
        await this.page.getByRole('textbox', {name: 'Password'}).fill(password)
        await this.page.getByRole('button', {name: 'Login'}).click()
    }
}

