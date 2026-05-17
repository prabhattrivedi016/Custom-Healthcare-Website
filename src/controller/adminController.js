const adminModel = require('../model/adminModel');

const hashingPassword = require('../utils/hashPassword');
const removeSensitiveData = require('../utils/removeSensitiveData');
const { validatePayload } = require('../utils/validatePayload');
const { normalizeRoleCode } = require('../utils/roleCodeUtils');

const adminValidationRules = {
  adminId: { required: true, type: 'number', min: 0 },
  name: { required: true, type: 'string' },
  userName: { required: true, type: 'string' },
  password: { required: true, type: 'string' },
  mobileNumber: { required: true, type: 'number', greaterThan: 0 },
  email: { required: true, type: 'string' },
  isActive: { required: true, type: 'number' },
  roleCode: { required: true, type: ['number', 'string'] },
};

const getNextAdminId = async () => {
  const lastAdmin = await adminModel
    .findOne()
    .sort({ adminId: -1 })
    .select('adminId');

  return lastAdmin ? lastAdmin.adminId + 1 : 1;
};

const createAdmin = async (req, res) => {
  try {
    const validationErrors = validatePayload(req.body, adminValidationRules);

    if (validationErrors.length) {
      return res.status(400).json({
        success: false,
        message: validationErrors[0],
        errors: validationErrors,
      });
    }

    if (Number(req.body.adminId) !== 0) {
      return res.status(400).json({
        success: false,
        message:
          'adminId must be 0 for create. The next adminId is assigned automatically.',
      });
    }

    const {
      name,
      userName,
      password,
      mobileNumber,
      email,
      isActive,
      roleCode,
    } = req.body;

    const existingUserName = await adminModel.findOne({ userName });

    if (existingUserName) {
      return res.status(400).json({
        success: false,
        message: 'Admin userName already exists',
      });
    }

    const existingEmail = await adminModel.findOne({ email });

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: 'Admin email already exists',
      });
    }

    const existingMobile = await adminModel.findOne({ mobileNumber });

    if (existingMobile) {
      return res.status(400).json({
        success: false,
        message: 'Admin mobile already exists',
      });
    }

    const nextAdminId = await getNextAdminId();
    const hashedPassword = await hashingPassword(password);

    const newAdmin = await adminModel.create({
      adminId: nextAdminId,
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
      message: 'Admin created successfully',
      adminId: newAdmin.adminId,
      data: removeSensitiveData(newAdmin),
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0] || 'field';

      return res.status(400).json({
        success: false,
        message: `${duplicateField} already exists`,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createAdmin,
};
