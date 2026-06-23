import {IsNumber, IsString} from "class-validator";
import {Type} from "class-transformer";

export class RequestDto {

    @IsNumber()
    @Type(() => Number)
    public width: number;

    @IsNumber()
    @Type(() => Number)
    public height: number;

    @IsNumber()
    @Type(() => Number)
    public weight: number;

    @IsString()
    @Type(() => String)
    public address: string;

    constructor(
        width: number,
        height: number,
        weight: number,
        address: string) {
        this.address = address;
        this.weight = weight;
        this.height = height;
        this.width = width;
    };

    public toUrlParam(): String {

        return `?width=${this.width}&height=${this.height}&weight=${this.weight}&address=${this.address}`;

    }

    public toJson(): Object {

        return {
            width: this.width,
            height: this.height,
            weight: this.weight,
            address: this.address,
        }

    }

}