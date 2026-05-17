const express = require('express');
const { createAdmin } = require('../controller/adminController');

const router = express.Router();

/**
 * @swagger
 * /api/admin/createAdmin:
 *   post:
 *     tags:
 *       - Admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminRequest'
 *     responses:
 *       201:
 *         description: Admin created successfully
 */
router.post('/createAdmin', createAdmin);

module.exports = router;
