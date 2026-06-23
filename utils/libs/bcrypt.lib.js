// vrapper the file

const bcrypt = require("bcrypt");

let salt = null;

// singleton
const getSalt = async () => {
  if (salt) return salt;

  salt = await bcrypt.genSalt(10);
  return salt;
};

// personnalise function
const hash = async (password) => {
  try {
    return await bcrypt.hash(password, await getSalt());
  } catch (error) {
    console.error("Hash password Error:", error);
    // throw new error("Hash password Error")
  }
};

// compare
const compare = async (password, hash) => {
  try {
    return await bcrypt.compare(password, hash);
  } catch (error) {
    console.error("Hash password Error:", error);
    // throw new Error("compare password Error:" , error)
    return false;
  }
};

// function for test if it is running

// async function testHashAndCompare(){
//     const password="Test@Password";
//     const testHash= await hash(password);
//     const verify= await compare(password, testHash)
//     console.log(`
//         password :${password}
//         Hash:${testHash}
//         verify:${verify}
//     `)
// }

// testHashAndCompare()
module.exports = { hash, compare };
