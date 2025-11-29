import bcrypt from "bcrypt";
import { User } from "../models/user.js";
export const register = async (req, res) => {
    const { name, lastname, email, password, credential, status } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    User.create({
        name: name,
        lastname: lastname,
        email: email,
        password: passwordHash,
        credential: credential,
        status: 1
    });
    res.json({
        msg: `Usuario ${name} ${lastname} creado correctamente`
    });
};
//# sourceMappingURL=products.js.map