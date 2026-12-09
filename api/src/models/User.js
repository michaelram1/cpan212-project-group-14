import mongoose from 'mongoose';
const schema = new mongoose.Schema({email:{type:String,required:true,unique:true,trim:true,lowercase:true,maxlength:254},passwordHash:{type:String,required:true,select:false}}, {timestamps:true,toJSON:{transform(_doc,ret){delete ret.passwordHash;delete ret.__v;ret.id=String(ret._id);delete ret._id;}}});
export const User=mongoose.model('User',schema);
