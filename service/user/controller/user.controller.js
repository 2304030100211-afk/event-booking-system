const userModel = require('../model/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class UserController {
    async register(req, res) {
        try {
            const { name, email, password } = req.body;
            if (!name || !email || !password)
                return res.status(400).json({ message: "All fields required" });

            const hashed = await bcrypt.hash(password, 10);
            const user = await userModel.createUser({ name, email, password: hashed });
            res.status(201).json({ message: "User registered successfully" });
        } catch (error) {
            if (error.status) return res.status(error.status).json({ message: error.message });
            res.status(500).json({ message: "Something went wrong" });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password)
                return res.status(400).json({ message: "Email and password required" });

            const user = await userModel.findByEmail(email);
            if (!user) return res.status(401).json({ message: "Invalid credentials" });

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

            const token = jwt.sign(
                { _id: user._id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );
            await userModel.updateToken(user._id, token);
            res.status(200).json({ message: "Login success", token });
        } catch (error) {
            res.status(500).json({ message: "Something went wrong" });
        }
    }
}
module.exports = new UserController();