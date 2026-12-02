import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 8080,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUrl: process.env.MONGO_URL || "mongodb://127.0.0.1:27017/adoption",
  mongoTestUrl:
    process.env.MONGO_TEST_URL || "mongodb://127.0.0.1:27017/adoption_test",
  jwtSecret: process.env.JWT_SECRET || "coderhouseSecret",
  jwtExpires: process.env.JWT_EXPIRES || "1h",
};
