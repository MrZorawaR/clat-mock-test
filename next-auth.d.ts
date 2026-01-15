import { DefaultSession } from "next-auth";
import { ROLE_ENUM } from "@/features/user/domain/RolesType";

declare module "next-auth" {
    interface User {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        phoneNo: string;
        state: string;
        city: string;
        role: ROLE_ENUM;
    }

    interface Session {
        user: {
            id: string;
            firstName: string;
            lastName: string;
            email: string;
            phoneNo: string;
            state: string;
            city: string;
            role: ROLE_ENUM;
        } & DefaultSession["user"];
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        phoneNo: string;
        state: string;
        city: string;
        role: ROLE_ENUM;
    }
}