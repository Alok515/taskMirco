import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env';
import { connectToMongoDB } from './config/mongo';
import { router } from './routes';

const App: Express = express();

App.use(cors());
App.use(express.json());

//requests logs
App.use(morgan(env.NODE_ENV === 'dev' ? 'dev' : 'combined'));

//connect to mongo
connectToMongoDB();

App.use('/api/v1', router);

App.get('/', (req: Request, res: Response) => {
    res.send(`Running on port: ${env.PORT_USER}`);
});

export default App;

