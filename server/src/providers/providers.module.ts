import {Module} from "@nestjs/common";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {RestProviderConnection} from "./pool/rest.provider.connection";
import {Provider} from "./type/provider.type";
import config from "../../config/producers/producers.config";
import {ProvidersService} from "./providers.service";
import {ProvidersController} from "./providers.controller";
import {CountDeliveryInterface} from "./interface/count.delivery.interface";

const providersFactory = {
    provide: 'PROVIDERS',
    useFactory: (config: ConfigService) => {
        let providersConfigs = config.get<Provider[]>('rest.providers')
        let providers: CountDeliveryInterface[] = [];

        if (providersConfigs)
            for (let {name, url, method} of providersConfigs!)
                providers.push(new RestProviderConnection(name, url, method));

        return providers;
    },
    inject: [ConfigService],
}

@Module({
    imports: [ConfigModule.forRoot({
        load: [config]
    })],
    providers: [ProvidersService, providersFactory],
    controllers: [ProvidersController]
})
export class ProvidersModule {

}