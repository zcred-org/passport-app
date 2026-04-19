import {Conf, EnvConf} from "./config.js";
import Fastify from 'fastify';
import {healthRoute} from "./route/health.route.js";
import {proofVerifyRoute} from "./route/proof-verify.route.js";
import {PassportZkProgram} from "shared";




export async function createContext(conf?: Conf) {
    const config: Conf = conf || new EnvConf();
    const fastify = Fastify({
        logger: true
    });

    const context = {
        config,
        fastify
    } as const;

    await healthRoute(context);
    await proofVerifyRoute(context);
    await PassportZkProgram.compile({forceRecompile: true});
    return context
}

