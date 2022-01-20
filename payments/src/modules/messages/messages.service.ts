import { Injectable } from '@nestjs/common';
import { Client, ClientOptions, ClientProxy } from '@nestjs/microservices';

import config from 'src/config';

@Injectable()
export class MessagesService {
  @Client(<ClientOptions>config.microserviceConfig)
  private client: ClientProxy;

  async initModule() {
    await this.client.connect();
  }

  async publishMessages(name: string, data: any) {
    await this.client.send<string>({ cmd: name }, data).subscribe();
  }
}
