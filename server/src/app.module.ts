import {Module} from '@nestjs/common';
import {ProvidersModule} from "./providers/providers.module";
import {AppController} from "./app.controller";

@Module({
    imports: [ProvidersModule],
    controllers: [AppController],
})
export class AppModule {
}
