import { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import Joi from 'joi';

import { ValidationError } from '../utils/error.utils';

class CreateUserDTO {

    data: Prisma.UserCreateInput;

    constructor(data: Prisma.UserCreateInput) {
        this.data = {
            username: data.username.trim(),
            email: data.email.trim(),
            password: data.password.trim(),
            firstName: data.firstName.trim(),
            lastName: data.lastName.trim(),
            gender: data.gender,
            contactNumber: data.contactNumber.trim(),
            birthday: data.birthday,
        }
    }

    async validate() {
        const schema = Joi.object({
            username: Joi.string().alphanum().min(3).max(30).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
            firstName: Joi.string().required(),
            lastName: Joi.string().required(),
            gender: Joi.string().valid('WOMAN', 'MAN', 'NON_BINARY', 'PREFER_NOT_TO_SAY').required(),
            contactNumber: Joi.string().required(),
            birthday: Joi.date().iso().required()
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }

    async hashPassword() {
        this.data.password = await bcrypt.hash(this.data.password, 10);
    }
}

export default CreateUserDTO;
