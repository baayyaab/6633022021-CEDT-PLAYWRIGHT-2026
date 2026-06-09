import { Page } from '@playwright/test';

export class AppointmentPage {

  constructor(private page: Page) {}

  async fillAppointment() {

    await this.page.selectOption('#combo_facility', 'Tokyo CURA Healthcare Center');

    await this.page.click('#chk_hospotal_readmission');

    await this.page.check('#radio_program_medicare');

    await this.page.fill('#txt_visit_date', '30/03/2026');
    await this.page.keyboard.press('Enter');   // สำคัญ

    await this.page.fill('#txt_comment', 'Test appointment');

  }

  async book() {
    await this.page.click('#btn-book-appointment');
  }

}