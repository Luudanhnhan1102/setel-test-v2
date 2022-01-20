import { Injectable } from '@nestjs/common';
import { ClientProxy, Client, ClientOptions } from '@nestjs/microservices';

import config from '../../config/config';

@Injectable()
export class MessagesService {
  @Client(<ClientOptions>config.microservicesConfig)
  private client: ClientProxy;

  async initModule() {
    await this.client.connect();
  }

  async publishMessages(name: string, data: any) {
    await this.client.send<string>({ cmd: name }, data).subscribe();
  }
}
