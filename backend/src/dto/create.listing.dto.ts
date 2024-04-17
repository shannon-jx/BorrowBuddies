import Joi from 'joi';

import { ListingStatus, ListingType, Prisma, ProductCategory } from '@prisma/client';

import { ValidationError } from '../utils/error.utils';

class CreateListingDTO {

    data: Prisma.ListingCreateInput;

    constructor(data: any, latitude: number, longitude: number) {
        this.data = {
            listingType: data.listingType.toUpperCase(),
            itemName: data.itemName.trim(),
            description: data.description.trim(),
            condition: data.condition.trim().toUpperCase(),
            productCategory: data.productCategory.toUpperCase(),
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount,
            postalCode: data.postalCode,
            latitude: latitude,
            longitude: longitude,
            listingStatus: data.listingType === ListingType.LENDER ? ListingStatus.AVAILABLE : ListingStatus.LOOKING_FOR,
            user: {
                connect: {
                    id: data.userId,
                },
            },
        }
    }

    async validate() {
        const schema = Joi.object({
            listingType: Joi.string().valid(...Object.values(ListingType)).required(),
            itemName: Joi.string().min(1).required(),
            description: Joi.string().min(1).required(),
            condition: Joi.string().min(1).required(),
            productCategory: Joi.string().valid(...Object.values(ProductCategory)).required(),
            pricePerDay: Joi.number().positive().required(),
            depositAmount: Joi.number().positive().allow(null),
            postalCode: Joi.string().min(1).required(),
            latitude: Joi.number().min(-90).max(90).required(),
            longitude: Joi.number().min(-180).max(180).required(),
            listingStatus: Joi.string().valid(ListingStatus.AVAILABLE, ListingStatus.LOOKING_FOR).required(),
            user: Joi.object({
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

export default CreateListingDTO;
