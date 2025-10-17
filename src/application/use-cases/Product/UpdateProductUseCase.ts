import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class UpdateProductUseCase {
 constructor(private productRepository: ProductRepository) {}

 async execute(id: string, product: Product): Promise<Product | null> {

  const updatedProduct = await this.productRepository.updateById(id, product);

      return updatedProduct;
    }
}
