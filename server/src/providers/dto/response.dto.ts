import {Offer} from "../type/provider.offer.type";

export class ResponseDto {

    constructor(private readonly offers: Offer[]) {
    }

    get data(): Offer[] {
        return this.offers;
    }

}