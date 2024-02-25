const express = require('express');
const userController = require('../controllers/user.controller');
const listingController = require('../controllers/listing.controller'); // Import listing controller

const router = express.Router();

router.use('/api', userController);
router.use('/api', listingController);

module.exports = router;
