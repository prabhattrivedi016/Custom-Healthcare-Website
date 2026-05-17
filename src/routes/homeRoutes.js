const express = require('express');
const {
  getPickListMaster,
  getAllPickListMaster,
  createUpdatePickListMaster,
} = require('../controller/homeController');

const router = express.Router();

// PICK MASTER LIST
/**
 * @swagger
 * /api/home/getPickListMaster:
 *   get:
 *     tags:
 *       - Home
 *     parameters:
 *       - in: query
 *         name: fieldName
 *         required: true
 *     responses:
 *       200:
 *         description: OK
 */
router.get('/getPickListMaster', getPickListMaster);

// get all pickMaster list

/**
 * @swagger
 * /api/home/getAllPickListMaster:
 *   get:
 *     tags:
 *       - Home
 *     responses:
 *       200:
 *         description: OK
 */

router.get('/getAllPickListMaster', getAllPickListMaster);

// create update pick master list

/**
 * @swagger
 * /api/home/createUpdatePickListMaster:
 *   post:
 *     tags:
 *       - Home
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pickListId:
 *                 type: number
 *                 example: 0
 *               fieldName:
 *                 type: string
 *                 example: roleName
 *               fieldValue:
 *                 oneOf:
 *                   - type: string
 *                   - type: number
 *                 example: admin
 *               key:
 *                 oneOf:
 *                   - type: string
 *                   - type: number
 *                 example: a
 *               isActive:
 *                 type: number
 *                 example: 1
 *     responses:
 *       201:
 *         description: PickMasterList created successfully
 */

router.post('/createUpdatePickListMaster', createUpdatePickListMaster);

module.exports = router;
