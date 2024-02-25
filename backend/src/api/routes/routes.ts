import express from 'express';
import userController from '../controllers/user.controller';
import listingController from '../controllers/listing.controller';

const router = express.Router();

router.use(userController);
router.use(listingController);

export default router;
