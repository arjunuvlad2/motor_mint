const argon2 = require('argon2');

async function hashPassword(password) {
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 4,
  });
}

async function verifyPassword(hashedPassword, password) {
  try {
    return await argon2.verify(hashedPassword, password);
  } catch {
    return false;
  }
}

module.exports = {
  hashPassword,
  verifyPassword,
};

