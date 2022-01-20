import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PaymentsModule } from './modules/payments/payments.module';
import config from './config';
@Module({
  imports: [
    PaymentsModule,
    MongooseModule.forRoot(config.mongoDBConnectionString, {
      autoCreate: true,
    }),
  ],
})
export class AppModule {}
