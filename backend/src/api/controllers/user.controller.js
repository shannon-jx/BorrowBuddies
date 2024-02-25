const express = require('express');

const { createUser } = require('../../services/user.service');
const CreateUserDTO = require('../../dto/CreateUserDTO');
const asyncWrapper = require('../../utils/asyncWrapper');

const router = express.Router();

router.post('/user', asyncWrapper(async (req, res, next) => {
    const userDTO = new CreateUserDTO(req.body);
    const user = await createUser(userDTO);
    res.status(201).json({ user });
}));

module.exports = router;
