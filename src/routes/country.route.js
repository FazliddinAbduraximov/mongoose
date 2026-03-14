import { Router } from "express";
import { CountryController } from "../controllers/country.controller.js";

const router=Router();
const countryController=new CountryController()

router
    .post('/',countryController.createCountry)
    .get('/',countryController.getAllCountry)
    .get('/:id',countryController.getByIdCountry)
    .patch('/:id',countryController.updateCountry)
    .delete('/:id',countryController.deleteCountry)


export default router;