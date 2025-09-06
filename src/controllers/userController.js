// //Standardized controller structure for user-related operations
const router = require('express').Router();
const pool = require('../config/db');
const {
    getAllUserService,
    getUserByIdService,
    createUserService,
    updateUserService,
    deleteUserService
} = require('../models/userModel');
const asyncHandler = require('express-async-handler');
const createError = require('http-errors');
const { handleResponse } = require('../utils/responseHandler');
// Get all users
const getAllUsers = asyncHandler(async (req, res) => {
    try {
      const users = await getAllUserService();
      handleResponse(res, 200, users);
    } catch (error) {
      // Handle the error appropriately
      handleResponse(res, 500, 'Error retrieving users', null);
    }
  });

// Get user by ID
const getUserById = asyncHandler(async (req, res, next) => {
    const id = req.params.id;
    const user = await getUserByIdService(id);
    if (!user) {
        return next(createError(404, 'User not found'));
    }
    res.status(200).json(user);
});

// Create a new user
const createUser = asyncHandler(async (req, res) => {
    const { name, email } = req.body;
    const id = Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
    const newUser = await createUserService(id, name, email);
    res.status(201).json(newUser);
});

// Update an existing user
const updateUser = asyncHandler(async (req, res, next) => {
    const id = req.params.id;
    const { name, email } = req.body;
    const updatedUser = await updateUserService(id, name, email);
    if (!updatedUser) {
        return next(createError(404, 'User not found'));
    }
    res.status(200).json(updatedUser);
});

// Delete a user
const deleteUser = asyncHandler(async (req, res, next) => {
    const id = req.params.id;
    const deletedUser = await deleteUserService(id);
    if (!deletedUser) {
        return next(createError(404, 'User not found'));
    }
    res.status(200).json({ message: 'User deleted successfully' });
});

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};