import { Product } from "../entities/Product";



export interface ProductRepository {
  create(product: Product): Promise<Product>;
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>; 
 deleteById(id: string): Promise<Product | null>
 updateById( id:string , product:Product):Promise<Product | null>
 findByCatId(catId: string): Promise<Product[]>;
 searchByName(query: string): Promise<Product[]>;
 getAllByBrandId(brandId: string): Promise<Product[]>;
 searchByPriceRange(minPrice: number, maxPrice: number | null): Promise<Product[]>;
}
