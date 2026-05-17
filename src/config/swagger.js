const swaggerJSDoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Aadiyogi Backend API',
      version: '1.0.0',
    },
    servers: [
      {
        url: 'http://localhost:5001',
      },
    ],
    components: {
      schemas: {
        SuperAdminRequest: {
          type: 'object',
          required: [
            'name',
            'userName',
            'password',
            'mobileNumber',
            'email',
            'isActive',
            'roleCode',
          ],
          properties: {
            superAdminId: {
              type: 'number',
              example: 0,
            },
            name: {
              type: 'string',
              example: 'string',
            },
            userName: {
              type: 'string',
              example: 'string',
            },
            password: {
              type: 'string',
              example: 'string',
            },
            mobileNumber: {
              type: 'number',
              example: 0,
            },
            email: {
              type: 'string',
              example: 'string',
            },
            isActive: {
              type: 'number',
              example: 0,
            },
            roleCode: {
              oneOf: [{ type: 'number' }, { type: 'string' }],
              example: 'SA',
            },
          },
        },
        SuperAdminLoginRequest: {
          type: 'object',
          required: ['userName', 'password', 'roleCode'],
          properties: {
            userName: {
              type: 'string',
              example: 'string',
            },
            password: {
              type: 'string',
              example: 'string',
            },
            roleCode: {
              oneOf: [{ type: 'number' }, { type: 'string' }],
              example: 'SA',
            },
          },
        },
        AdminRequest: {
          type: 'object',
          required: [
            'name',
            'userName',
            'password',
            'mobileNumber',
            'email',
            'isActive',
            'roleCode',
          ],
          properties: {
            adminId: {
              type: 'number',
              example: 0,
              description:
                'Pass 0 to create. The server assigns the next auto-incremented adminId.',
            },
            name: {
              type: 'string',
              example: 'string',
            },
            userName: {
              type: 'string',
              example: 'string',
            },
            password: {
              type: 'string',
              example: 'string',
            },
            mobileNumber: {
              type: 'number',
              example: 0,
            },
            email: {
              type: 'string',
              example: 'string',
            },
            isActive: {
              type: 'number',
              example: 1,
            },
            roleCode: {
              oneOf: [{ type: 'number' }, { type: 'string' }],
              example: 'AD',
            },
          },
        },
        PickMasterRequest: {
          type: 'object',

          required: ['fieldName', 'fieldValue', 'key'],

          properties: {
            pickListId: {
              type: 'number',
              example: 0,
            },

            fieldName: {
              type: 'string',
              example: 'roleName',
            },

            fieldValue: {
              oneOf: [
                {
                  type: 'string',
                },
                {
                  type: 'number',
                },
              ],
            },

            key: {
              oneOf: [
                {
                  type: 'string',
                },
                {
                  type: 'number',
                },
              ],
            },

            isActive: {
              type: 'number',
              example: 1,
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJSDoc(swaggerOptions);
