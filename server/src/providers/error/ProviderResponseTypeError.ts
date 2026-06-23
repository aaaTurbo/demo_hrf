export class ProviderResponseTypeError extends Error {

    constructor(readonly name: string, readonly value: any) {
        super(`[${name}] Provider answered with value ${value}`);
    }

}