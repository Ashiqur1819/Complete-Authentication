import app from "./app";
import { initDB } from "./database/database";

const main = () => {
  initDB();

  app.listen(3000, () => {
    console.log("Server is running.");
  });
};

main();
