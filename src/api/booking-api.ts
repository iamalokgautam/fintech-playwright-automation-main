import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingDetails {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export interface BookingRecord {
  bookingid: number;
  booking: BookingDetails;
}

export class BookingApi {
  private token?: string;

  constructor(
    private readonly request: APIRequestContext,
    private readonly username: string,
    private readonly password: string,
  ) {}

  async authenticate(): Promise<string> {
    if (this.token) {
      return this.token;
    }

    const response = await this.request.post('auth', {
      data: { username: this.username, password: this.password },
    });
    if (!response.ok()) {
      throw new Error(
        `Restful Booker authentication failed (${response.status()}): ${await response.text()}`,
      );
    }

    const body: unknown = await response.json();
    if (
      typeof body !== 'object' ||
      body === null ||
      !('token' in body) ||
      typeof body.token !== 'string'
    ) {
      throw new Error('Restful Booker authentication response did not contain a token.');
    }

    this.token = body.token;
    return this.token;
  }

  createBooking(booking: BookingDetails): Promise<APIResponse> {
    return this.request.post('booking', { data: { ...booking } });
  }

  getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`booking/${bookingId}`);
  }

  async updateBooking(
    bookingId: number,
    booking: BookingDetails,
  ): Promise<APIResponse> {
    const token = await this.authenticate();
    return this.request.put(`booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
      data: { ...booking },
    });
  }

  async deleteBooking(bookingId: number): Promise<APIResponse> {
    const token = await this.authenticate();
    return this.request.delete(`booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
  }
}
