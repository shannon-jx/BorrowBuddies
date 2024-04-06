import Joi from "joi";

import { OrderStatus, Prisma } from "@prisma/client";

import { ValidationError } from "../utils/error.utils";

class UpdateOrderDTO {

    data: Prisma.OrderUpdateInput;

    constructor(data: any) {
        this.data = {
            ...data.orderStatus && { orderStatus: data.orderStatus.toUpperCase() },
            ...data.collectionPhoto && { collectionPhoto: data.collectionPhoto },
            ...data.returnPhoto && { returnPhoto: data.returnPhoto },
        };
    }

    async validate() {
        const schema = Joi.object({
            orderStatus: Joi.string().valid(...Object.values(OrderStatus)).required(),
            collectionPhoto: Joi.string().uri().optional(),
            returnPhoto: Joi.string().uri().optional(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default UpdateOrderDTO;
