const bcrypt = require('bcryptjs');

const hashingPassword = async (password) => {
  try {
    // generate salt
    const salt = await bcrypt.genSalt(10);

    // hash password
    const hashedPassword = await bcrypt.hash(password, salt);

    return hashedPassword;
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = hashingPassword;
