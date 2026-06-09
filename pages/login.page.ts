import { Page } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://katalon-demo-cura.herokuapp.com/');
  }

  async clickMakeAppointment() {
    await this.page.getByText('Make Appointment').click();
  }

  async login() {
    await this.page.fill('#txt-username', 'John Doe');
    await this.page.fill('#txt-password', 'ThisIsNotAPassword');
    await this.page.click('#btn-login');
  }

}