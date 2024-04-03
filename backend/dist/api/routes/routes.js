"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const listing_controller_1 = __importDefault(require("../controllers/listing.controller"));
const offer_controller_1 = __importDefault(require("../controllers/offer.controller"));
const order_controller_1 = __importDefault(require("../controllers/order.controller"));
const review_controller_1 = __importDefault(require("../controllers/review.controller"));
const user_controller_1 = __importDefault(require("../controllers/user.controller"));
const router = express_1.default.Router();
router.use(user_controller_1.default);
router.use(listing_controller_1.default);
router.use(offer_controller_1.default);
router.use(order_controller_1.default);
router.use(review_controller_1.default);
exports.default = router;
