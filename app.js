import express from "express";
import rateLimit from "express-rate-limit";
import routes from "./routes/index.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { notFound } from "./middleware/notFound.middleware.js";

const app = express();

app.use(express.json());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.use("/", routes);
app.use(notFound);
app.use(errorHandler);

export default app;
