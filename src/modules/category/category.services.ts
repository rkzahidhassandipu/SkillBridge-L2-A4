import { prisma } from "../../lib/prisma"


interface CategoryInput {
  name: string;
  description?: string;
}

export const createCategory = async (data: CategoryInput) => {
  try {
    const existing = await prisma.category.findUnique({ where: { name: data.name } });

    if (existing) {
      throw new Error("Category already exists");
    }

    const category = await prisma.category.create({ data });
    return category;

  } catch (error: any) {
    console.error("Error creating category:", error.message || error);
    throw new Error(error.message || "Failed to create category");
  }
};



const getAllCategories = async () => {
    try {
        const categories = await prisma.category.findMany();
        return categories
    } catch (error: any) {
        console.error("Get all categories error:", error);
        throw new Error("Failed to fetch categories")
    }
}

interface CategoryInput {
  name: string;
  description?: string;
}

const updateCategory = async (id: string, data: CategoryInput) => {
  try {
    const category = await prisma.category.update({
      where: { id },
      data, // <-- now accepts { name, description }
    });
    return category;
  } catch (error: any) {
    console.error("Update category error:", error);
    throw new Error("Failed to update category");
  }
};


const deleteCategory = async (id: string) => {
  try {
    const category = await prisma.category.delete({ where: { id } });
    return category;
  } catch (error: any) {
    console.error("Delete category error:", error);
    throw new Error("Failed to delete category");
  }
};


export const categoryServices = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory
}