const validator = require('validator');

const validateRegisterInput = (data) => {
    let errors = {};

    // Name validation
    if (!data.name || data.name.trim().length === 0) {
        errors.name = 'Name is required';
    }

    // Email validation
    if (!data.email || !validator.isEmail(data.email)) {
        errors.email = 'Valid email is required';
    }

    // Password validation
    if (!data.password || data.password.length < 6) {
        errors.password = 'Password must be at least 6 characters';
    }

    // Role validation
    if (!data.role || !['jobseeker', 'employer'].includes(data.role)) {
        errors.role = 'Valid role is required';
    }

    return {
        errors,
        isValid: Object.keys(errors).length === 0
    };
};

const validateLoginInput = (data) => {
    let errors = {};

    if (!data.email || !validator.isEmail(data.email)) {
        errors.email = 'Valid email is required';
    }

    if (!data.password) {
        errors.password = 'Password is required';
    }

    return {
        errors,
        isValid: Object.keys(errors).length === 0
    };
};

const validateJobInput = (data) => {
    let errors = {};

    if (!data.title || data.title.trim().length === 0) {
        errors.title = 'Job title is required';
    }

    if (!data.description || data.description.trim().length === 0) {
        errors.description = 'Job description is required';
    }

    if (!data.location || data.location.trim().length === 0) {
        errors.location = 'Job location is required';
    }

    if (!data.category || data.category.trim().length === 0) {
        errors.category = 'Job category is required';
    }

    if (!data.company || data.company.trim().length === 0) {
        errors.company = 'Company name is required';
    }

    return {
        errors,
        isValid: Object.keys(errors).length === 0
    };
};

module.exports = {
    validateRegisterInput,
    validateLoginInput,
    validateJobInput
};