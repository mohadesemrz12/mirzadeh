import mongoose from "mongoose";

const ConnectDB = async (tenantID: string) => {
  const connection_string = `MONGO_URI_PRODUCTS_${tenantID}`;

  await mongoose
    .connect(process.env[connection_string]!, {
      // minPoolSize: 5,
      // maxPoolSize: 10,
      // maxIdleTimeMS: 10000
    })
    .then(() => console.log(`CONNECTED TO DB TENANTID: ${tenantID}`));
};

export default ConnectDB;
