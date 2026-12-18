import type { BookingDetails } from '../api/booking-api';

export const createBookingTestData = (): BookingDetails => ({
  firstname: 'Playwright',
  lastname: `Test-${Date.now()}`,
  totalprice: 125,
  depositpaid: true,
  bookingdates: {
    checkin: '2027-01-10',
    checkout: '2027-01-15',
  },
  additionalneeds: 'Framework test booking',
});
