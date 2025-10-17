import express from "express";
const app = express();

import ConnectDB from "./src/infrastructure/config/ConnectDB";
import productRouttes   from "./src/interfaces/REST/router/ProductRouter"


import dotenv from "dotenv";
dotenv.config();


app.use(express.json());
app.use("/", productRouttes);



// start graphgl +apollo service
// import { ApolloServer } from "@apollo/server";
// import { typeDefs } from "./src/interfaces/graphql/schemas";
// import { resolvers } from "./src/interfaces/graphql/resolyers";
// import { expressMiddleware } from "@as-integrations/express5";

const port = process.env.PORT || 4001;
const startService = async () => {
  try {
    await ConnectDB("TENANTID1");

    // const server = new ApolloServer({ typeDefs, resolvers });
    // await server.start();

    // app.use("/graphql", expressMiddleware(server));

    app.listen(port, () => console.log(`Server is running on port:${port}`));
  } catch (error) {
    console.log(error);
  }
};
startService();
