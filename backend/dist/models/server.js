import express, {} from "express";
import sequelize from "../database/connection.js";
import routerUser from "../routes/user.js";
import cors from "cors";
import { User } from "./user.js";
class Server {
    app;
    port;
    constructor() {
        this.app = express();
        this.port = Number(process.env.PORT) || 3000;
        this.listen();
        this.midlewares();
        this.router();
        this.DBconnect();
    }
    listen() {
        this.app.listen(this.port, () => {
            console.log(`Corriendo en el puerto ${this.port}`);
        });
    }
    router() {
        this.app.use(routerUser);
    }
    midlewares() {
        this.app.use(express.json());
        this.app.use(cors());
    }
    async DBconnect() {
        try {
            await User.sync();
            console.log('Listo');
            console.log('Conectado correctamente');
        }
        catch (err) {
            console.log(`Error: ${err}`);
        }
    }
}
export default Server;
//# sourceMappingURL=server.js.map