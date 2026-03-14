import express from "express";
import { config } from "dotenv";
import { connectDb } from "./db/index.js";
import countreRouter from "./routes/country.route.js"
import cityRouter from './routes/city.route.js'
config();

const app=express()

app.use(express.json())
await connectDb();

app.use("/country",countreRouter);
app.use('/city', cityRouter)
app.use((req,res)=>{
    res.status(404).json({
        statusCode:404,
        error: {
            message: `${req.url} - bunday route mavjud emas`
        }
    })
})

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, ()=>console.log('Server running on port:',PORT));
