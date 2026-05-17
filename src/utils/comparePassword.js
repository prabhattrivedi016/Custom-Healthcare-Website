const bcrypt = require('bcryptjs');

const isBcryptHash = (password) => /^\$2[aby]\$\d{2}\$/.test(password);

const comparePassword = async (plainPassword, hashedPassword) => {
  if (!plainPassword || !hashedPassword) {
    return false;
  }

  if (!isBcryptHash(hashedPassword)) {
    return plainPassword === hashedPassword;
  }

  return bcrypt.compare(plainPassword, hashedPassword);
};

comparePassword.isBcryptHash = isBcryptHash;

module.exports = comparePassword;
