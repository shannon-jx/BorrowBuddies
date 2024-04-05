import Joi from "joi";

import { OfferStatus, Prisma } from "@prisma/client";

import { ValidationError } from "../utils/error.utils";

class CreateOfferDTO {

    data: Prisma.OfferCreateInput;

    constructor(data: any) {
        this.data = {
            startDate: data.startDate,
            endDate: data.endDate,
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount,
            offerStatus: data.offerStatus,
            listing: {
                connect: {
                    id: data.listingId,
                },
            },
            lender: {
                connect: {
                    id: data.lenderId,
                },
            },
            borrower: {
                connect: {
                    id: data.borrowerId,
                },
            },
        }
    }

    async validate() {
        const schema = Joi.object({
            startDate: Joi.date().iso().required(),
            endDate: Joi.date().iso().required(),
            pricePerDay: Joi.number().positive().required(),
            depositAmount: Joi.number().positive().required(),
            offerStatus: Joi.string().valid(OfferStatus.PENDING).required(),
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
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default CreateOfferDTO;
