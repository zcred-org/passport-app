import {Field, Poseidon, Struct, ZkProgram} from 'o1js';

export class Input extends Struct({
    hash: Field
}) {}

export const AdultProg = ZkProgram({
  name: 'adult-prog',
  publicInput: Input,
  methods: {
    run: {
      privateInputs: [Field],
      async method(publicInput: Input, age: Field) {
        const minAge = Field(18);
        publicInput.hash.assertEquals(Poseidon.hash([age]));
        age.greaterThanOrEqual(minAge).assertTrue();
      },
    },
  },
});