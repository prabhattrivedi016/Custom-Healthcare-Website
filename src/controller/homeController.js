const pickMasterList = require('../model/pickMasterModel');
const validatePaylaod = require('../utils/validatePayload');

// get pick list by field Name
const getPickListMaster = async (req, res) => {
  try {
    const { fieldName } = req.query;

    // validation
    if (!fieldName) {
      return res.status(400).json({
        success: false,
        message: 'fieldName is required',
      });
    }

    // find data
    const data = await pickMasterList.find({
      fieldName,
    });

    return res.status(200).json({
      success: true,
      message: 'Data fetched successfully',
      length: data?.length,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// get all pick master list
const getAllPickListMaster = async (req, res) => {
  try {
    const data = await pickMasterList.find();
    return res.status(200).json({
      success: true,
      message: 'Pick master list fetched successfully',
      length: data?.length,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.messag,
    });
  }
};

const pickMasterListValidationRules = {
  fieldName: { required: true, type: 'string' },
  fieldValue: { required: true, type: 'string' },
  key: { required: true, type: 'string' | 'number' },
  isActive: { required: true, type: 'number' },
};

// create update pick master list

// GET NEXT PICK LIST ID
const getNextPickListId = async () => {
  const lastPickList = await pickMasterList
    .findOne()
    .sort({ pickListId: -1 })
    .select('pickListId');

  return lastPickList ? lastPickList.pickListId + 1 : 1;
};

// CREATE UPDATE PICK MASTER LIST
const createUpdatePickListMaster = async (req, res) => {
  try {
    // VALIDATION
    const validationErrors = validatePaylaod.validatePayload(
      req.body,
      pickMasterListValidationRules,
    );

    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: validationErrors[0],
        errors: validationErrors,
      });
    }

    const { pickListId, fieldName, fieldValue, key, isActive } = req.body;

    // CREATE
    if (Number(pickListId) === 0) {
      // CHECK DUPLICATE
      const existingData = await pickMasterList.findOne({
        fieldName,
        fieldValue,
        key,
      });

      if (existingData) {
        return res.status(400).json({
          success: false,
          message: 'Pick master data already exists',
        });
      }

      // GENERATE NEXT ID
      const nextPickListId = await getNextPickListId();

      // CREATE DATA
      const newData = await pickMasterList.create({
        pickListId: nextPickListId,

        fieldName: fieldName.trim(),

        fieldValue: fieldValue.trim(),

        key,

        isActive: isActive !== undefined ? Number(isActive) : 1,
      });

      return res.status(201).json({
        success: true,
        message: 'Pick master created successfully',

        data: newData,
      });
    }

    // UPDATE
    const updatedData = await pickMasterList.findOneAndUpdate(
      {
        pickListId: Number(pickListId),
      },

      {
        fieldName: fieldName.trim(),

        fieldValue: fieldValue.trim(),

        key,

        isActive: isActive !== undefined ? Number(isActive) : 1,
      },

      {
        new: true,
        runValidators: true,
      },
    );

    // NOT FOUND
    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: 'Pick master data not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Pick master updated successfully',

      data: updatedData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getPickListMaster,
  getAllPickListMaster,
  createUpdatePickListMaster,
};
