import prompt from "prompt";

import promptSchemaMain from "./prompts-schema/schema-main.js";

import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {
  prompt.get(promptSchemaMain, async (err, choose) => {
    if (err) console.log(err);

    choose.select == 1 ? await createQRCode() : await createPassword();
  });

  prompt.start();
}

main();
