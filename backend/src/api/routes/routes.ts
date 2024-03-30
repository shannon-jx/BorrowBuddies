import express from 'express';
import userController from '../controllers/user.controller';
import listingController from '../controllers/listing.controller';
import offerController from '../controllers/offer.controller';
import orderController from '../controllers/order.controller';
import reviewController from '../controllers/review.controller';

const router = express.Router();

router.use(userController);
router.use(listingController);
router.use(offerController);
router.use(orderController);
router.use(reviewController);

export default router;
