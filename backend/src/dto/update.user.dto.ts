import { Prisma } from "@prisma/client";

class UpdateUserDTO {

    data: Prisma.UserUpdateInput;

    constructor(data: any) {
        this.data = {
            firstName: data.firstName?.trim(),
            lastName: data.lastName?.trim(),
            gender: data.gender,
            contactNumber: data.contactNumber?.trim(),
            birthday: data.birthday,
        };
    }
}

export default UpdateUserDTO;
