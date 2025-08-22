import chalk from "chalk";
import handle from "./handle.js";

async function createPassword() {
  chalk.green(console.log("password"));
  const password = await handle();
  console.log(password);
}

export default createPassword;
