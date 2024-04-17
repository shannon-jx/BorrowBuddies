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
const client_1 = require("@prisma/client");
const create_listing_dto_1 = __importDefault(require("../../dto/create.listing.dto"));
const update_listing_dto_1 = __importDefault(require("../../dto/update.listing.dto"));
const listing_service_1 = require("../../services/listing.service");
const error_utils_1 = require("../../utils/error.utils");
const geolocator_utils_1 = require("../../utils/geolocator.utils");
const router = express_1.default.Router();
router.post('/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const parsedPostalCode = parseInt(req.body.postalCode);
        if (isNaN(parsedPostalCode) || parsedPostalCode < 10000 || parsedPostalCode > 999999) {
            throw new error_utils_1.ValidationError("Invalid postal code: Postal code must be within the range 010000 to 999999.");
        }
    }
    catch (error) {
        console.error('Error processing postal code:', error);
        throw error;
    }
    const { latitude, longitude } = yield geolocator_utils_1.geolocator.getCoordinatesByPostalCode(req.body.postalCode);
    const createListingDTO = new create_listing_dto_1.default(req.body, latitude, longitude);
    const listing = yield (0, listing_service_1.createListing)(createListingDTO);
    res.status(201).json({ listing });
})));
router.get('/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listings = yield (0, listing_service_1.getListings)();
    res.status(200).json({ listings });
})));
router.get('/listings/lender', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listings = yield (0, listing_service_1.getListings)(undefined, client_1.ListingType.LENDER);
    res.status(200).json({ listings });
})));
router.get('/listings/borrower', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listings = yield (0, listing_service_1.getListings)(undefined, client_1.ListingType.BORROWER);
    res.status(200).json({ listings });
})));
router.get('/listings/categories/:productCategory', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const productCategory = req.params.productCategory.replace(/-/g, '_').toUpperCase();
    try {
        if (!Object.values(client_1.ProductCategory).includes(productCategory)) {
            throw new error_utils_1.BadRequestError(`Invalid product category. Product category must be one of ${Object.values(client_1.ProductCategory)}`);
        }
    }
    catch (error) {
        console.error('Error parsing product category:', error);
        throw error;
    }
    const listings = yield (0, listing_service_1.getListings)(productCategory);
    res.status(200).json({ listings });
})));
router.get('/listings/categories/:productCategory/lender', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const productCategory = req.params.productCategory.replace(/-/g, '_').toUpperCase();
    try {
        if (!Object.values(client_1.ProductCategory).includes(productCategory)) {
            throw new error_utils_1.BadRequestError(`Invalid product category. Product category must be one of ${Object.values(client_1.ProductCategory)}`);
        }
    }
    catch (error) {
        console.error('Error parsing product category:', error);
        throw error;
    }
    const listings = yield (0, listing_service_1.getListings)(productCategory, client_1.ListingType.LENDER);
    res.status(200).json({ listings });
})));
router.get('/listings/categories/:productCategory/borrower', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const productCategory = req.params.productCategory.replace(/-/g, '_').toUpperCase();
    try {
        if (!Object.values(client_1.ProductCategory).includes(productCategory)) {
            throw new error_utils_1.BadRequestError(`Invalid product category. Product category must be one of ${Object.values(client_1.ProductCategory)}`);
        }
    }
    catch (error) {
        console.error('Error parsing product category:', error);
        throw error;
    }
    const listings = yield (0, listing_service_1.getListings)(productCategory, client_1.ListingType.BORROWER);
    res.status(200).json({ listings });
})));
router.get('/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const listing = yield (0, listing_service_1.getListingById)(listingId);
    res.status(200).json({ listing });
})));
router.get('/users/:userId/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const listings = yield (0, listing_service_1.getUserListings)(userId);
    res.status(200).json({ listings });
})));
router.get('/users/:userId/listings/lender', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const listings = yield (0, listing_service_1.getUserListings)(userId, client_1.ListingType.LENDER);
    res.status(200).json({ listings });
})));
router.get('/users/:userId/listings/borrower', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const listings = yield (0, listing_service_1.getUserListings)(userId, client_1.ListingType.BORROWER);
    res.status(200).json({ listings });
})));
router.get('/users/:userId/listings/:listingStatus', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    const listingStatus = req.params.listingStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (!Object.values(client_1.ListingStatus).includes(listingStatus)) {
            throw new error_utils_1.BadRequestError(`Invalid listing status. Listing status must be one of ${Object.values(client_1.ListingStatus)}`);
        }
    }
    catch (error) {
        console.error('Error parsing user ID or listing status:', error);
        throw error;
    }
    const listings = yield (0, listing_service_1.getUserListings)(userId, undefined, listingStatus);
    res.status(200).json({ listings });
})));
router.put('/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    let latitude, longitude;
    if (req.body.hasOwnProperty('postalCode')) {
        try {
            const parsedPostalCode = parseInt(req.body.postalCode, 10);
            if (isNaN(parsedPostalCode) || parsedPostalCode < 10000 || parsedPostalCode > 999999) {
                throw new error_utils_1.ValidationError("Invalid postal code: Postal code must be within the range 10000 to 999999.");
            }
            const coordinates = yield geolocator_utils_1.geolocator.getCoordinatesByPostalCode(req.body.postalCode);
            latitude = coordinates.latitude;
            longitude = coordinates.longitude;
        }
        catch (error) {
            console.error('Error processing postal code:', error);
            throw error;
        }
    }
    const updateListingDTO = req.body.hasOwnProperty('postalCode')
        ? new update_listing_dto_1.default(req.body, latitude, longitude)
        : new update_listing_dto_1.default(req.body);
    const updatedListing = yield (0, listing_service_1.updateListing)(listingId, updateListingDTO);
    res.status(200).json({ listing: updatedListing });
})));
router.delete('/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const deletedListing = yield (0, listing_service_1.deleteListing)(listingId);
    res.status(200).json({ listing: deletedListing });
})));
exports.default = router;
