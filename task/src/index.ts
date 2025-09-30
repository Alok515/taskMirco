import express, { Express, Request, Response } from 'express';
import { env } from './config/env';
import { connectToMongoDB } from './config/mongo';

const App: Express = express();

App.get('/', (req: Request, res: Response) => {
    res.send('Task Is Runing Fine');
});

App.get('/health', (req: Request, res: Response) => {
    res.send("ok");
});

App.get('/ready', (req: Request, res: Response) => {
    res.send("ok");
});

App.get('/data', (req: Request, res: Response) => {
    res.status(200).json({ message: 'Task Is Runing Fine' });
});

//connect to DB
connectToMongoDB();


App.listen(env.PORT_TASK, () => {
    console.log(`Running on port: ${env.PORT_TASK}`);
});
