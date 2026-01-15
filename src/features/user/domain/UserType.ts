import { RolesType } from "./RolesType";

export type UserType = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNo: string;
    state: string;
    city: string;
    role: RolesType;
};