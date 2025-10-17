import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";



 export class GetProductByIdUseCase {
        constructor(private productRepository: ProductRepository) {}

        async execute(id: string): Promise<Product | null > {
            const product = await this.productRepository.findById(id);
            return product;
        }
}



