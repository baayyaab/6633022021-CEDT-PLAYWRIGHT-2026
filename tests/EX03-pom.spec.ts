import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { AppointmentPage } from '../pages/appointment.page';

test('make appointment', async ({ page }) => {

  const login = new LoginPage(page);
  const appointment = new AppointmentPage(page);

  await login.open();
  await login.clickMakeAppointment();
  await login.login();

  await appointment.fillAppointment();
  await appointment.book();

  await expect(page.locator('#summary')).toBeVisible();

});