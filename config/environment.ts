import dotenv from 'dotenv';

dotenv.config();

export const environment = {
  parabank: {
    baseUrl:
      process.env.PARABANK_BASE_URL ??
      'https://parabank.parasoft.com/parabank/',
    username: process.env.PARABANK_USERNAME,
    password: process.env.PARABANK_PASSWORD,
  },
  restfulBooker: {
    baseUrl:
      process.env.RESTFUL_BOOKER_BASE_URL ??
      'https://restful-booker.herokuapp.com/',
    username: process.env.BOOKER_USERNAME ?? 'admin',
    password: process.env.BOOKER_PASSWORD ?? 'password123',
  },
} as const;
