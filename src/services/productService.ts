import productModel from "../models/ProductModel.js";

export const getAllProduct = async () => {
    return await productModel.find();

};

export const seedInitialProducts = async() => {
const products = [
    {title:"لابتوب dell", image: "https://th.bing.com/th/id/OIP.h6OsbnjNWDOiA8v1dg4z3gHaEV?w=312&h=183&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1", price:20, stock:90}
];


const existingProducts = await getAllProduct();

if(existingProducts.length === 0){
    await productModel.insertMany(products)
}
};