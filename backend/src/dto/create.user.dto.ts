import Joi from 'joi';
import bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';

class CreateUserDTO {

    data: Prisma.UserCreateInput;

    constructor(data: Prisma.UserCreateInput) {
        this.data = {
            firstName: data.firstName.trim(),
            lastName: data.lastName.trim(),
            gender: data.gender,
            username: data.username.trim(),
            email: data.email.trim(),
            password: data.password.trim(),
        }
    }

    async validate() {
        const schema = Joi.object({
            firstName: Joi.string().required(),
            lastName: Joi.string().required(),
            username: Joi.string().alphanum().min(3).max(30).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
        });

        const { error } = await schema.validateAsync(this.data);

        if (error) {
            throw new Error(error.details[0].message);
        }
    }

    async hashPassword() {
        this.data.password = await bcrypt.hash(this.data.password, 10);
    }
}

export default CreateUserDTO;
