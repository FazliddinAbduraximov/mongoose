import countryModel from "../models/country.model.js"
import { isValidObjectId } from "mongoose";

export class CountryController {
    async createCountry(req, res) {
        try {
            const exists = await countryModel.findOne({ name: req.body?.name });
            console.log(exists)
            if (exists) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `Already exists Name:${req.body.name}`,
                })
            }
            const newCountry = await countryModel.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'Succes',
                data: newCountry
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    async getAllCountry(req, res) {
        try {
            const countries = await countryModel.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: countries
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    async getByIdCountry(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const country=await countryModel.findById(id);
            if(!country){
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Country not found'
                })
            }
            return res.status(200).json({
                    statusCode: 200,
                    message: 'Success',
                    data:country
                })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    async updateCountry(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const country=await countryModel.findById(id);
            if(!country){
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Country not found'
                })
            }
            const updata= await countryModel.findByIdAndUpdate(id, req.body, {new:true});
            return res.status(200).json({
                    statusCode: 200,
                    message: 'Success',
                    data:updata
                })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }

    async deleteCountry(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const country=await countryModel.findById(id);
            if(!country){
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Country not found'
                })
            }
            await countryModel.findByIdAndDelete(id)
            return res.status(200).json({
                    statusCode: 200,
                    message: 'Success',
                    data:{}
                })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || 'Internal server error'
            })
        }
    }
}