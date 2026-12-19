import express, { type Express, type Request, type Response } from 'express';
import config from './config/config'
import  { connectToMongoDB } from './config/db'

//init
const app: Express = express();
const rootPath = express.Router();


//routes
rootPath.get('/', (req: Request, res: Response) => {
  console.log(`URL:${req.baseUrl}`)
  res.send(`I'm working! PORT:${config.port} || NODE:${config.nodeEnv}`);
});

app.use('/', rootPath);


//db conn
async function startServer() {
  await connectToMongoDB()
  app.listen(config.port, () => {
    console.log(`Server running on port: ${config.port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
})

