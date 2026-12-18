import {
  request as playwrightRequest,
  test as base,
  expect,
} from '@playwright/test';
import { environment } from '../../config/environment';
import { BookingApi } from '../api/booking-api';
import { LoginPage } from '../pages/login.page';

type FrameworkFixtures = {
  loginPage: LoginPage;
  bookingApi: BookingApi;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  bookingApi: async ({}, use) => {
    const context = await playwrightRequest.newContext({
      baseURL: environment.restfulBooker.baseUrl,
    });
    await use(
      new BookingApi(
        context,
        environment.restfulBooker.username,
        environment.restfulBooker.password,
      ),
    );
    await context.dispose();
  },
});

export { expect };
