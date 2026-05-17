const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const dbConnect = require('./src/config/dbConnect');
const swaggerSpec = require('./src/config/swagger');
const superAdminRoutes = require('./src/routes/superAdminRoutes');
const homeRoutes = require('./src/routes/homeRoutes');
const adminRoute = require('./src/routes/adminRoute');

const app = express();

//middleware
app.use(express.json());
app.use(cors());

// database connection
dbConnect();

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    defaultModelsExpandDepth: -1,
  }),
);

// routes

app.use('/api/superAdmin', superAdminRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/admin', adminRoute);

// port

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
