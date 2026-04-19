import {FastifyInstance} from "fastify";

export async function healthRoute(context: {
    fastify: FastifyInstance
}) {
    const fastify = context.fastify;

    fastify.get("/health", (req, resp) => {
        return resp.status(200).send({status: "ok"});
    });
}