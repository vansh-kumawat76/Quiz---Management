require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./Model/User");

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        const permissions = [
            "question:read",
            "question:create",
            "question:update",
            "question:delete"
        ];

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            existingAdmin.role = "admin";
            existingAdmin.permissions = permissions;

            await existingAdmin.save();

            console.log("Existing user updated to Admin.");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name: process.env.ADMIN_NAME || "Admin",
            email,
            password: hashedPassword,
            role: "admin",
            permissions
        });

        console.log("Admin created successfully.");

    } catch (error) {
        console.log("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();