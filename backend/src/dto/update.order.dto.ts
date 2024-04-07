import Joi from "joi";

import { OrderStatus, Prisma } from "@prisma/client";

import { ValidationError } from "../utils/error.utils";

class UpdateOrderDTO {

    data: Prisma.OrderUpdateInput;

    constructor(data: any) {
        this.data = {
            ...data.orderStatus && { orderStatus: data.orderStatus.toUpperCase() },
        };
    }

    async validate() {
        const schema = Joi.object({
            orderStatus: Joi.string().valid(...Object.values(OrderStatus)).required(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default UpdateOrderDTO;
