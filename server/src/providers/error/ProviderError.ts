export class ProviderError extends Error {

    constructor(name: string, code: number, status: string) {
        super(`[${name}] Provider Error! Answered: ${code} — ${status}`);
    }

}