const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');
const validateUserInput = require('../middlewares/inputValidator');

router.post('/users', validateUserInput, createUser);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id',validateUserInput, updateUser);
router.delete('/users/:id', deleteUser);

module.exports = router;