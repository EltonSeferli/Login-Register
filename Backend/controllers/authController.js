const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const asyncHandler = require("express-async-handler");
const { validationResult } = require("express-validator");
const { signToken } = require("../utils/token");

const register = asyncHandler(async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty()) return res.status(400).json({ error: error.array() });

  const { name, email, password } = req.body;
  const userIsExist = await User.findOne({ where: { email } });
  if (userIsExist)
    return res.status(400).json({ param: "email", msg: "User already exists" });
  const salt = await bcrypt.genSalt(10);
  const hashed_password = await bcrypt.hash(password, salt);

  const user = await User.create({
    name: name,
    email: email,
    password: hashed_password,
  });
  const token = signToken({ id: user.id, email: user.email });
  return res.status(201).json({
    message: "User registered",
    user: { id: user.id, email: user.email, name: user.name },
    token,
  });
});

const login = asyncHandler(async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty()) return res.status(401).json({ error: error.array() });

  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: user.id, email: user.email });
  return res.status(201).json({
    message: "Login successful",
    user: { id: user.id, email: user.email, name: user.name },
    token,
  });
});

module.exports = { register, login };
