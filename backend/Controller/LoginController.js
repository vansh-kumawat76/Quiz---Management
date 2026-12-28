const User = require("../Model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        const checkEmail = await User.findOne({ email });

        if (!checkEmail) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const comparePassword = await bcrypt.compare(
            password,
            checkEmail.password
        );

        if (!comparePassword) {
            return res.status(401).json({
                success: false,
                message: "Password not matched."
            });
        }

        const token = jwt.sign(
            {
                id: checkEmail._id,
                role: checkEmail.role,
                permissions: checkEmail.permissions
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successfully.",
            token,
            user: {
                id: checkEmail._id,
                name: checkEmail.name,
                email: checkEmail.email,
                role: checkEmail.role,
                permissions: checkEmail.permissions
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = { loginUser };