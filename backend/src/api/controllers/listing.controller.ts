import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';

import CreateListingDTO from '../../dto/create.listing.dto';
import UpdateListingDTO from '../../dto/update.listing.dto';
import { geolocatorService } from '../../services/geolocator.service';
import { createListing, deleteListing, getAllBorrowerListings, getAllLenderListings, getListingById, getListings, updateListing } from '../../services/listing.service';

const router = express.Router();

router.post('/listings', asyncWrapper(async (req: Request, res: Response) => {
    const { latitude, longitude } = await geolocatorService.getCoordinatesByPostalCode(req.body.postalCode);
    const createListingDTO = new CreateListingDTO(req.body, latitude, longitude);
    const listing = await createListing(createListingDTO);
    res.status(201).json({ listing });
}));

router.get('/listings', asyncWrapper(async (req: Request, res: Response) => {
    const listings = await getListings();
    res.status(200).json({ listings });
}));

router.get('/listings/lender', asyncWrapper(async (req: Request, res: Response) => {
    const listings = await getAllLenderListings();
    res.status(200).json({ listings });
}));

router.get('/listings/borrower', asyncWrapper(async (req: Request, res: Response) => {
    const listings = await getAllBorrowerListings();
    res.status(200).json({ listings });
}));

router.get('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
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
    const updateListingDTO = new UpdateListingDTO(req.body);
    const updatedListing = await updateListing(listingId, updateListingDTO);
    res.status(200).json({ listing: updatedListing });
}));

router.delete('/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    await deleteListing(listingId);
    res.status(204).json({ message: 'Listing deleted successfully' });
}));

export default router;
