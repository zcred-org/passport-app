import {describe, it} from "vitest";
import {AdultProg, Input} from "./adult.prog";
import {Field, Poseidon, ZkProgram} from "o1js";
import Proof = ZkProgram.Proof;

describe("", async () => {
    it("", async () => {
        const {verificationKey} = await AdultProg.compile({forceRecompile: true});
        const age = Field(25);
        const ageHash = Poseidon.hash([age]);
        const proof = await AdultProg.run(new Input({hash: ageHash}), age);
        console.log("Proof");
        console.log(proof);
        console.log("Json proof");
        const jsonProof = proof.proof.toJSON();
        const zkProof = await AdultProg.Proof.fromJSON(jsonProof);
        const verified = await AdultProg.verify(zkProof);
        console.log(verified);
    });

    it("123", async () => {
       const hex = "48656c6c6f";

    })
}, 60000);