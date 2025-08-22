import permitedCharacters from "./utils/permited-characters.js";

async function handle() {
  let character = [];
  let password = "";

  const passwordLenght = process.env.PASSWORD_LENGH;
  character = await permitedCharacters();
  for (let i = 0; i < passwordLenght; i++) {
    const index = Math.floor(Math.random() * character.length);
    password += character[index];
  }

  return password;
}

export default handle;
