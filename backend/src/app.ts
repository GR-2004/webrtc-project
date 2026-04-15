import express from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middleware/error.middleware';
import swaggerUi from "swagger-ui-express"
// import swaggerSpec from "./config/swagger"
import swaggerSpec from './docs/swagger'; // advance swagger setup
import helmet from 'helmet'
import cookieParser from 'cookie-parser';
import env from './config/env';

const app = express();

app.use(cookieParser());
app.use(helmet());
app.use(cors(
    {
        origin: env.FRONTEND_URL,
        credentials: true,
    }
));
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Server is running' })
})

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
})

app.use('/api/v1', routes);
app.use(errorHandler);

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

export default app;
