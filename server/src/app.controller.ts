import {Controller, Get, HttpStatus} from "@nestjs/common";
import {ApiOperation, ApiTags} from "@nestjs/swagger";

@ApiTags('API')
@Controller()
export class AppController {

    @Get('healthy')
    @ApiOperation({ summary: 'Healthy' })
    ok() {
        return HttpStatus.OK;
    }

}