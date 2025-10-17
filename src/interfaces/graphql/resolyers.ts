import { create } from "domain";
import { ProductService } from "../../application/services/ProductService";
import { ProductRepositoryIMPL } from "../../infrastructure/database/repositories/ProductRepositoryIMPL";
import { AttrGroupRepositoryIMPL } from "../../infrastructure/database/repositories/AttrRepositories";
import { AttrGroupServies } from "../../application/services/AttrGroupServiece";

const productRepo = new ProductRepositoryIMPL();
const productService = new ProductService(productRepo);

const attrGroupRepo = new AttrGroupRepositoryIMPL();
const attrGroupService = new AttrGroupServies(attrGroupRepo);

export const resolvers = {
  Query: {
    products: async () => {
      return productService.getAllProducts();
    },
  },

  Mutation: {
    createProduct: async (
      _: unknown,
      input: {
        name: string;
        slug: string;
        description: string;
        shortDescription: string;
        categories: string[];
        brand: string;
        images: string[];
        price: number;
        discount: Record<string, number>;
        stock?: number;
        sku?: string;
        weight?: number;
        dimensions?: Record<string, number>;
        attributes?: Record<string, string>;
        tags?: string[];
        rating?: Record<string, number>;
        reviews?: string[];
        isFeatured?: boolean;
        isPublished?: boolean;
        meta?: Record<string, string>;
        createdAt?: Date;
        updatedAt?: Date;
      }
    ) => {
      return await productService.createProduct(input);
    },
    createAttrGroup: async (
      _: unknown,
      { input }: { input: { name: string; label: string } }
    ) => {
      return await attrGroupService.createAttrGroup(input);
    },
  },
};
