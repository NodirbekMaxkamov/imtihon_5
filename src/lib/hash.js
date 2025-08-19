import bcrypt from "bcrypt";

export const HashService = {
    hashPassword:async (password) => await bcrypt.hash(password,10),
    comparePassword:async(password,hashPassword) => await bcrypt.compare(password,hashPassword)
}
