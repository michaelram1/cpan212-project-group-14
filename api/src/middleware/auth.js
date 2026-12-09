import { User } from '../models/User.js';
import { HttpError } from '../lib/httpError.js';
export async function requireAuth(req,res,next){if(!req.session?.userId || !await User.exists({_id:req.session.userId}))return next(new HttpError(401,'Sign in required'));next();}
export function assertOwner(req,item){if(String(item.owner)!==req.session.userId)throw new HttpError(403,'You do not own this item');}
