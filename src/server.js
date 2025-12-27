import dotenv from "dotenv";
import app from "./app.js";
import "./config/cron.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



// import dotenv from "dotenv";
// dotenv.config();

// import app from "./app.js";
//  // cron should be loaded once here

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Server started at http://localhost:${3000}`);
// });
