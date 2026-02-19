"use server";
import { revalidatePath } from "next/cache";
import connectDB from "../utils/connectDB";
import { Client, Product } from "./models";
import { redirect } from "next/navigation";
import { hashSync } from "bcryptjs";

export const addUser = async (formData) => {
  const { username, email, password, phone, address, isAdmin, isActive } =
    Object.fromEntries(formData);
  const hashedPassword = hashSync(password, 10);
  try {
    await connectDB();
    const newUser = new Client({
      username,
      email,
      password: hashedPassword,
      phone,
      address,
      isAdmin,
      isActive,
    });
    await newUser.save();
    console.log(newUser);
  } catch (err) {
    console.log(err);
    throw new Error("Failed to add user!");
  }
  revalidatePath("/dashboard/users");
  redirect("/dashboard/users");
};
export const addProduct = async (formData) => {
  const { title, desc, price, stock, color, size } =
    Object.fromEntries(formData);

  try {
    connectDB();

    const newProduct = new Product({
      title,
      desc,
      price,
      stock,
      color,
      size,
    });

    await newProduct.save();
  } catch (err) {
    console.log(err);
    throw new Error("Failed to create product!");
  }

  revalidatePath("/dashboard/products");
  redirect("/dashboard/products");
};
export const deleteProduct = async (formData) => {
  const { id } = Object.fromEntries(formData);

  try {
    connectDB();

    await Product.findByIdAndDelete(id);
  } catch (err) {
    console.log(err);
    throw new Error("Failed to delete product!");
  }

  revalidatePath("/dashboard/products");
};
export const deleteUsers = async (formData) => {
  const { id } = Object.fromEntries(formData);

  try {
    connectDB();

    await Client.findByIdAndDelete(id);
  } catch (err) {
    console.log(err);
    throw new Error("Failed to delete user!");
  }

  revalidatePath("/dashboard/users");
};
export const updateUser = async (formData) => {
  const { id, username, email, password, phone, address, isAdmin, isActive } =
    Object.fromEntries(formData);

  try {
    await connectDB();
    const updateFields = {
      username,
      email,
      phone,
      password,
      address,
      isAdmin,
      isActive,
    };
    console.log(Object.keys(updateFields));
    Object.keys(updateFields).forEach((key) => {
      if (updateFields[key] === "" || updateFields[key] === undefined) {
        delete updateFields[key];
      }
    });
    await Client.findByIdAndUpdate(id, updateFields, { new: true });
  } catch (err) {
    console.log(err);
    throw new Error("Failed to add user!");
  }
  revalidatePath("/dashboard/users");
  redirect("/dashboard/users");
};
