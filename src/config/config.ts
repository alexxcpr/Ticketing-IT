import { loadEnvFile } from "node:process";

loadEnvFile();

interface Config{
    port: number,
    nodeEnv: string;
    dbUser: string;
    dbPassword: string;
    dbName: string;
}

const config: Config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || "dev",
    dbUser: process.env.DB_USER || "tbd",
    dbPassword: process.env.DB_PASSWORD || "tbd",
    dbName: process.env.DB_NAME || "tbd"
};

export default config;

