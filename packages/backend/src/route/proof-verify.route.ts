import {FastifyInstance} from "fastify";
import {JsonProof, PassportZkProgram} from "shared"

export async function proofVerifyRoute(context: {
    fastify: FastifyInstance;
}) {
    const fastify = context.fastify;

    fastify.post<{
        Body: JsonProof
    }>("/proof/verify", async (req, resp) => {
        const jsonProof = req.body;
        const proof = await PassportZkProgram.Proof.fromJSON(jsonProof);
        const verified = await PassportZkProgram.verify(proof);
        return {verified};
    });
}