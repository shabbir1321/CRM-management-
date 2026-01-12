const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/persons", require("./routes/personRoutes"));
app.use("/api/leads", require("./routes/leadRoutes"));

app.get("/", (req, res) => res.send("API Running"));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const leadRoutes = require("./routes/leadRoutes");
app.use("/api/leads", leadRoutes);
