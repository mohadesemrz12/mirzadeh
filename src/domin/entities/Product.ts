export class Product {
  public id?: string;
  public name: string;
  public slug: string;
  public description?: string;
  public shortDescription?: string;
  public categories?: string[];
  public brand?: string;
  public images?: string[];
  public price?: number;
  public discount?: Record<string, number>;
  public stock?: number;
  public sku?: string;
  public weight?: number;
  public dimensions?: Record<string, number>;
  public attributes?: Record<string, string>;
  public tags?: string[];
  public rating?: Record<string, number>;
  public reviews?: string[];
  public isFeatured?: boolean;
  public isPublished?: boolean;
  public meta?: Record<string, string>;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor({
    id,
    name,
    slug,
    description,
    shortDescription,
    categories,
    brand,
    images,
    price,
    discount,
    stock,
    sku,
    weight,
    dimensions,
    attributes,
    tags,
    rating,
    reviews,
    isFeatured,
    isPublished,
    meta,
    createdAt,
    updatedAt,
  }: {
    id?: string;
    name: string;
    slug: string;
    description?: string;
    shortDescription?: string;
    categories?: string[];
    brand?: string;
    images?: string[];
    price?: number;
    discount?: Record<string, number>;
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
  }) {
    this.id = id;
    this.name = name;
    this.slug = slug;
    this.description = description;
    this.shortDescription = shortDescription;
    this.categories = categories;
    this.brand = brand;
    this.images = images;
    this.price = price;
    this.discount = discount;
    this.stock = stock;
    this.sku = sku;
    this.weight = weight;
    this.dimensions = dimensions;
    this.attributes = attributes;
    this.tags = tags;
    this.rating = rating;
    this.reviews = reviews;
    this.isFeatured = isFeatured;
    this.isPublished = isPublished;
    this.meta = meta;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
