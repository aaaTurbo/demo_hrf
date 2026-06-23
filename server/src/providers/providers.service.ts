import {Inject, Injectable} from "@nestjs/common";
import {RequestDto} from "./dto/request.dto";
import {ResponseDto} from "./dto/response.dto";
import {Offer} from "./type/provider.offer.type";
import {CountDeliveryInterface} from "./interface/count.delivery.interface";

@Injectable()
export class ProvidersService {

    constructor(@Inject('PROVIDERS') private readonly PROVIDERS: CountDeliveryInterface[]) {
    }

    async getOffers(width: number, height: number, weight: number, address: string): Promise<ResponseDto> {

        const
            tasks: Promise<Offer>[] = [],
            request = new RequestDto(width, height, weight, address);

        this.PROVIDERS.forEach(rpc => tasks.push(rpc.count(request)))

        return new ResponseDto(
            (await Promise.allSettled(tasks))
                .filter(o => o.status === 'fulfilled')
                .map(o => o.value)
        )
    }
}