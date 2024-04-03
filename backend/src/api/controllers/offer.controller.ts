import express, { Request, Response } from "express";
import asyncWrapper from "../../utils/asyncwrapper.utils";

import CreateOfferDTO from "../../dto/create.offer.dto";
import UpdateOfferDTO from "../../dto/update.offer.dto";
import { createOffer, getOfferById, getOffers, updateOffer } from "../../services/offer.service";

const router = express.Router();

router.post('/offers', asyncWrapper(async (req: Request, res: Response) => {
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
    const offer = await getOfferById(offerId);
    if (offer) {
        res.status(200).json({ offer });
    } else {
        res.status(404).json({ message: 'Offer not found' });
    }
}));

router.put('/offers/:offerId', asyncWrapper(async (req: Request, res: Response) => {
    const offerId = parseInt(req.params.offerId);
    const updateOfferDTO = new UpdateOfferDTO(req.body);
    const updatedOffer = await updateOffer(offerId, updateOfferDTO);
    res.status(200).json({ offer: updatedOffer });
}));

export default router;
