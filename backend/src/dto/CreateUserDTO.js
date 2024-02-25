const Joi = require('joi');
const bcrypt = require('bcryptjs');

class CreateUserDTO {
    constructor({ firstName, lastName, username, email, password }) {
        this.firstName = firstName.trim();
        this.lastName = lastName.trim();
        this.username = username.trim();
        this.email = email.trim();
        this.password = password.trim();
    }

    async validate() {
        const schema = Joi.object({
            firstName: Joi.string().required(),
            lastName: Joi.string().required(),
            username: Joi.string().alphanum().min(3).max(30).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
        });

        const { error } = schema.validate({
            firstName: this.firstName,
            lastName: this.lastName,
            username: this.username,
            email: this.email,
            password: this.password,
        });

        if (error) {
            throw new Error(error.details[0].message);
        }

        this.password = await bcrypt.hash(this.password, 10);
    }
}

module.exports = CreateUserDTO;
