const express = require("express");
const dotenv = require("dotenv");
const errorHandler = require("./middlewares/errorHandler");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const sequelize = require("./config/dbConnection");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("hi ");
});
app.use(errorHandler);
const PORT = process.env.PORT || 5050;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("DB connected");
    await sequelize.sync({ alter: true });
    console.log("Models synced");

    app.listen(PORT, () => {
      console.log("Server listening ", PORT);
    });
  } catch (err) {
    console.log("Failed to start server...", err);
    process.exit(1);
  }
};
start();
