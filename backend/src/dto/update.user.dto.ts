import { Prisma } from "@prisma/client";
import Joi from "joi";

import { ValidationError } from "../utils/error.utils";

class UpdateUserDTO {
    data: Prisma.UserUpdateInput;

    constructor(data: any) {
        this.data = {
            ...data.firstName && { firstName: data.firstName.trim() },
            ...data.lastName && { lastName: data.lastName.trim() },
            ...data.gender && { gender: data.gender },
            ...data.contactNumber && { contactNumber: data.contactNumber.trim() },
            ...data.birthday && { birthday: data.birthday },
        };
    }

    async validate() {
        const schema = Joi.object({
            firstName: Joi.string().optional(),
            lastName: Joi.string().optional(),
            gender: Joi.string().valid('WOMAN', 'MAN', 'NON_BINARY', 'PREFER_NOT_TO_SAY').optional(),
            contactNumber: Joi.string().optional(),
            birthday: Joi.date().iso().optional(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default UpdateUserDTO;
