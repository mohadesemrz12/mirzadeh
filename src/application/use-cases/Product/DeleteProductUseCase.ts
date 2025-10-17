import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";

 export class DeleteProductByIdUseCase {
    constructor(private productRepository:ProductRepository){}

    async execute(id:string):Promise<Product | null>{
        const deletedProduct=await this.productRepository.deleteById(id)
        
        return deletedProduct
    }
 }