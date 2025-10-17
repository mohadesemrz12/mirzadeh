import { Product } from "../../../domin/entities/Product";
import { ProductRepository } from "../../../domin/repositories/ProductRepository";
import { ProductModel } from "../models/ProductModel";


export class ProductRepositoryIMPL implements ProductRepository {
  async create(product: Product): Promise<Product> {
    const saveProduct = await ProductModel.create(product);
    return new Product({
      id: saveProduct._id?.toString(),
      name: saveProduct.name,
      slug: saveProduct.slug,
      description: saveProduct.description,
      shortDescription: saveProduct.shortDescription,
      categories: saveProduct.categories,
      brand: saveProduct.brand,
      images: saveProduct.images,
      price: saveProduct.price,
      discount: saveProduct.discount,
      stock: saveProduct.stock,
      sku: saveProduct.sku,
      weight: saveProduct.weight,
      dimensions: saveProduct.dimensions,
      attributes: saveProduct.attributes,
      tags: saveProduct.tags,
      rating: saveProduct.rating,
      reviews: saveProduct.reviews,
      isFeatured: saveProduct.isFeatured,
      isPublished: saveProduct.isPublished,
      meta: saveProduct.meta,
      createdAt: saveProduct.createdAt,
      updatedAt: saveProduct.updatedAt,
    });
  }
  async findAll(): Promise<Product[]> {
    const products = await ProductModel.find();
    return products.map(
      (product) =>
        new Product({
          id: product._id?.toString(),
          name: product.name,
          slug: product.slug,
          description: product.description,
          shortDescription: product.shortDescription,
          categories: product.categories,
          brand: product.brand,
          images: product.images,
          price: product.price,
          discount: product.discount,
          stock: product.stock,
          sku: product.sku,
          weight: product.weight,
          dimensions: product.dimensions,
          attributes: product.attributes,
          tags: product.tags,
          rating: product.rating,
          reviews: product.reviews,
          isFeatured: product.isFeatured,
          isPublished: product.isPublished,
          meta: product.meta,
          createdAt: product.createdAt,
          updatedAt: product.updatedAt,
        })
    );
  }
  async findById(id: string): Promise<Product | null > {
    if (!id) throw new Error("id not exist!");

    const product = await ProductModel.findById(id);
    if (!product) throw new Error("Product does not exist!");
    return new Product({
          id: product._id?.toString(),
          name: product.name,
          slug: product.slug,
          description: product.description,
          shortDescription: product.shortDescription,
          categories: product.categories,
          brand: product.brand,
          images: product.images,
          price: product.price,
          discount: product.discount,
          stock: product.stock,
          sku: product.sku,
          weight: product.weight,
          dimensions: product.dimensions,
          attributes: product.attributes,
          tags: product.tags,
          rating: product.rating,
          reviews: product.reviews,
          isFeatured: product.isFeatured,
          isPublished: product.isPublished,
          meta: product.meta,
          createdAt: product.createdAt,
          updatedAt: product.updatedAt,
    })
  }
  async deleteById(id: string): Promise<Product | null>{
  if(!id) throw new Error("id not exist!")

const deletedProduct = await ProductModel.findOneAndDelete({ _id: id });
if (!deletedProduct) throw new Error("Product does not exist!");
  return new Product({
         id: deletedProduct._id?.toString(),
          name: deletedProduct.name,
          slug: deletedProduct.slug,
          description: deletedProduct.description,
          shortDescription: deletedProduct.shortDescription,
          categories: deletedProduct.categories,
          brand: deletedProduct.brand,
          images: deletedProduct.images,
          price: deletedProduct.price,
          discount: deletedProduct.discount,
          stock: deletedProduct.stock,
          sku: deletedProduct.sku,
          weight: deletedProduct.weight,
          dimensions: deletedProduct.dimensions,
          attributes: deletedProduct.attributes,
          tags: deletedProduct.tags,
          rating: deletedProduct.rating,
          reviews: deletedProduct.reviews,
          isFeatured: deletedProduct.isFeatured,
          isPublished: deletedProduct.isPublished,
          meta: deletedProduct.meta,
          createdAt: deletedProduct.createdAt,
          updatedAt: deletedProduct.updatedAt,
  });
}

 async updateById(id:string , product:Product):Promise<Product | null>{
  if(!id) throw new Error("id not exist!")

    const updatedProduct= await ProductModel.findOneAndUpdate({_id:id } , product , { new: true });
    if(!updatedProduct) throw new Error("Product does not exist!");
    return new Product({
      id: updatedProduct._id?.toString(),
          name: updatedProduct.name,
          slug: updatedProduct.slug,
          description: updatedProduct.description,
          shortDescription: updatedProduct.shortDescription,
          categories: updatedProduct.categories,
          brand: updatedProduct.brand,
          images: updatedProduct.images,
          price: updatedProduct.price,
          discount: updatedProduct.discount,
          stock: updatedProduct.stock,
          sku: updatedProduct.sku,
          weight: updatedProduct.weight,
          dimensions: updatedProduct.dimensions,
          attributes: updatedProduct.attributes,
          tags: updatedProduct.tags,
          rating: updatedProduct.rating,
          reviews: updatedProduct.reviews,
          isFeatured: updatedProduct.isFeatured,
          isPublished: updatedProduct.isPublished,
          meta: updatedProduct.meta,
          createdAt: updatedProduct.createdAt,
          updatedAt: updatedProduct.updatedAt,
    })
 }
 async findByCatId(catId: string): Promise<Product[]> {
  if (!catId) throw new Error("Category not exist!");
  const categoriesProducts = await ProductModel.find({ categories: catId });
  if (categoriesProducts.length === 0) throw new Error("No products found for this category!");
  return categoriesProducts.map(
    (product) =>
      new Product({
        id: product._id?.toString(),
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        categories: product.categories,
        brand: product.brand,
        images: product.images,
        price: product.price,
        discount: product.discount,
        stock: product.stock,
        sku: product.sku,
        weight: product.weight,
        dimensions: product.dimensions,
        attributes: product.attributes,
        tags: product.tags,
        rating: product.rating,
        reviews: product.reviews,
        isFeatured: product.isFeatured,
        isPublished: product.isPublished,
        meta: product.meta,
      })
    );
  }

  async searchByName(query: string): Promise<Product[]> {
  if (!query) throw new Error("Search query not exist!");

  const products = await ProductModel.find({ name: { $regex: query, $options: "i" } });
  if (products.length === 0) throw new Error("No products found!");

  return products.map(
    (product) =>
      new Product({
        id: product._id?.toString(),
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        categories: product.categories,
        brand: product.brand,
        images: product.images,
        price: product.price,
        discount: product.discount,
        stock: product.stock,
        sku: product.sku,
        weight: product.weight,
        dimensions: product.dimensions,
        attributes: product.attributes,
        tags: product.tags,
        rating: product.rating,
        reviews: product.reviews,
        isFeatured: product.isFeatured,
        isPublished: product.isPublished,
        meta: product.meta,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      })
  );
}
async getAllByBrandId(brandId: string): Promise<Product[]> {
  if (!brandId) throw new Error("BrandId must be provided!");

const products = await ProductModel.find({ brand: { $regex: brandId, $options: "i" } });
  if (products.length === 0) throw new Error("No products found for this brand!");

  return products.map(
    (product) =>
      new Product({
        id: product._id?.toString(),
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        categories: product.categories,
        brand: product.brand,
        images: product.images,
        price: product.price,
        discount: product.discount,
        stock: product.stock,
        sku: product.sku,
        weight: product.weight,
        dimensions: product.dimensions,
        attributes: product.attributes,
        tags: product.tags,
        rating: product.rating,
        reviews: product.reviews,
        isFeatured: product.isFeatured,
        isPublished: product.isPublished,
        meta: product.meta,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      })
  );
}
async searchByPriceRange(minPrice: number=0, maxPrice: number): Promise<Product[]> {
  let products
  if(maxPrice ){
     products = await ProductModel.find({
      price: { $gte: minPrice, $lte: maxPrice },
    });
  }
  else{
     products = await ProductModel.find({
      price: { $gte: minPrice },
    });
  }
  if (products.length === 0) throw new Error("No products found in this price range!");
  return products.map(
    (product) =>
      new Product({
        id: product._id?.toString(),
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        categories: product.categories,
        brand: product.brand,
        images: product.images,
        price: product.price,
        discount: product.discount,
        stock: product.stock,
        sku: product.sku,
        weight: product.weight,
        dimensions: product.dimensions,
        attributes: product.attributes,
        tags: product.tags,
        rating: product.rating,
        reviews: product.reviews,
        isFeatured: product.isFeatured,
        isPublished: product.isPublished,
        meta: product.meta,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      })
  );
}
}


  
  




