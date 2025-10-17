import { ProductRepository } from "../../../domin/repositories/ProductRepository";

export class SearchByBrandProductUseCase {
  constructor(private productRepository: ProductRepository) {}

  async execute(brandId: string) {
    return this.productRepository.getAllByBrandId(brandId);
  }
}
