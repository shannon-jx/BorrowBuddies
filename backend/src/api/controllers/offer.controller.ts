import express, { Request, Response } from "express";
import asyncWrapper from "../../utils/asyncwrapper.utils";

import CreateOfferDTO from "../../dto/create.offer.dto";
import UpdateOfferDTO from "../../dto/update.offer.dto";
import { createOffer, deleteOffer, getOfferById, getOffers, getUserOffers, updateOffer } from "../../services/offer.service";
import { BadRequestError } from "../../utils/error.utils";

const router = express.Router();

router.post('/offers', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.body.listingId);
    const lenderId = parseInt(req.body.lenderId);
    const borrowerId = parseInt(req.body.borrowerId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        } else if (isNaN(lenderId)) {
            throw new BadRequestError('Invalid lender ID.');
        } else if (isNaN(borrowerId)) {
            throw new BadRequestError('Invalid borrower ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID, lender ID, or borrower ID:', error);
        throw error;
    }
    const createOfferDTO = new CreateOfferDTO(req.body);
    const offer = await createOffer(createOfferDTO);
    res.status(201).json({ offer });
}));

router.get('/offers', asyncWrapper(async (req: Request, res: Response) => {
    const offers = await getOffers();
    res.status(200).json({ offers });
}));

router.get('/offers/:offerId', asyncWrapper(async (req: Request, res: Response) => {
    const offerId = parseInt(req.params.offerId);
    try {
        if (isNaN(offerId)) {
            throw new BadRequestError('Invalid offer ID.');
        }
    } catch (error) {
        console.error('Error parsing offer ID:', error);
        throw error;
    }
    const offer = await getOfferById(offerId);
    res.status(200).json({ offer });
}));

router.get('/users/:userId/offers/lender', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const offers = await getUserOffers(userId, 'lender');
    res.status(200).json({ offers });
}));

router.get('/users/:userId/offers/borrower', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const offers = await getUserOffers(userId, 'borrower');
    res.status(200).json({ offers });
}));

router.put('/offers/:offerId', asyncWrapper(async (req: Request, res: Response) => {
    const offerId = parseInt(req.params.offerId);
    try {
        if (isNaN(offerId)) {
            throw new BadRequestError('Invalid offer ID.');
        }
    } catch (error) {
        console.error('Error parsing offer ID:', error);
        throw error;
    }
    const updateOfferDTO = new UpdateOfferDTO(req.body);
    const updatedOffer = await updateOffer(offerId, updateOfferDTO);
    res.status(200).json({ offer: updatedOffer });
}));

router.delete('/offers/:offerId', asyncWrapper(async (req: Request, res: Response) => {
    const offerId = parseInt(req.params.offerId);
    try {
        if (isNaN(offerId)) {
            throw new BadRequestError('Invalid offer ID.');
        }
    } catch (error) {
        console.error('Error parsing offer ID:', error);
        throw error;
    }
    const deletedOffer = await deleteOffer(offerId);
    res.status(200).json({ offer: deletedOffer });
}));

export default router;
