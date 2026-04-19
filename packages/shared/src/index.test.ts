import {describe, it, expect} from "vitest";
import {Passport, PassportZkProgram, PrivateZkInput, toPrivateZkInput, toPublicZkInput} from "./index";
import {Poseidon} from "o1js";

describe("PassportZkProgram", async () => {

    it("execute", async () => {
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
        console.log(proofJson)
        const zkProof = await PassportZkProgram.Proof.fromJSON(proofJson);
        const isVerified = await PassportZkProgram.verify(zkProof);
        expect(isVerified).toBeTruthy();
    }, 600000)
});