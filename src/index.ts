import express from 'express';
import mongoose from 'mongoose';
import userRoute from './routes/userRoute.js';
import productRoute from './routes/productRoute.js';
import { seedInitialProducts } from './services/productService.js';

const app = express()
const port = 3001;

app.use(express.json())


mongoose
.connect("mongodb://localhost:27017/ecommerce")
.then(() => console.log("mongo connected!"))
.catch((err) => console.log("failed to connect!", err));

// seed the products to detebase
seedInitialProducts();

app.use('/user',userRoute);
app.use("/product", productRoute)

app.listen(port,() => {
    console.log("server is running at: http://localhostt:3001")
})

