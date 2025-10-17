import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class SearchByPriceProductUseCase {
    constructor(private productRepository: ProductRepository) {}
    
    async execute(minPrice: number, maxPrice: number | null ): Promise<Product[]> {
        return this.productRepository.searchByPriceRange(minPrice, maxPrice);
    }
}