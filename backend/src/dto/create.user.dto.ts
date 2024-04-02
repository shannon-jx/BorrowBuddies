import Joi from 'joi';
import bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';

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
