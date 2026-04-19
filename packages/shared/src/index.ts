import {Field, Poseidon, Struct, ZkProgram} from "o1js";
import * as u8a from "uint8arrays";


export class PublicZkInput extends Struct({
    chainAddress: Field,
    hash: Field,
    now: Field,
}) {
}


export class PrivateZkInput extends Struct({
    type: Field,
    issuingCountry: Field,
    passportNumber: Field,
    surname: Field,
    firstname: Field,
    nationality: Field,
    dateOfBirth: Field,
    sex: Field,
    dateOfExpiry: Field,
}) {
    toFields(): Array<Field> {
        return [
            this.type,
            this.issuingCountry,
            this.passportNumber,
            this.surname,
            this.firstname,
            this.nationality,
            this.dateOfBirth,
            this.sex,
            this.dateOfExpiry,
        ]
    }
}


export const PassportZkProgram = ZkProgram({
    name: "passport-zk-program",
    publicInput: PublicZkInput,
    methods: {
        execute: {
            privateInputs: [PrivateZkInput],
            method: async (publicInput: PublicZkInput, privateInput: PrivateZkInput) => {
                publicInput.hash.assertEquals(Poseidon.hash(privateInput.toFields()));
                publicInput.chainAddress.assertEquals(publicInput.chainAddress);
                publicInput.now.sub(privateInput.dateOfBirth).assertGreaterThanOrEqual(Field(567993600000));
            }
        }
    }
});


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

export function toPrivateZkInput(passport: Passport) {
    const type = utf8ToField(passport.type);
    const issuingCountry = utf8ToField(passport.issuingCountry);
    const passportNumber = utf8ToField(passport.passportNumber);
    const surname = utf8ToField(passport.surname);
    const firstname = utf8ToField(passport.firstname);
    const nationality = utf8ToField(passport.nationality);
    const dateOfBirth = dateToField(passport.dateOfBirth);
    const sex = utf8ToField(passport.sex);
    const dateOfExpiry = dateToField(passport.dateOfExpiry);
    return new PrivateZkInput({
        type,
        issuingCountry,
        passportNumber,
        surname,
        firstname,
        nationality,
        dateOfBirth,
        sex,
        dateOfExpiry
    });
}

export type PublicInput = {
    chainAddress: string,
    hash: string,
    now: Date,
}


export function toPublicZkInput(opt: PublicInput) {
    const addressBytes = u8a.fromString(opt.chainAddress.replace("0x", "").toLowerCase(), "hex");
    const chainAddress = bigintToField(bytesToBigint(addressBytes));
    const hash = Field.fromJSON(opt.hash);
    const now = dateToField(opt.now);
    return new PublicZkInput({
        chainAddress,
        hash,
        now,
    })
}

function fromUtf8ToBytes(text: string): Uint8Array {
    const encoder = new TextEncoder();
    return encoder.encode(text);
}

function bytesToBigint(bytes: Uint8Array) {
    let result = BigInt(0);
    for (let i = 0; i < bytes.length; i++) {
        const index = ((bytes.length - 1) - i);
        const value = BigInt(bytes[index]);
        const add = (256n ** BigInt(i)) * BigInt(value);
        result += add;
    }
    return result;
}

function bigintToField(num: bigint | number) {
    const n = typeof num === "bigint" ? num : BigInt(num);
    return Field(n);
}

function utf8ToField(text: string) {
    const bytes = fromUtf8ToBytes(text);
    const num = bytesToBigint(bytes);
    return bigintToField(num);
}

function dateToField(date: Date) {
    const year = String(date.getFullYear());
    const month = String(date.getMonth() + 1);
    const day = String(date.getDate());
    const dateMonth = month.length === 1 ? `0${month}` : month;
    const dateDay = day.length === 1 ? `0${day}` : day;

    const dateStr = `${year}-${dateMonth}-${dateDay}`;
    const timestamp = new Date(dateStr).getTime();
    return new Field(timestamp);
}