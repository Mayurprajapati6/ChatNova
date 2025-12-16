import express from 'express'

import connectDB from './config/dbConfig.js';
import { PORT } from './config/serverConfig.js';
import apiRouter from './routes/apiRoutes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.use('/api',apiRouter);

app.listen(PORT, async ()=> {
    console.log(`Server running on PORT : ${PORT}` );
    await connectDB();
})