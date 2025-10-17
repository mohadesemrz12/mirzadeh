import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class CreateProductUseCase {
  constructor(private productRepository: ProductRepository) {}

  
  async execute(product: Product): Promise<Product> {
    return this.productRepository.create(product);
  }
}
