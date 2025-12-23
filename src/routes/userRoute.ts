import express, { request, response } from "express";
import { Login, register } from "../services/userService.js";

const router = express.Router();

router.post('/login',async (request, response) => {
const { email, password } = request.body;
const {statusCode,dete} = await Login({  email, password});
response.status(statusCode).send(dete)


});


router.post("/register",async (request, response) => {
const {firstName, lastName, email, password } = request.body;
const {statusCode,dete} = await register({ firstName, lastName, email, password});
response.status(statusCode).send(dete)


});
export default router;

