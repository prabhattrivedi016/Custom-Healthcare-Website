const jwt = require('jsonwebtoken');

const getRoleId = (user) =>
  user.superAdminId || user.adminId || user.employeeId;

// generate access token
const generateAccessToken = async (user) => {
  const accessToken = jwt.sign(
    {
      id: user._id,
      roleId: getRoleId(user),
      roleCode: user.roleCode,
      userName: user.userName,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  );
  return accessToken;
};

// generate refresh  token
const generateRefreshToken = async (user) => {
  const refreshToken = jwt.sign(
    {
      id: user._id,
      roleId: getRoleId(user),
      roleCode: user.roleCode,
      userName: user.userName,
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: '7d',
    },
  );
  return refreshToken;
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
