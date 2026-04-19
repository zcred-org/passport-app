import {describe, expect, it} from "vitest";
import Fastify from "fastify";
import {healthRoute} from "./health.route";

describe("health.route", async () => {

    const fastify = Fastify();
    await healthRoute({fastify})

    it("GET /health", async () => {
        fastify.inject({
            method: "GET",
            path: "/health",
        }).then(async (resp) => {
            expect(resp.statusCode).equal(200);
        })
    });
})