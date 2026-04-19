import {createContext} from "./context.js";

export class App {

    constructor(private readonly context: Awaited<ReturnType<typeof createContext>>) {}

    async start() {
        this.context.fastify.listen({
            port: this.context.config.port,
            host: this.context.config.host
        });
    }
}