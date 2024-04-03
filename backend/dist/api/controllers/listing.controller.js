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
const create_listing_dto_1 = __importDefault(require("../../dto/create.listing.dto"));
const update_listing_dto_1 = __importDefault(require("../../dto/update.listing.dto"));
const listing_service_1 = require("../../services/listing.service");
const geolocator_utils_1 = require("../../utils/geolocator.utils");
const router = express_1.default.Router();
router.post('/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const listings = yield (0, listing_service_1.getAllLenderListings)();
    res.status(200).json({ listings });
})));
router.get('/listings/borrower', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listings = yield (0, listing_service_1.getAllBorrowerListings)();
    res.status(200).json({ listings });
})));
router.get('/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    const listing = yield (0, listing_service_1.getListingById)(listingId);
    if (listing) {
        res.status(200).json({ listing });
    }
    else {
        res.status(404).json({ message: 'Listing not found' });
    }
})));
router.put('/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    const updateListingDTO = new update_listing_dto_1.default(req.body);
    const updatedListing = yield (0, listing_service_1.updateListing)(listingId, updateListingDTO);
    res.status(200).json({ listing: updatedListing });
})));
router.delete('/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    yield (0, listing_service_1.deleteListing)(listingId);
    res.status(204).json({ message: 'Listing deleted successfully' });
})));
exports.default = router;
