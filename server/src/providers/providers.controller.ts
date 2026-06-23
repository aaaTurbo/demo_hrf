import {Controller, Get, Inject, Query} from "@nestjs/common";
import {ApiOperation, ApiQuery, ApiTags, getSchemaPath} from "@nestjs/swagger";
import {RequestDto} from "./dto/request.dto";
import {ProvidersService} from "./providers.service";

@ApiTags('Providers')
@Controller("providers")
export class ProvidersController {

    constructor(@Inject(ProvidersService) private providersService: ProvidersService) {
    }

    @Get('offers')
    @ApiOperation({ summary: 'Request offers from providers' })
    @ApiQuery({ name: 'width', required: true, type: Number })
    @ApiQuery({ name: 'height', required: true, type: Number })
    @ApiQuery({ name: 'weight', required: true, type: Number })
    @ApiQuery({ name: 'address', required: true, type: String })
    offers(@Query() params: RequestDto) {

        return this.providersService.getOffers(params.width, params.height, params.weight, params.address);

    }

}