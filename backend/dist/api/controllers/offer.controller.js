"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const asyncwrapper_utils_1 = __importDefault(require("../../utils/asyncwrapper.utils"));
const create_offer_dto_1 = __importDefault(require("../../dto/create.offer.dto"));
const update_offer_dto_1 = __importDefault(require("../../dto/update.offer.dto"));
const offer_service_1 = require("../../services/offer.service");
const error_utils_1 = require("../../utils/error.utils");
const router = express_1.default.Router();
router.post('/offers', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.body.listingId);
    const lenderId = parseInt(req.body.lenderId);
    const borrowerId = parseInt(req.body.borrowerId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
        else if (isNaN(lenderId)) {
            throw new error_utils_1.BadRequestError('Invalid lender ID.');
        }
        else if (isNaN(borrowerId)) {
            throw new error_utils_1.BadRequestError('Invalid borrower ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID, lender ID, or borrower ID:', error);
        throw error;
    }
    const createOfferDTO = new create_offer_dto_1.default(req.body);
    const offer = yield (0, offer_service_1.createOffer)(createOfferDTO);
    res.status(201).json({ offer });
})));
router.get('/offers', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const offers = yield (0, offer_service_1.getOffers)();
    res.status(200).json({ offers });
})));
router.get('/offers/:offerId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const offerId = parseInt(req.params.offerId);
    try {
        if (isNaN(offerId)) {
            throw new error_utils_1.BadRequestError('Invalid offer ID.');
        }
    }
    catch (error) {
        console.error('Error parsing offer ID:', error);
        throw error;
    }
    const offer = yield (0, offer_service_1.getOfferById)(offerId);
    res.status(200).json({ offer });
})));
router.get('/users/:userId/offers/lender', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const offers = yield (0, offer_service_1.getUserOffers)(userId, 'lender');
    res.status(200).json({ offers });
})));
router.get('/users/:userId/offers/borrower', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const offers = yield (0, offer_service_1.getUserOffers)(userId, 'borrower');
    res.status(200).json({ offers });
})));
router.put('/offers/:offerId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const offerId = parseInt(req.params.offerId);
    try {
        if (isNaN(offerId)) {
            throw new error_utils_1.BadRequestError('Invalid offer ID.');
        }
    }
    catch (error) {
        console.error('Error parsing offer ID:', error);
        throw error;
    }
    const updateOfferDTO = new update_offer_dto_1.default(req.body);
    const updatedOffer = yield (0, offer_service_1.updateOffer)(offerId, updateOfferDTO);
    res.status(200).json({ offer: updatedOffer });
})));
router.delete('/offers/:offerId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const offerId = parseInt(req.params.offerId);
    try {
        if (isNaN(offerId)) {
            throw new error_utils_1.BadRequestError('Invalid offer ID.');
        }
    }
    catch (error) {
        console.error('Error parsing offer ID:', error);
        throw error;
    }
    const deletedOffer = yield (0, offer_service_1.deleteOffer)(offerId);
    res.status(200).json({ offer: deletedOffer });
})));
exports.default = router;
