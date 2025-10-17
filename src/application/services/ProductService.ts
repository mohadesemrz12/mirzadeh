import { Product } from "../../domin/entities/Product";
import { ProductRepository } from "../../domin/repositories/ProductRepository";
import { CategoriesProductUsecase } from "../use-cases/Product/CategoriesProductUsecase";
import { CreateProductUseCase } from "../use-cases/Product/CreateProductUseCase";
import { DeleteProductByIdUseCase } from "../use-cases/Product/DeleteProductUseCase";
import { GetAllProductsUseCase } from "../use-cases/Product/GetAllProductsUseCase";
import { GetProductByIdUseCase } from "../use-cases/Product/getProductByIdUseCase";
import { SearchByBrandProductUseCase } from "../use-cases/Product/SearchByBrandProductUseCase";
import { SearchByNameProductUseCase } from "../use-cases/Product/SearchByNameProductUseCase";
import { SearchByPriceProductUseCase } from "../use-cases/Product/SearchByPriceProductUseCase";
import { UpdateProductUseCase } from "../use-cases/Product/UpdateProductUseCase";

export class ProductService {
  constructor(private procuctRepository: ProductRepository) {
  }
  async createProduct(input: {
    name: string;
    slug: string;
    description?: string;
    shortDescription?: string;
    categories: string[];
    brand?: string;
    images?: string[];
    price?: number;
    discount?: Record<string, number>;
    stock?: number;
    sku?: string;
    weight?: number;
    dimensions?: Record<string, number>;
    attributes?: Record<string, string>;
    tags?: string[];
    rating?: Record<string, number>;
    reviews?: string[];
    isFeatured?: boolean;
    isPublished?: boolean;
    meta?: Record<string, string>;
    createdAt?: Date;
    updatedAt?: Date;
  }) {
    const CreateUseCase = new CreateProductUseCase(this.procuctRepository);
    return CreateUseCase.execute(new Product(input));
  }
  async getAllProducts(): Promise<Product[]> {
    const getAllProductsUseCase = new GetAllProductsUseCase(
      this.procuctRepository
    );
    return getAllProductsUseCase.execute();
  }
 
  async getProductById(id: string): Promise<Product | null > {
    const getProductByIdUseCase = new GetProductByIdUseCase(this.procuctRepository);
    return getProductByIdUseCase.execute(id);
  }
async deleteProduct(id: string): Promise<Product | null > {
    const deleteProductByIdUseCase = new DeleteProductByIdUseCase(this.procuctRepository);
    return deleteProductByIdUseCase.execute(id);
}

async updateProduct(id: string, product: Product): Promise<Product | null> {
  const updateProductUseCase = new UpdateProductUseCase(this.procuctRepository);
  return updateProductUseCase.execute(id, product);
}
async categorizeProducts(query: string): Promise<Product[]> {
  const categorizeProductsUseCase = new CategoriesProductUsecase(this.procuctRepository);  
  return categorizeProductsUseCase.execute(query);
}
async searchProductsByName(query: string): Promise<Product[]> {
  const searchByNameProductUseCase = new SearchByNameProductUseCase(this.procuctRepository);
  return searchByNameProductUseCase.execute(query);
}
async searchProductsByBrand(brand: string): Promise<Product[]> {
  const searchByBrandProductUseCase = new SearchByBrandProductUseCase(this.procuctRepository);
  return searchByBrandProductUseCase.execute(brand);
}
async searchProductsByPriceRange(minPrice: number, maxPrice: number): Promise<Product[]> {
  const searchByPriceProductUseCase = new SearchByPriceProductUseCase(this.procuctRepository);
  return searchByPriceProductUseCase.execute(minPrice, maxPrice);
}
}
