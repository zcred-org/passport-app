import {Field} from "o1js";
import {App} from "./app.js";
import {createContext} from "./context.js";

async function main() {
    const context = await createContext();
    const app = new App(context);
    await app.start();
}

main()
    .then(() => console.log('Done'))
    .catch((error) => {
        console.log(error)
    });