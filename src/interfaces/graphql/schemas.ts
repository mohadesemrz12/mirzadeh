import { gql } from "graphql-tag";

export const typeDefs = gql`
  scalar Date

  type Product {
    id: ID!
    name: String!
    slug: String!
    description: String
    shortDescription: String
    categories: [String!]!
    brand: String
    images: [String!]
    price: Float!
    discount: [Discount!]
    stock: Int
    sku: String
    weight: Float
    dimensions: Dimensions
    attributes: [Attributes!]
    tags: [String!]
    rating: [Rating!]!
    reviews: [Review!]!
    isFeatured: Boolean
    isPublished: Boolean
    meta: [Meta!]!
    createdAt: Date!
    updateAt: Date!
  }

  type Discount {
    id: ID!
    petcentage: Float!
  }

  type Dimensions {
    width: Float!
    height: Float!
    depth: Float!
  }

  type Attributes {
    id: ID!
    name: String!
    value: String!
  }

  type Rating {
    id: ID!
    user: User!
    score: Float!
    comment: String!
  }

  type Review {
    id: ID!
    user: User!
    rating: Float!
    comment: String
  }

  type User {
    id: ID!
    name: String!
    email: String!
    password: String!
    createdAt: Date!
    updatedAt: Date!
  }

  type Meta {
    key: String!
    value: String!
  }
  type AttrGroup {
    id: ID!
    name: String!
    label: String!
  }

  scalar Date

  type Query {
    products: [Product!]!
    product(id: ID!): Product
    attrGroups: [AttrGroup!]!
    attrGroup(id: ID!): AttrGroup
  }

  type Mutation {
    createProduct(name: String!, slug: String!): Product!
    createAttrGroup(name: String!, label: String!): AttrGroup!
  }
`;
