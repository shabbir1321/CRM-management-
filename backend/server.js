require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

connectDB(); // Make sure connectDB uses process.env.MONGO_URI

app.use("/api/persons", require("./routes/personRoutes"));
app.use("/api/leads", require("./routes/leadRoutes"));

app.get("/", (req, res) => res.send("API Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
