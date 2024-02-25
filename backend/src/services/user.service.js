const prisma = require("../../prisma/prismaClient");

const createUser = async (newUserDTO) => {
    try {
        await newUserDTO.validate();
        const user = await prisma.user.create({
            data: {
                firstName: newUserDTO.firstName,
                lastName: newUserDTO.lastName,
                username: newUserDTO.username,
                email: newUserDTO.email,
                password: newUserDTO.password,
            },
            select: {
                id: true,
                firstName: true,
                lastName: true,
                username: true,
                email: true,
            }
        });
        return user;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}

module.exports = { createUser };
