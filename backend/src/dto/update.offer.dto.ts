import Joi from "joi";

import { OfferStatus, Prisma } from "@prisma/client";

import { ValidationError } from "../utils/error.utils";

class UpdateOfferDTO {

    data: Prisma.OfferUpdateInput;

    constructor(data: any) {
        this.data = {
            ...data.offerStatus && { offerStatus: data.offerStatus.toUpperCase() },
        }
    }

    async validate() {
        const schema = Joi.object({
            offerStatus: Joi.string().valid(OfferStatus.PENDING, OfferStatus.ACCEPTED, OfferStatus.REJECTED).required(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default UpdateOfferDTO;
