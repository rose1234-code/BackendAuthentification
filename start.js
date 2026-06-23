require("dotenv").config();

const { start } = require("./src/app");

const PORT = process.env.PORT;
const DATABASE_URL = process.env.DATABASE_URL;

start(PORT, DATABASE_URL);
