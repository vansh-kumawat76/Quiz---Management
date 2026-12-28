const express = require('express');
const { createUser,  getAllUsers, getOneUsers, updateUsers, deleteUsers } = require('../Controller/userController');
 const router = express.Router();
const authMiddleware = require("../middleware/auth");
const adminMiddleware = require("../middleware/adminMiddleware");
router.post('/',authMiddleware, adminMiddleware, createUser);
router.get('/',authMiddleware, adminMiddleware,getAllUsers);
router.get('/:id',authMiddleware, adminMiddleware, getOneUsers);
router.put('/:id',authMiddleware, adminMiddleware, updateUsers);
router.delete('/:id',authMiddleware, adminMiddleware, deleteUsers);
module.exports = router