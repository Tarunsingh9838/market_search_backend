const express = require('express');
const { getAllUsers, getUserById, updateProfile } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getAllUsers);
router.get('/:id', getUserById);

// Protected routes
router.put('/profile/update', authMiddleware, updateProfile);

module.exports = router;
