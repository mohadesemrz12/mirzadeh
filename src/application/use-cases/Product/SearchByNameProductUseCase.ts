import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class SearchByNameProductUseCase {
    constructor(private productRepository: ProductRepository) {}

    async execute(query: string) {
        return this.productRepository.searchByName(query);
    }
}
