const express = require('express');
const { body } = require('express-validator');
const {
    getProfile,
    updateProfile,
    deleteAccount,
    getAllUsers,
    getUserById,
    updateUserRole,
    updateUserStatus,
    deleteUser,
    getUserStats,
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { isAdmin } = require('../middleware/rbac');
const validate = require('../middleware/validate');

const router = express.Router();

// Validation rules
const updateProfileValidation = [
    body('name')
        .optional()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Name must be between 2 and 50 characters'),
    body('email')
        .optional()
        .trim()
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email'),
    body('newPassword')
        .optional()
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters')
        .matches(/\d/)
        .withMessage('Password must contain at least one number'),
];

const updateRoleValidation = [
    body('role')
        .isIn(['user', 'admin'])
        .withMessage('Role must be either "user" or "admin"'),
];

const updateStatusValidation = [
    body('isActive')
        .isBoolean()
        .withMessage('isActive must be a boolean value'),
];

// All routes require authentication
router.use(protect);

// User profile routes (accessible by authenticated users)
router.get('/profile', getProfile);
router.put('/profile', updateProfileValidation, validate, updateProfile);
router.delete('/profile', deleteAccount);

// Admin-only routes
router.get('/stats', isAdmin, getUserStats);
router.get('/', isAdmin, getAllUsers);
router.get('/:id', isAdmin, getUserById);
router.put('/:id/role', isAdmin, updateRoleValidation, validate, updateUserRole);
router.put('/:id/status', isAdmin, updateStatusValidation, validate, updateUserStatus);
router.delete('/:id', isAdmin, deleteUser);

module.exports = router;
