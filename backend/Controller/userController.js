const User = require("../Model/User");
const bcrypt = require('bcrypt');
async function createUser(req,res) {
    try {
      const {name,email,password} = req.body
      console.log(">>>>>>>>>",name,email,password);

      const existUser = await User.findOne({email});
      if(existUser) {
        return res.status(409).json({
            success : false,
            message : "User already exists."
        })
      }
     const hashPassword = await bcrypt.hash(password,10);
     console.log("hash..:", hashPassword);

     const createUser = await User.create({
        name,email, password : hashPassword
     })
     return res.status(201).json({
        success : true,
        message : "User has been created successfully.",
        createUser
     })
    }
    catch(error) {
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully.",
            totalUsers: users.length,
            users
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function getOneUsers(req, res) {
    try {
        const { id } = req.params;

        const checkUser = await User.findById(id).select("-password");

        if (!checkUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "User has been fetched successfully.",
            user: checkUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async function updateUsers(req, res) {
    try {
        const { id } = req.params;
        const { name, email, password, role, permissions } = req.body;

        const checkUser = await User.findById(id);

        if (!checkUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const updateData = {
            name,
            email,
            role,
            permissions
        };

        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        ).select("-password");

        return res.status(200).json({
            success: true,
            message: "User updated successfully.",
            user: updatedUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
async function deleteUsers(req, res) {
    try {
        const { id } = req.params;

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
module.exports = {
    createUser,
    getAllUsers,
    getOneUsers,
    updateUsers,
    deleteUsers
}