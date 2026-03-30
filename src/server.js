const express = require("express");
const cors = require("cors");

const users = require("./routes/users");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", users);

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`User service running on ${PORT}`);
});