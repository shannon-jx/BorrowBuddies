import Joi from "joi";

import { Prisma } from "@prisma/client";

import { ValidationError } from "../utils/error.utils";

class CreateOfferDTO {

    data: Prisma.OfferCreateInput;

    constructor(data: any) {
        this.data = {
            startDate: data.startDate,
            endDate: data.endDate,
            pricePerDay: parseInt(data.pricePerDay),
            depositAmount: parseInt(data.depositAmount),
            listing: {
                connect: {
                    id: parseInt(data.listingId),
                },
            },
            lender: {
                connect: {
                    id: parseInt(data.lenderId),
                },
            },
            borrower: {
                connect: {
                    id: parseInt(data.borrowerId),
                },
            },
            offererId: parseInt(data.offererId),
            offereeId: parseInt(data.offereeId),
        }
    }

    async validate() {
        const schema = Joi.object({
            startDate: Joi.date().iso().required(),
            endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
            pricePerDay: Joi.number().positive().required(),
            depositAmount: Joi.number().positive().required(),
            listing: Joi.object({
                connect: Joi.object({
                    id: Joi.number().positive().required()
                })
            }).required(),
            lender: Joi.object({
                connect: Joi.object({
                    id: Joi.number().positive().required()
                })
            }).required(),
            borrower: Joi.object({
                connect: Joi.object({
                    id: Joi.number().positive().required()
                })
            }).required(),
            offererId: Joi.number().positive().required(),
            offereeId: Joi.number().positive().required(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default CreateOfferDTO;
