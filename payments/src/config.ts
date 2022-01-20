import { Transport } from '@nestjs/microservices';

export const REDIS_HOST = process.env.REDIS_HOST || 'redis';
const REDIS_PORT = process.env.REDIS_PORT || '6379';

const DB_USERNAME = process.env.DB_USERNAME || 'mongoadmin';
const DB_PASSWORD = process.env.DB_PASSWORD || 'secret';
const DB_HOST = process.env.DB_HOST || 'database';
const DB_EXTERNAL_PORT = process.env.DB_EXTERNAL_PORT || '27017';
const DB_COLLECTION = (process.env.DB_COLLECTION = 'payments');

export default {
  microserviceConfig: {
    transport: Transport.REDIS,
    options: {
      url: `redis://${REDIS_HOST}:${REDIS_PORT}`,
    },
  },
  mongoDBConnectionString: `mongodb://${DB_USERNAME}:${DB_PASSWORD}@${DB_HOST}:${DB_EXTERNAL_PORT}/${DB_COLLECTION}?authSource=admin`,
};
