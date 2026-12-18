import { test, expect } from '../../src/fixtures/test-fixtures';
import {
  type BookingDetails,
  type BookingRecord,
} from '../../src/api/booking-api';
import { createBookingTestData } from '../../src/test-data/booking';

function isBookingRecord(value: unknown): value is BookingRecord {
  if (typeof value !== 'object' || value === null || !('bookingid' in value)) {
    return false;
  }

  return (
    typeof value.bookingid === 'number' &&
    'booking' in value &&
    typeof value.booking === 'object' &&
    value.booking !== null
  );
}

test('creates, reads, updates, and deletes a booking', async ({ bookingApi }) => {
  const originalBooking = createBookingTestData();
  const updatedBooking: BookingDetails = {
    ...originalBooking,
    totalprice: originalBooking.totalprice + 25,
    additionalneeds: 'Updated framework test booking',
  };
  let bookingId: number | undefined;
  let operationError: unknown;
  let operationFailed = false;

  try {
    const createResponse = await bookingApi.createBooking(originalBooking);
    expect(createResponse.status()).toBe(200);
    const created: unknown = await createResponse.json();
    expect(isBookingRecord(created)).toBe(true);
    if (!isBookingRecord(created)) {
      throw new Error('Booking creation response did not contain a booking id.');
    }
    bookingId = created.bookingid;

    const readResponse = await bookingApi.getBooking(bookingId);
    expect(readResponse.status()).toBe(200);
    await expect(readResponse.json())
      .resolves.toMatchObject({ ...originalBooking });

    const updateResponse = await bookingApi.updateBooking(
      bookingId,
      updatedBooking,
    );
    expect(updateResponse.status()).toBe(200);
    await expect(updateResponse.json())
      .resolves.toMatchObject({ ...updatedBooking });
  } catch (error) {
    operationFailed = true;
    operationError = error;
  }

  if (bookingId !== undefined) {
    try {
      const deleteResponse = await bookingApi.deleteBooking(bookingId);
      expect([200, 201]).toContain(deleteResponse.status());
    } catch (cleanupError) {
      if (operationFailed) {
        throw new AggregateError(
          [operationError, cleanupError],
          'Booking operation and cleanup both failed.',
        );
      }
      throw cleanupError;
    }
  }

  if (operationFailed) {
    throw operationError;
  }
});
