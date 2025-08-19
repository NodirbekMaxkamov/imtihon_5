import Joi from "joi";

let email = Joi.string().email().required().messages({
        "string.base": "Email must be a string.",
        "string.empty": "Email is required.",
        "string.email": "Please provide a valid email address.",
        "any.required": "Email is required."
    });
let password = Joi.string().min(8).required().messages({
    "string.base": "Password must be a string.",
    "string.empty": "Password is required.",
    "string.min": "Password must be at least {#limit} characters long.",
    "any.required": "Password is required."
});

export const registerValidator = Joi.object({
    firstname:Joi.string().required().messages({
        "string.base": "First name must be a string.",
        "string.empty": "First name is required.",
        "any.required": "First name is required."
    }),
    lastname:Joi.string().required().messages({
        "string.base": "Last name must be a string.",
        "string.empty": "Last name is required.",
        "any.required": "Last name is required."
    }),
    username:Joi.string().alphanum().required().messages({
        "string.base": "Username must be a string.",
        "string.empty": "Username is required.",
        "string.alphanum": "Username can only contain letters and numbers.",
        "any.required": "Username is required."
    }),
    email,password,
    age:Joi.number().min(18).required().messages({
        "number.base": "Age must be a number.",
        "number.empty": "Age is required.",
        "number.min": "You must be at least {#limit} years old.",
        "any.required": "Age is required."
    }),
    gender:Joi.string().valid("male","female").required().messages({
        "string.base": "Gender must be a string.",
        "any.only": "Gender must be either 'male', 'female'",
        "any.required": "Gender is required."
    })
});
export const loginValidator = Joi.object({
    email,password
})
