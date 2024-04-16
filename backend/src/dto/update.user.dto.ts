import Joi from "joi";

import { AccountStatus, Gender, Prisma } from "@prisma/client";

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
            ...data.accountStatus && { accountStatus: data.accountStatus },
        };
    }

    async validate() {
        const schema = Joi.object({
            firstName: Joi.string().optional(),
            lastName: Joi.string().optional(),
            gender: Joi.string().valid(...Object.values(Gender)).optional(),
            contactNumber: Joi.string().optional(),
            birthday: Joi.date().iso().optional(),
            accountStatus: Joi.string().valid(AccountStatus.ACTIVE, AccountStatus.BANNED).optional(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default UpdateUserDTO;
