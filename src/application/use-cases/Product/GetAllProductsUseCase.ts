import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class GetAllProductsUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
