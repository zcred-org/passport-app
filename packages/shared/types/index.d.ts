import {Field, Proof} from "o1js";
import {PublicInput, PublicZkInput} from "../src";
import {Cache} from "o1js/dist/node/lib/proof-system/cache";

export type JsonProof = {
    publicInput: [
        string,
        string,
        string
    ],
    publicOutput: [],
    maxProofsVerified: 0,
    proof: string
}

type PublicZkInput = {
    chainAddress: Field,
    hash: Field,
    now: Field,
}

export declare const PublicZkInput: {
    new (input: PublicZkInput): PublicZkInput;
};


type PrivateZkInput = {
    type: Field,
    issuingCountry: Field,
    passportNumber: Field,
    surname: Field,
    firstname: Field,
    nationality: Field,
    dateOfBirth: Field,
    sex: Field,
    dateOfExpiry: Field,

    toFields(): Array<Field>
}

export declare const PrivateZkInput: {
    new (input: Omit<PrivateZkInput, "toFields">): PrivateZkInput;
}


export type Passport = {
    type: string,
    issuingCountry: string,
    passportNumber: string,
    surname: string,
    firstname: string,
    nationality: string,
    dateOfBirth: Date,
    sex: string,
    dateOfExpiry: Date,
}

export function toPrivateZkInput(passport: Passport): PrivateZkInput;

export function toPublicZkInput(opt: PublicInput): PublicZkInput;

export type ResultProof = {
    toJSON: () => JsonProof;
}

export declare const PassportZkProgram = {
    compile: (options?: {
        cache?: Cache;
        forceRecompile?: boolean;
        proofsEnabled?: boolean;
        withRuntimeTables?: boolean;
        numChunks?: number;
        lazyMode?: boolean;
    }) => Promise<{
        verificationKey: {
            data: string;
            hash: Field;
        };
    }>,

    verify: async (proof: Proof) => Promise<boolean>,

    Proof: {
        fromJSON: async (JsonProof) => Proof
    },

    execute: async (publicZkInput: PublicZkInput, privateZkInput: PrivateZkInput) => ResultProof
}