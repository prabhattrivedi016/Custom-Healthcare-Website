const superAdminModel = require('../model/superAdminModel');
const {
  generateAccessToken,
  generateRefreshToken,
} = require('../utils/tokenUtils');

const hashingPassword = require('../utils/hashPassword');
const comparePassword = require('../utils/comparePassword');
const removeSensitiveData = require('../utils/removeSensitiveData');
const { validatePayload } = require('../utils/validatePayload');
const {
  normalizeRoleCode,
  getRoleCodeVariants,
} = require('../utils/roleCodeUtils');

const getNextSuperAdminId = async () => {
  const lastSuperAdmin = await superAdminModel
    .findOne()
    .sort({ superAdminId: -1 })
    .select('superAdminId');

  return lastSuperAdmin ? lastSuperAdmin.superAdminId + 1 : 1;
};

const superAdminValidationRules = {
  superAdminId: { type: 'number', min: 0 },
  name: { required: true, type: 'string' },
  userName: { required: true, type: 'string' },
  password: { required: true, type: 'string' },
  mobileNumber: { required: true, type: 'number', greaterThan: 0 },
  email: { required: true, type: 'string' },
  isActive: { required: true, type: 'number' },
  roleCode: { required: true, type: ['number', 'string'] },
};

const superAdminLoginValidationRules = {
  userName: { required: true, type: 'string' },
  password: { required: true, type: 'string' },
  roleCode: {
    required: true,
    type: ['string', 'number'],
  },
};

const createUpdateSuperAdmin = async (req, res) => {
  try {
    const validationErrors = validatePayload(
      req.body,
      superAdminValidationRules,
    );

    if (validationErrors.length) {
      return res.status(400).json({
        success: false,
        message: validationErrors[0],
        errors: validationErrors,
      });
    }

    const superAdminId = Number(req.body.superAdminId);

    if (Number.isNaN(superAdminId)) {
      return res.status(400).json({
        success: false,
        message: 'superAdminId is required and must be a number',
      });
    }

    if (superAdminId === 0) {
      const {
        name,
        userName,
        password,
        mobileNumber,
        email,
        isActive,
        roleCode,
      } = req.body;

      const nextId = await getNextSuperAdminId();
      const hashedPassword = await hashingPassword(password);

      const newSuperAdmin = await superAdminModel.create({
        superAdminId: nextId,
        name: name.trim(),
        userName: userName.trim(),
        password: hashedPassword,
        mobileNumber: Number(mobileNumber),
        email: email.trim(),
        isActive: Number(isActive),
        roleCode: normalizeRoleCode(roleCode),
      });

      return res.status(201).json({
        success: true,
        message: 'Super admin created successfully',
        data: removeSensitiveData(newSuperAdmin),
      });
    }

    const updateData = { ...req.body };
    delete updateData.superAdminId;

    if (updateData.name) {
      updateData.name = updateData.name.trim();
    }

    if (updateData.userName) {
      updateData.userName = updateData.userName.trim();
    }

    if (updateData.email) {
      updateData.email = updateData.email.trim();
    }

    if (updateData.mobileNumber !== undefined) {
      updateData.mobileNumber = Number(updateData.mobileNumber);
    }

    if (updateData.isActive !== undefined) {
      updateData.isActive = Number(updateData.isActive);
    }

    if (updateData.roleCode !== undefined) {
      updateData.roleCode = normalizeRoleCode(updateData.roleCode);
    }

    if (updateData.password) {
      updateData.password = await hashingPassword(updateData.password);
    }

    const updatedSuperAdmin = await superAdminModel.findOneAndUpdate(
      { superAdminId },
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedSuperAdmin) {
      return res.status(404).json({
        success: false,
        message: 'Super admin not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Super admin updated successfully',
      data: removeSensitiveData(updatedSuperAdmin),
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0] || 'field';

      return res.status(400).json({
        success: false,
        message: `${duplicateField} already exists`,
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const superAdminLogin = async (req, res) => {
  try {
    const { userName, password, roleCode } = req.body;

    const validationErrors = validatePayload(
      req.body,
      superAdminLoginValidationRules,
    );

    if (validationErrors.length) {
      return res.status(400).json({
        success: false,
        message: validationErrors[0],
        errors: validationErrors,
      });
    }

    const superAdmin = await superAdminModel.findOne({
      userName,
      roleCode: { $in: getRoleCodeVariants(roleCode) },
    });

    if (!superAdmin) {
      return res.status(400).json({
        success: false,
        message: 'Super admin not found',
      });
    }

    const isPasswordCorrect = await comparePassword(
      password,
      superAdmin.password,
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        success: false,
        message: 'Invalid password',
      });
    }

    if (superAdmin.isActive !== 1) {
      return res.status(400).json({
        success: false,
        message: 'Account is inactive',
      });
    }

    if (!comparePassword.isBcryptHash(superAdmin.password)) {
      superAdmin.password = await hashingPassword(password);
    }

    const accessToken = await generateAccessToken(superAdmin);
    const refreshToken = await generateRefreshToken(superAdmin);

    superAdmin.refreshToken = refreshToken;
    await superAdmin.save();

    return res.status(200).json({
      success: true,
      message: 'Login Successful',
      data: {
        user: removeSensitiveData(superAdmin),
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createUpdateSuperAdmin,
  superAdminLogin,
};
