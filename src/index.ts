import app from "./app";

import { PORT } from "./constants/index";

import { connectDb } from "./db/mongodb";

async function init() {
  try {
    await connectDb();
    const server = app.listen(Number(PORT), () => {
      console.log("Server is listening on port: ", PORT + " ......");
    });
  } catch (error) {
    console.log(error);
  }
}

init();
