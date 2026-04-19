import {z} from "zod";
import {InternalErr} from "./errors.js";
import dotenv from 'dotenv';
import {resolve} from 'path';

const Conf = z.object({
    HOST: z.string(),
    PORT: z.string()
}).transform((it) => ({
    host: it.HOST,
    port: Number(it.PORT)
}));
export type Conf = z.infer<typeof Conf>;

export const ConfigErrTitle = z.enum([
    "config.parameter.invalid",
]);

export class ConfErr extends InternalErr {
    constructor(private opt: { title: z.infer<typeof ConfigErrTitle>, detail?: any }) {
        super(opt)
    }

    get title(): z.infer<typeof ConfigErrTitle> {
        return this.opt.title;
    }
}

export class EnvConf implements Conf {

    private readonly conf: Conf;

    constructor() {
        try {
            this.conf = Conf.parse(process.env);
        } catch (e) {
            throw new ConfErr({title: "config.parameter.invalid", detail: e});
        }
    }

    get host() {
        return this.conf.host
    };

    get port() {
        return this.conf.port
    };

}
