import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import helmet from 'helmet';
import { authRouter } from './routes/auth.routes.js';
import { tripsRouter } from './routes/trips.routes.js';
import { expensesRouter } from './routes/expenses.routes.js';
import { ratesRouter } from './routes/rates.routes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
export function createApp(store){
 if(!process.env.SESSION_SECRET)throw new Error('SESSION_SECRET is required. Configure api/.env.');
 const app=express();if(process.env.NODE_ENV==='production')app.set('trust proxy',1);
 app.use(helmet());app.use(express.json());
 app.use(session({name:'triptally.sid',secret:process.env.SESSION_SECRET,store:store??MongoStore.create({mongoUrl:process.env.MONGODB_URI}),resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:86400000}}));
 app.use('/api/auth',authRouter);app.use('/api/trips',tripsRouter);app.use('/api/expenses',expensesRouter);app.use('/api/rates',ratesRouter);app.use(notFound);app.use(errorHandler);return app;
}
