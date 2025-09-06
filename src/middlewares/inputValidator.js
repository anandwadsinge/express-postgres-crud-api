const joi = require('joi');

// Define a schema for user input validation
const userSchema = joi.object({
    name: joi.string().min(3).max(30).required(),
    email: joi.string().email().required()
});

// Middleware for validating user input
const validateUserInput = (req, res, next) => {
    const { error } = userSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ 
            status:400, 
            message: error.details[0].message });
    }
    next();
};

module.exports = validateUserInput;