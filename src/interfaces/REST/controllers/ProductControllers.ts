import { Request, Response } from "express";
import { ProductRepositoryIMPL } from "../../../infrastructure/database/repositories/ProductRepositoryIMPL";
import { ProductService } from "../../../application/services/ProductService";

// اینجا فقط یک نمونه از repository ایجاد می‌کنیم
const productRepository = new ProductRepositoryIMPL();
const productService =new ProductService(productRepository);

class ProductController {

  // متد ایجاد محصول
  static async createProduct(req: Request, res: Response): Promise<Response> {
    try {
      const {
        name,
    slug,
    description,
    shortDescription,
    categories,
    brand,
    images,
    price,
    discount,
    stock,
    sku,
    weight,
    dimensions,
    attributes,
    tags,
    rating,
    reviews,
    isFeatured,
    isPublished,
    meta,} = req.body 

      if (!name|| !slug ) {
        return res.status(400).json({ message: "Name,  slug, and categories are required" });
      }

      const product = await productService.createProduct({
    name,
    slug,
    description,
    shortDescription,
    categories,
    brand,
    images,
    price,
    discount,
    stock,
    sku,
    weight,
    dimensions,
    attributes,
    tags,
    rating,
    reviews,
    isFeatured,
    isPublished,
    meta,

    });

      return res.status(201).json({
        message: "Product created successfully",
        product: product,
      });
    } catch (error) {
      console.error("Error creating product:", error);
      return res.status(500).json({
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  }

static async getAllProducts(req: Request, res: Response): Promise<Response> {
  try {
      const products = await productService.getAllProducts(); // فراخوانی متد getAllProducts از سرویس
      return res.status(200).json({
        message: "Products retrieved successfully",
        products: products,
      });
  } catch (error) {
      console.error("Error fetching products:", error);
      return res.status(500).json({
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  }
  // متد دریافت محصول بر اساس ID
  static async getProductById(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params; // دریافت ID از پارامترهای URL

      if (!id) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      const product = await productService.getProductById(id); // فراخوانی متد getProductById از سرویس

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json({
        message: "Product retrieved successfully",
        product: product,
      });
    } catch (error) {
      console.error("Error fetching product by ID:", error);
      return res.status(500).json({
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  }
  // متد آپدیت محصول
static async updateProduct(req: Request, res: Response): Promise<Response> {
  try {
    const { id } = req.params; // دریافت ID از پارامترهای URL
    const updateData = req.body; // دریافت داده‌های جدید برای آپدیت از body درخواست

    // بررسی اینکه آیا ID و داده‌ها برای آپدیت ارسال شده‌اند
    if (!id || !updateData) {
      return res.status(400).json({ message: "Product ID and data are required for update" });
    }

    // فراخوانی متد آپدیت محصول در سرویس
    const updatedProduct = await productService.updateProduct(id, updateData);

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}
static async deleteProduct(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params; // دریافت ID از پارامترهای URL

      if (!id) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      const deletedProduct = await productService.deleteProduct(id); // فراخوانی متد deleteProduct از سرویس

      if (!deletedProduct) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct,
      });
    } catch (error) {
      console.error("Error deleting product:", error);
      return res.status(500).json({
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  }
 static async categorizeProducts(req: Request, res: Response): Promise<Response> {
  try {
    const { categories } = req.body; // دریافت آرایه دسته‌بندی‌ها از body درخواست

    // چک کردن اینکه داده‌های categories ارسال شده‌اند یا خیر
    if (!categories || categories.length === 0) {
      return res.status(400).json({ message: "Category is required" });
    }

    // فراخوانی متد categorizeProducts از سرویس
    const categorizedProducts = await productService.categorizeProducts(categories);

    return res.status(200).json({
      message: "Products categorized successfully",
      products: categorizedProducts,
    });
  } catch (error) {
    console.error("Error categorizing products:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}
static async searchProductsByName(req: Request, res: Response): Promise<Response> {
  try {
    const { name } = req.body; // دریافت نام محصول از body درخواست

    if (!name) {
      return res.status(400).json({ message: "Product name is required" });
    }

    const products = await productService.searchProductsByName(name); // فراخوانی متد searchProductsByName از سرویس

    return res.status(200).json({
      message: "Products retrieved successfully",
      products: products,
    });
  } catch (error) {
    console.error("Error searching products by name:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}
static async searchProductsByBrand(req: Request, res: Response): Promise<Response> {
  try {
    // دریافت برند از query params
    const { brand } = req.query;

    // بررسی اینکه آیا برند ارسال شده است و اینکه آیا یک رشته است
    if (!brand || typeof brand !== 'string') {
      return res.status(400).json({ message: "Product brand is required and must be a string" });
    }

    // فراخوانی متد جستجو در سرویس با برند وارد شده
    const products = await productService.searchProductsByBrand(brand);

    // بررسی اینکه آیا محصولاتی پیدا شده‌اند یا خیر
    if (products.length === 0) {
      return res.status(404).json({ message: "No products found for the given brand" });
    }

    return res.status(200).json({
      message: "Products retrieved successfully",
      products: products,
    });
  } catch (error) {
    console.error("Error searching products by brand:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}


static async searchProductsByPriceRange(req: Request, res: Response): Promise<Response> {
  try {
    const { minPrice, maxPrice } = req.body; // دریافت بازه قیمت از body درخواست

    if (minPrice === undefined || maxPrice === undefined) {
      return res.status(400).json({ message: "Min and max price are required" });
    }

    const products = await productService.searchProductsByPriceRange(minPrice, maxPrice); // فراخوانی متد searchProductsByPriceRange از سرویس

    return res.status(200).json({
      message: "Products retrieved successfully",
      products: products,
    });
  } catch (error) {
    console.error("Error searching products by price range:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}

}
 
export default ProductController;
