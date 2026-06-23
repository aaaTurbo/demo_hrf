import {CountDeliveryInterface} from '../interface/count.delivery.interface';
import {RequestDto} from "../dto/request.dto";
import {ProviderError} from "../error/ProviderError";
import {ProviderResponseTypeError} from "../error/ProviderResponseTypeError";
import {Offer} from "../type/provider.offer.type";

export class RestProviderConnection implements CountDeliveryInterface {

    constructor(private readonly name: string, private readonly url: string, private readonly method: 'POST' | "GET") {
    }

    async count(request: RequestDto): Promise<Offer> {

        let response: Response;

        if (this.method === "POST") {
            response = await fetch(this.url, {
                method: this.method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request.toJson())
            })
        } else {
            response = await fetch(`${this.url}${request.toUrlParam()}`);
        }

        if (!response?.ok)
            throw new ProviderError(this.name, response.status, response.statusText);

        let sum: number = (await response.json()).sum;

        if (!sum)
            throw new ProviderResponseTypeError(this.name, sum);

        return { providerName: this.name, sum};

    }

}