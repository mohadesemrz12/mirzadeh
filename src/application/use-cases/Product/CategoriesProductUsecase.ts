import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class CategoriesProductUsecase {
    constructor(private productRepository: ProductRepository) {}

    async execute(catId: string): Promise<Product[]> {
        return this.productRepository.findByCatId(catId);
    }
}