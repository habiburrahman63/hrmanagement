require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

mongoose.connect(process.env.DB_URL).then(() => {
  console.log("Server is Connected");
});

app.use(express.json());
app.get("/", (req, res) => {
  res.send("ok Done");
});

const port = process.env.PORT || 6000;

app.listen(port, () => {
  console.log(`Server runnig ${port}`);
});
