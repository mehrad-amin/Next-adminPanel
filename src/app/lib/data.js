import connectDB from "../utils/connectDB";
import { Client, Product } from "./models";

export const fetchUsers = async (q, page) => {
  const regex = new RegExp(q, "i");
  const ITEM_PER_PAGE = 2;
  try {
    await connectDB();
    const count = await Client.find({
      username: { $regex: regex },
    }).countDocuments();
    const users = await Client.find({ username: { $regex: regex } })
      .limit(ITEM_PER_PAGE)
      .skip((page - 1) * ITEM_PER_PAGE);
    return { users, count };
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch users");
  }
};
export const fetchProducts = async (q, page) => {
  const regex = new RegExp(q, "i");
  const ITEM_PER_PAGE = 2;
  try {
    await connectDB();
    const count = await Product.find({
      title: { $regex: regex },
    }).countDocuments();
    const products = await Product.find({ title: { $regex: regex } })
      .limit(ITEM_PER_PAGE)
      .skip((page - 1) * ITEM_PER_PAGE);
    return { products, count };
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch products");
  }
};
export const fetchUserById = async (id) => {
  try {
    await connectDB();
    const user = await Client.findById(id);
    return user;
  } catch (err) {
    console.log(err);
  }
};
