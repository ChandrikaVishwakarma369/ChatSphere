const express = require("express");
const app = express();
const cors = require("cors");

const authRoute = require("./route/authRoute");
const userRoute = require("./route/userRoutes");
const chatRoutes = require("./route/chatRoutes.js");
const path = require("path");
const swaggerUi = require("swagger-ui-express")
const swaggerSpec = require("./config/swagger.js");
const notificationRoutes = require("./route/notificationRoutes.js");

const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Authorization", "Content-Type"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
app.use(express.json());
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
)
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/chat", chatRoutes);
app.use("/api/notifications", notificationRoutes);

module.exports = app;