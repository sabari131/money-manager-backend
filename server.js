const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const transactionRoutes = require("./routes/transactions");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/transactions", transactionRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
