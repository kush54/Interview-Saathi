
// console.log(process.env.DATABASE_URL)

// /** @type { import("drizzle-kit").Config } */
// export default {
//   schema: "./utils/schema.js",
//   dialect: "postgresql",
//   dbCredentials: {
//     url: process.env.DATABASE_URL,
//   },
// };

import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

export default {
  schema: "./utils/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.NEXT_PUBLIC_DRIZZLE_DB_URL,
  },
};

