import {describe, expect, it} from "vitest";
import {createContext} from "./context";
import {App} from "./app";
import {Passport, PassportZkProgram, toPrivateZkInput, toPublicZkInput} from "shared";
import {Poseidon} from "o1js";

describe("App", async () => {
    const context = await createContext({
        host: "localhost",
        port: 8080,
    });
    const app = new App(context);
    const fastify = context.fastify;

    it("POST /proof/verify", async () => {
        await PassportZkProgram.compile({forceRecompile: true});
        const passport: Passport = {
            type: "P",
            issuingCountry: "RUS",
            passportNumber: "650411956",
            sex: "M",
            surname: "DESHEVOV",
            firstname: "PAVEL",
            dateOfBirth: new Date("2000-08-05"),
            dateOfExpiry: new Date("2029-03-25"),
            nationality: "RUS"
        };
        const privateInput = toPrivateZkInput(passport);
        const publicZkInput = toPublicZkInput({
            hash: Poseidon.hash(privateInput.toFields()).toJSON(),
            now: new Date(),
            chainAddress: `0x25C203E6503c5bc3f1327D50eA063D683d70A236`
        });
        const {proof} = await PassportZkProgram.execute(publicZkInput, privateInput);
        const proofJson = proof.toJSON();
        await fastify.inject({
            path: "/proof/verify",
            method: "POST",
            body: proofJson
        }).then((resp) => {
            expect(resp.statusCode).eq(200);
            const verified = JSON.parse(resp.body).verified;
            expect(verified).toBeTruthy();
        })
    });
}, 60000)