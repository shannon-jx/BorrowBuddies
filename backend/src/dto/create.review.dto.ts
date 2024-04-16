import Joi from "joi";

import { Prisma } from "@prisma/client";

import { ValidationError } from "../utils/error.utils";

class CreateReviewDTO {

    data: Prisma.ReviewCreateInput;

    constructor(data: any) {
        this.data = {
            rating: data.rating,
            comment: data.comment ? data.comment.trim() : null,
            order: {
                connect: {
                    id: data.orderId,
                },
            },
            reviewer: {
                connect: {
                    id: data.reviewerId,
                },
            },
            reviewee: {
                connect: {
                    id: data.revieweeId,
                },
            },
        }
    }

    async validate() {
        const schema = Joi.object({
            rating: Joi.number().integer().min(1).max(5).required(),
            comment: Joi.string().min(1).allow(null, ''),
            order: Joi.object({
                connect: Joi.object({
                    id: Joi.number().positive().required()
                })
            }).required(),
            reviewer: Joi.object({
                connect: Joi.object({
                    id: Joi.number().positive().required()
                })
            }).required(),
            reviewee: Joi.object({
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

export default CreateReviewDTO;
