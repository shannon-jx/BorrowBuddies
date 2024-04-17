import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import { ListingStatus, ListingType, ProductCategory } from '@prisma/client';

import CreateListingDTO from '../../dto/create.listing.dto';
import UpdateListingDTO from '../../dto/update.listing.dto';
import { createListing, deleteListing, getListingById, getListings, getUserListings, updateListing } from '../../services/listing.service';
import { BadRequestError, ValidationError } from '../../utils/error.utils';
import { geolocator } from '../../utils/geolocator.utils';

const router = express.Router();

router.post('/listings', asyncWrapper(async (req: Request, res: Response) => {
    try {
        const parsedPostalCode = parseInt(req.body.postalCode);
        if (isNaN(parsedPostalCode) || parsedPostalCode < 10000 || parsedPostalCode > 999999) {
            throw new ValidationError("Invalid postal code: Postal code must be within the range 010000 to 999999.");
        }
    } catch (error) {
        console.error('Error processing postal code:', error);
        throw error;
    }
    const { latitude, longitude } = await geolocator.getCoordinatesByPostalCode(req.body.postalCode);
    const createListingDTO = new CreateListingDTO(req.body, latitude, longitude);
    const listing = await createListing(createListingDTO);
    res.status(201).json({ listing });
}));

router.get('/listings', asyncWrapper(async (req: Request, res: Response) => {
    const listings = await getListings();
    res.status(200).json({ listings });
}));

router.get('/listings/lender', asyncWrapper(async (req: Request, res: Response) => {
    const listings = await getListings(undefined, ListingType.LENDER);
    res.status(200).json({ listings });
}));

router.get('/listings/borrower', asyncWrapper(async (req: Request, res: Response) => {
    const listings = await getListings(undefined, ListingType.BORROWER);
    res.status(200).json({ listings });
}));

router.get('/listings/categories/:productCategory', asyncWrapper(async (req: Request, res: Response) => {
    const productCategory = req.params.productCategory.replace(/-/g, '_').toUpperCase();
    try {
        if (!Object.values(ProductCategory).includes(productCategory as any)) {
            throw new BadRequestError(`Invalid product category. Product category must be one of ${Object.values(ProductCategory)}`);
        }
    } catch (error) {
        console.error('Error parsing product category:', error);
        throw error;
    }
    const listings = await getListings(productCategory as ProductCategory);
    res.status(200).json({ listings });
}));

router.get('/listings/categories/:productCategory/lender', asyncWrapper(async (req: Request, res: Response) => {
    const productCategory = req.params.productCategory.replace(/-/g, '_').toUpperCase();
    try {
        if (!Object.values(ProductCategory).includes(productCategory as any)) {
            throw new BadRequestError(`Invalid product category. Product category must be one of ${Object.values(ProductCategory)}`);
        }
    } catch (error) {
        console.error('Error parsing product category:', error);
        throw error;
    }
    const listings = await getListings(productCategory as ProductCategory, ListingType.LENDER);
    res.status(200).json({ listings });
}));

router.get('/listings/categories/:productCategory/borrower', asyncWrapper(async (req: Request, res: Response) => {
    const productCategory = req.params.productCategory.replace(/-/g, '_').toUpperCase();
    try {
        if (!Object.values(ProductCategory).includes(productCategory as any)) {
            throw new BadRequestError(`Invalid product category. Product category must be one of ${Object.values(ProductCategory)}`);
        }
    } catch (error) {
        console.error('Error parsing product category:', error);
        throw error;
    }
    const listings = await getListings(productCategory as ProductCategory, ListingType.BORROWER);
    res.status(200).json({ listings });
}));

router.get('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const listing = await getListingById(listingId);
    res.status(200).json({ listing });
}));

router.get('/users/:userId/listings', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const listings = await getUserListings(userId);
    res.status(200).json({ listings });
}));

router.get('/users/:userId/listings/lender', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const listings = await getUserListings(userId, ListingType.LENDER);
    res.status(200).json({ listings });
}));

router.get('/users/:userId/listings/borrower', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const listings = await getUserListings(userId, ListingType.BORROWER);
    res.status(200).json({ listings });
}));

router.get('/users/:userId/listings/:listingStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const listingStatus = req.params.listingStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (!Object.values(ListingStatus).includes(listingStatus as any)) {
            throw new BadRequestError(`Invalid listing status. Listing status must be one of ${Object.values(ListingStatus)}`);
        }
    } catch (error) {
        console.error('Error parsing user ID or listing status:', error);
        throw error;
    }
    const listings = await getUserListings(userId, undefined, listingStatus as ListingStatus);
    res.status(200).json({ listings });
}));

router.put('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    let latitude, longitude;
    if (req.body.hasOwnProperty('postalCode')) {
        try {
            const parsedPostalCode = parseInt(req.body.postalCode, 10);
            if (isNaN(parsedPostalCode) || parsedPostalCode < 10000 || parsedPostalCode > 999999) {
                throw new ValidationError("Invalid postal code: Postal code must be within the range 10000 to 999999.");
            }
            const coordinates = await geolocator.getCoordinatesByPostalCode(req.body.postalCode);
            latitude = coordinates.latitude;
            longitude = coordinates.longitude;
        } catch (error) {
            console.error('Error processing postal code:', error);
            throw error;
        }
    }
    const updateListingDTO = req.body.hasOwnProperty('postalCode')
        ? new UpdateListingDTO(req.body, latitude, longitude)
        : new UpdateListingDTO(req.body);
    const updatedListing = await updateListing(listingId, updateListingDTO);
    res.status(200).json({ listing: updatedListing });
}));

router.delete('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const deletedListing = await deleteListing(listingId);
    res.status(200).json({ listing: deletedListing });
}));

export default router;
