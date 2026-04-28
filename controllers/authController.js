// import User from "../models/User.js";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

// // REGISTER
// export const register = async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = new User({
//       username,
//       email,
//       password: hashedPassword
//     });

//     await user.save();

//     res.json({ message: "User registered" });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };

// // LOGIN
// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) return res.status(400).json({ message: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) return res.status(400).json({ message: "Wrong password" });

//     const token = jwt.sign(
//       { id: user._id },
//       "secretkey",
//       { expiresIn: "1d" }
//     );

//     res.json({ token, user });

//   } catch (err) {
//     res.status(500).json(err);
//   }
// };