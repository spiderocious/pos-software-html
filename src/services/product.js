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

  if (!isGreaterThanZero(product?.price)) {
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
