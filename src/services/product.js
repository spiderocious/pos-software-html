import { db } from "../db";
import { dbNames } from "../db/db-names";
import { createID } from "../utils/create-id";
import { getTimeStamps } from "../utils/date";
import { error, success } from "../utils/responses";
import {
  isGreaterThanZero,
  isValidNumber,
  validateObjectKeys,
} from "../utils/validator";

const dbName = dbNames.products;

export async function addProduct(product) {
  // product {name, quantity, price}
  if (!validateObjectKeys(product, ["name", "quantity", "price"])) {
    return error("Missing Required Product Data");
  }

  if (!isValidNumber(product?.quantity)) {
    return error("Invalid Product Quantity");
  }

  if (isGreaterThanZero(product?.price)) {
    return error("Price cannot be less than zero");
  }

  // validate
  // generate id
    const productId = createID("PRODUCT");
    const timestamps = getTimeStamps();

    const productToSave = {
        id: productId,
        name: product?.name,
        price: product?.price,
        quantity: product?.quantity,
        ...timestamps
    }

    // save
    const save = await saveProduct(productToSave);
    if (!save.status) {
        return error("Failed to save product");
    }
    return success('Product saved', product);
    // returned saved item
}

async function saveProduct(product) {
    const products = await db.get(dbName) ?? [];
    if (!Array.isArray(products)) {
        return error("Invalid Products List!");
    }
    products.push(product);
    await db.save(dbName, products);
    return success('', product);
}

export async function getProductById(productId){
     const products = await db.get(dbName) ?? [];
     if (!Array.isArray(products)) {
        return error("Invalid Products List!");
    }
   let product = null;
   for(const p of products){
    if(p.id === productId){
      product = p;
      break
    }
   }
    if (!product) {
    return error("Product not found");
  }

  return success("Product found", product);
}
  
export async function getProductByName(name){
  const products = await db.get(dbName) ?? [];
     if (!Array.isArray(products)) {
        return error("Invalid Products List!");
    }
   let product = null;
   for(const p of products){
    if(p.name === name){
      product = p;
      break
    }
  }
    if (!product) {
    return error("Product not found");
  }

  return success("Product found", product);
}

export async function updateProduct(id, updatedData) {
    const products = await db.get(dbName) ?? [];
   let index = -1;

   for (let i = 0; i < products.length; i++) {
  if (products[i].id === productId) {
    index = i; 
    break;     
  }
}
  if (index === -1) {
    return error("Product not found");
  }
  products[index] = {
    ...products[index],
    ...updatedData,
  };

  await db.save(dbName, products);

  return success("Product updated successfully", products[index]);
}

export async function deleteProduct(id){
  const products = await db.get(dbName) || [];

   if (!Array.isArray(products)) {
    return error("Invalid Products List!");
  }
    let productFound = false;
    for (let i = 0; i < products.length; i++) {
    if (products[i].id === productId) {
      products.splice(i, 1);
      productFound = true;
      break;
    }
  }
   if (!productFound) {
    return error("Product not found");
  }

  await db.save(dbName, products);

  return success("Product deleted successfully", deletedProduct);
}

