import { Sequelize } from "sequelize";
const sequelize = new Sequelize('uasd_pensum', 'ReyRodri', '12345678', {
    host: 'localhost',
    dialect: 'mssql',
    port: 1434, //Comando para ver puerto: EXEC xp_readerrorlog 0, 1, N'SERVER IS LISTENING ON';
    dialectOptions: {
        encrypt: true,
        trustServerCertificate: true,
    }
});
export default sequelize;
//# sourceMappingURL=connection.js.map