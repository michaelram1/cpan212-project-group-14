import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { User } from '../models/User.js';
import { HttpError } from '../lib/httpError.js';
import { parseInput } from '../validation/schemas.js';
import { requireAuth } from '../middleware/auth.js';
export const authRouter=Router();
const limiter=rateLimit({windowMs:900000,limit:20,standardHeaders:'draft-8',legacyHeaders:false,handler:(_req,res)=>res.status(429).json({error:{message:'Too many attempts. Try again later.',details:null}})});
const credentials=z.object({email:z.string().trim().email().max(254).transform(v=>v.toLowerCase()),password:z.string().min(8).refine(v=>Buffer.byteLength(v,'utf8')<=72,'Password must be at most 72 bytes')}).strict();
const publicUser=u=>({id:String(u._id),email:u.email});
const call=(s,m)=>new Promise((resolve,reject)=>s[m](err=>err?reject(err):resolve()));
async function signIn(req,user){await call(req.session,'regenerate');req.session.userId=String(user._id);await call(req.session,'save');}
authRouter.post('/register',limiter,async(req,res)=>{const {email,password}=parseInput(credentials,req.body);let user;try{user=await User.create({email,passwordHash:await bcrypt.hash(password,12)});}catch(err){if(err.code===11000)throw new HttpError(409,'Email already registered');throw err;}await signIn(req,user);res.status(201).json(publicUser(user));});
authRouter.post('/login',limiter,async(req,res)=>{const p=credentials.safeParse(req.body);if(!p.success)throw new HttpError(401,'Invalid email or password');const {email,password}=p.data;const user=await User.findOne({email}).select('+passwordHash');if(!user||!await bcrypt.compare(password,user.passwordHash))throw new HttpError(401,'Invalid email or password');await signIn(req,user);res.json(publicUser(user));});
authRouter.post('/logout',async(req,res)=>{await call(req.session,'destroy');res.clearCookie('triptally.sid',{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/'});res.status(204).end();});
authRouter.get('/me',requireAuth,async(req,res)=>{const user=await User.findById(req.session.userId);if(!user)throw new HttpError(401,'Sign in required');res.json(publicUser(user));});
