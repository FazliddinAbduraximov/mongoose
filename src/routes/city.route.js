import { Router } from "express";
import { CityController } from "../controllers/city.controller.js";


const router = Router();
const cityController = new CityController()


router
    .post('/', cityController.createCity)
    .get('/', cityController.getAllCity)
    .get('/:id', cityController.getByIdCity)
    .patch('/:id', cityController.updateCity)
    .delete('/:id', cityController.deleteCity)

export default router;