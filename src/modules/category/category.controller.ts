
import { Request, Response } from "express";
import { categoryServices } from "./category.services";import { success } from "better-auth";
;

const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const category = await categoryServices.createCategory({ name, description });

    return res.status(201).json({ success: true, category });

  } catch (error: any) {
    console.error("create category error:", error);

    if (error.message === "Category already exists") {
      return res.status(409).json({ success: false, message: error.message });
    }

    return res.status(500).json({ success: false, message: "Something went wrong" });
  }
};



const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await categoryServices.getAllCategories();
        res.status(200).json({
            success: true,
            data: categories
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error
        })
    }
}


const updateCategory = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body; // get both fields

    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }

    const category = await categoryServices.updateCategory(id, { name, description });
    res.json({ success: true, category });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: error.message || "Failed to update category" });
  }
};


const deleteCategory = async (req: Request, res: Response) => {
  try {
    const  id  = req.params.id as string;
    const category = await categoryServices.deleteCategory(id);
    res.json(category);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
export const categoryController = {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
}