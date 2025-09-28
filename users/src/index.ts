import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { env } from './config/env';
import { connectToMongoDB } from './config/mongo';
import { router } from './routes';

const App: Express = express();

App.use(cors());
App.use(express.json());

//connect to mongo
connectToMongoDB();

App.use('/api/v1', router);

App.get('/', (req: Request, res: Response) => {
    res.send('OK');
});

App.listen(env.PORT_USER, () => {
    console.log('Server is running on port 4000')
});

