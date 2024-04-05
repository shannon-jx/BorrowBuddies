import Joi from 'joi';

import { ListingStatus, Prisma, ProductCategory } from '@prisma/client';

import { ValidationError } from '../utils/error.utils';

class UpdateListingDTO {

    data: Prisma.ListingUpdateInput;

    constructor(data: any, latitude?: number, longitude?: number) {
        this.data = {
            ...data.itemName && { itemName: data.itemName.trim() },
            ...data.description && { description: data.description.trim() },
            ...data.condition && { condition: data.condition.trim().toUpperCase() },
            ...data.productCategory && { productCategory: data.productCategory.toUpperCase() },
            ...data.pricePerDay && { pricePerDay: data.pricePerDay },
            ...data.depositAmount && { depositAmount: data.depositAmount },
            ...data.postalCode && { postalCode: data.postalCode },
            ...data.latitude && { latitude },
            ...data.longitude && { longitude },
            ...data.listingStatus && { listingStatus: data.listingStatus.toUpperCase() },
        }
    }

    async validate() {
        const schema = Joi.object({
            itemName: Joi.string().min(1).optional(),
            description: Joi.string().min(1).optional(),
            condition: Joi.string().min(1).optional(),
            productCategory: Joi.string().valid(...Object.values(ProductCategory)).optional(),
            pricePerDay: Joi.number().positive().optional(),
            depositAmount: Joi.number().positive().allow(null),
            postalCode: Joi.string().min(1).optional(),
            latitude: Joi.number().min(-90).max(90).optional(),
            longitude: Joi.number().min(-180).max(180).optional(),
            listingStatus: Joi.string().valid(ListingStatus.AVAILABLE, ListingStatus.ON_LOAN, ListingStatus.LOOKING_FOR, ListingStatus.ITEM_FOUND).optional(),
        });

        try {
            await schema.validateAsync(this.data, { abortEarly: false });
        } catch (error) {
            throw new ValidationError("Validation failed", (error as Joi.ValidationError).details.map(detail => detail.message));
        }
    }
}

export default UpdateListingDTO;
