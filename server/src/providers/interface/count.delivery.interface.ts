import { RequestDto } from "../dto/request.dto";
import {Offer} from "../type/provider.offer.type";

export interface CountDeliveryInterface {

    count(request: RequestDto): Promise<Offer>;

}