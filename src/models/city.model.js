import { Schema, model } from "mongoose"

const citySchema= new Schema({
    name:{type:String, unique:true, required:true},
    area:{type:Number},
    countryId:{type:Schema.Types.ObjectId, ref:"Country"}
}) 

const cityModel=model('City',citySchema);
export default cityModel;
