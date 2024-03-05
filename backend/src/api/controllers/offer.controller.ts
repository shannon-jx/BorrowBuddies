import express, { Request, Response, NextFunction } from "express";
import asyncWrapper from "../../utils/asyncWrapper";

import { createOffer, getOfferById, getOffers, updateOffer } from "../../services/offer.service";
import CreateOfferDTO from "../../dto/create.offer.dto";
import UpdateOfferDTO from "../../dto/update.offer.dto";

const router = express.Router();

router.post('/offers', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const createOfferDTO = new CreateOfferDTO(req.body);
    const offer = await createOffer(createOfferDTO);
    res.status(201).json({ offer });
}));

router.get('/offers', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const offers = await getOffers();
    res.status(200).json({ offers });
}));

router.get('/offers/:offerId', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const offerId = parseInt(req.params.offerId);
    const offer = await getOfferById(offerId);
    if (offer) {
        res.status(200).json({ offer });
    } else {
        res.status(404).json({ message: 'Offer not found' });
    }
}));

router.put('/offers/:offerId', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const offerId = parseInt(req.params.offerId);
    const updateOfferDTO = new UpdateOfferDTO(req.body);
    const updatedOffer = await updateOffer(offerId, updateOfferDTO);
    res.status(200).json({ offer: updatedOffer });
}));

export default router;
