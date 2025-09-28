import express, { Express} from 'express';
import cors from 'cors';
import { env } from './config/env';

const App: Express = express();

App.use(cors());
App.use(express.json());

App.listen(env.PORT_USER, () => {
    console.log('Server is running on port 4000')
});

