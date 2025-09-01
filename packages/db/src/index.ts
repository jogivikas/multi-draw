import { PrismaClient } from "@prisma/client";

// singleton instance
export const prismaClient = new PrismaClient();

// re-export the class too
export { PrismaClient };
