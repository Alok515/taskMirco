import express, { Express} from 'express';
import cors from 'cors';

const App: Express = express();

App.use(cors());
App.use(express.json());

App.listen(4000, () => {
    console.log('Server is running on port 4000')
});

