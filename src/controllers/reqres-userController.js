const {
    getAllUserService,
    getUserByIdService,
    createUserService,
    updateUserService,
    deleteUserService
} = require('../models/userModel');
const asyncHandler = require('express-async-handler');
const createError = require('http-errors');
const axios = require('axios');

const BASE_URL = 'https://reqres.in/api/users';
const API_KEY = 'reqres-free-v1';

// Create axios instance with default headers
const api = axios.create({
    baseURL: BASE_URL,
    headers: {
      'x-api-key': API_KEY,
    },
  });


// @desc Get all users
const getAllUsers = asyncHandler(async (req, res) => {
    const { page = 1 } = req.query;
    const response = await api.get(`${BASE_URL}?page=${page}`);
    res.json(response.data);
  });
  
  // @desc Get single user
  const getUserById = asyncHandler(async (req, res, next) => {
    try {
      const response = await api.get(`${BASE_URL}/${req.params.id}`);
      res.json(response.data.data);
    } catch (error) {
      return next(createError(404, 'User not found'));
    }
  });
  
  // @desc Create user
  const createUser = asyncHandler(async (req, res) => {
    const response = await api.post(BASE_URL, req.body);
    res.status(201).json(response.data);
  });
  
  // @desc Update user
  const updateUser = asyncHandler(async (req, res, next) => {
    try {
      const response = await api.put(`${BASE_URL}/${req.params.id}`, req.body);
      res.json(response.data);
    } catch (error) {
      return next(createError(404, 'User not found'));
    }
  });
  
  // @desc Delete user
  const deleteUser = asyncHandler(async (req, res, next) => {
    try {
      await api.delete(`${BASE_URL}/${req.params.id}`);
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      return next(createError(404, 'User not found'));
    }
  });

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};