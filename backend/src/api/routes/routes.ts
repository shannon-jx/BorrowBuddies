import express from 'express';

import imageController from '../controllers/image.controller';
import listingController from '../controllers/listing.controller';
import offerController from '../controllers/offer.controller';
import orderController from '../controllers/order.controller';
import reviewController from '../controllers/review.controller';
import userController from '../controllers/user.controller';
import wishlistController from '../controllers/wishlist.controller';

const router = express.Router();

router.use(imageController)
router.use(userController);
router.use(listingController);
router.use(offerController);
router.use(orderController);
router.use(reviewController);
router.use(wishlistController);

export default router;
