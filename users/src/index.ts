import App from './server';
import { env } from './config/env';

//server
App.listen(env.PORT_USER, () => {
    console.log(`Running on port: ${env.PORT_USER}`);
});