import { isValidObjectId } from 'mongoose';
import cityModel from '../models/city.model.js';



export class CityController{
    async createCity(req,res){
        try {
            const exists = await cityModel.findOne({name:req.body?.name});
            if(exists){
                return res.status(409).json({
                    statusCode:409,
                    message:`Already exists name:${req.body?.name}`
                })
            }
            const newCity= await cityModel.create(req.body);
            return res.status(201).json({
                statusCode:201,
                message:'Success',
                data:newCity
            })
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                error:{
                    message:error.message || 'Internal server error'
                }
            })
        }
    }

    async getAllCity(req,res){
        try {
            const cities = await cityModel.find().populate('countryId');
            return res.status(200).json({
                statusCode:200,
                message:'Success',
                data:cities
            })
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                error:{
                    message:error.message || 'Internal server error'
                }
            })
        }
    }

    async getByIdCity(req,res){
        try {
            const id = req.params.id;
            if(!isValidObjectId(id)){
                return res.status(400).json({
                    statusCode:400,
                    message: 'Invalid objectId'
                })
            }
            const city = await cityModel.findById(id).populate('countryId');
            if (!city) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Country not found'
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: city
            })
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                error:{
                    message:error.message || 'Internal server error'
                }
            })
        }
    }

    async updateCity(req,res){
        try {
            const id = req.params.id;
            if(!isValidObjectId(id)){
                return res.status(400).json({
                    statusCode:400,
                    message: 'Invalid objectId'
                })
            }
            const city = await cityModel.findById(id);
            if (!city) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Country not found'
                })
            }
            const updataCity= await cityModel.findByIdAndUpdate(id,req.body,{returnDocument:'after'}).populate('countryId');
            return res.status(200).json({
                statusCode:200,
                message:'Success',
                data:updataCity
            })
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                error:{
                    message:error.message || 'Internal server error'
                }
            })
        }
    }

    async deleteCity(req,res){
        try {
            const id = req.params.id;
            if(!isValidObjectId(id)){
                return res.status(400).json({
                    statusCode:400,
                    message: 'Invalid objectId'
                })
            }
            const city = await cityModel.findById(id);
            if (!city) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Country not found'
                })
            }
            await cityModel.findByIdAndDelete(id);
            return res.status(200).json({
                statusCode:200,
                message:'Success',
                data:{}
            })
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                error:{
                    message:error.message || 'Internal server error'
                }
            })
        }
    }
}