require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const pool = require('./config/db');
const userRoutes = require('./routes/userRoute');
const errorHandling = require('./middlewares/errorHandler');
const createUserTable = require('./data/createUserTable');

const PORT = process.env.PORT;;

//Middleware
const app = express();
app.use(bodyParser.json());
app.use(cors());

//Routes
app.use('/api', userRoutes);

//Error Handling Middleware
app.use(errorHandling);

//Create User Table
createUserTable();

//Testing postgres sql
app.get("/", async(req,res) => {
    const result = await pool.query("SELECT current_database()");
    res.send(`The database name is: ${result.rows[0].current_database}`)
})

//Server Running
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})