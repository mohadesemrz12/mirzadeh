import { Router } from "express";
import ProductController from "../controllers/ProductControllers";

const router = Router();

// ایجاد محصول جدید
router.post("/products", ProductController.createProduct);

//گرفتن همه محصولات
router.post("/products/find", ProductController.getAllProducts);

//گرفتن  تک محصول
router.get("/products/:id", ProductController.getProductById); 

//آپدیت محصول بر اساس ID
router.put("/products/:id", ProductController.updateProduct);

// حذف محصول بر اساس ID
router.delete("/products/:id", ProductController.deleteProduct);


// دسته‌بندی محصولات
router.get("/products/categorize", ProductController.categorizeProducts);

// جستجوی محصولات بر اساس نام
router.get("/products/search", ProductController.searchProductsByName);

// جستجوی محصولات بر اساس برند
router.get("/products/search/brand", ProductController.searchProductsByBrand);

// جستجوی محصولات بر اساس بازه قیمت
router.get("/products/search/price", ProductController.searchProductsByPriceRange);

export default router;
