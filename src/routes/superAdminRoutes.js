const express = require('express');
const {
  createUpdateSuperAdmin,
  superAdminLogin,
} = require('../controller/superAdminController');

const router = express.Router();

// create update super admin
/**
 * @swagger
 * /api/superAdmin/createUpdateSuperAdmin:
 *   post:
 *     tags:
 *       - Super Admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SuperAdminRequest'
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/createUpdateSuperAdmin', createUpdateSuperAdmin);

// login super admin
/**
 * @swagger
 * /api/superAdmin/login:
 *   post:
 *     tags:
 *       - Super Admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SuperAdminLoginRequest'
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/login', superAdminLogin);

module.exports = router;
