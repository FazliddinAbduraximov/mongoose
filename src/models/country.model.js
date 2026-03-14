import { Schema, model } from "mongoose";



const CountrySchema = new Schema({
    name:{type:String, unique:true, required:true,minlength:2,maxlength:20},
    language:{type:String},
    valuta:{type:String},
    nationality:{type:String},
    population:{type:Number},
},{timestamps:true, toJSON:{virtuals:true}, toObject:{virtuals:true}});

CountrySchema.virtual('cities',{
    ref:'City',
    localField:'_id',
    foreignField:'countryId',
})

const Country=model('Country',CountrySchema);

export default Country;