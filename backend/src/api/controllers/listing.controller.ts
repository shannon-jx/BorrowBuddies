import express, { Request, Response, NextFunction } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';

import ListingDTO from '../../dto/listing.dto';
import { createListing, getListings, getListingById, deleteListing, updateListing } from '../../services/listing.service';

const router = express.Router();

router.post('/listing', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const listingDTO = new ListingDTO(req.body);
    const listing = await createListing(listingDTO);
    res.status(201).json({ listing });
}));

router.get('/listings', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const listings = await getListings();
    res.status(200).json({ listings });
}));

router.get('/listings/:listingId', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const listingId = parseInt(req.params.listingId);
    const listing = await getListingById(listingId);
    if (listing) {
        res.status(200).json({ listing });
    } else {
        res.status(404).json({ message: 'Listing not found' });
    }
}));

router.put('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    const updateData = req.body;
    const updatedListing = await updateListing(listingId, updateData);
    res.status(200).json({ listing: updatedListing });
}));

router.delete('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    await deleteListing(listingId);
    res.status(204).json({ message: 'Listing deleted successfully' });
}));

export default router;
