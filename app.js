const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const i18next = require("i18next");
const Backend = require("i18next-fs-backend");
const sequelize = require("./config/database");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const authenticateJWT = require("./middleware/authMiddleware");
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const logger = require("./service/logger");
const authroute = require("./routes/authroute"); // Google OAuth
const i18nextMiddleware = require("i18next-http-middleware");
const User = require("./models/Users");
const RefreshToken = require("./models/RefreshToken");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);


require("dotenv").config();

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

// Middleware setup
app.use(cookieParser());
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(bodyParser.json());

// i18next initialization
i18next.use(Backend).use(i18nextMiddleware.LanguageDetector).init({
  fallbackLng: "en",
  backend: {
    loadPath: "./locales/{{lng}}/translation.json",
  },
  detection: {
    order: ["header","cookie", "querystring"],
    caches: ["cookie"],
  },
  debug: false,
});
app.use(i18nextMiddleware.handle(i18next));

// Session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, httpOnly: true },
  })
);
app.use("/auth", authroute);

function requireLogin(req, res, next) {
  if (req.session && req.session.user) {
    return next(); // User is logged in
  }
  return res.redirect("/auth/google"); 
}


// Swagger setup
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Product and Category API",
      version: "1.0.0",
      description: "API documentation for managing CRUD operations",
    },
    servers: [{ url: "http://localhost:5000" }],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./routes/*.js"],
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);
app.use("/swagger", requireLogin, swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Protect Routes with JWT
app.use("/auth", authRoutes);
app.use("/categories", authenticateJWT, categoryRoutes);
app.use("/products", authenticateJWT, productRoutes);

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // When a user logs in, they send their userId
  socket.on("registerUser", (userId) => {
    console.log(`User ${userId} registered with socket ${socket.id}`);
    socket.join(userId); // Join a room with the userId
  });

  // Handle notifications
  socket.on("sendNotification", ({ userId, message }) => {
    io.to(userId).emit("receiveNotification", message); // Send message to the user's room
    console.log(`Notification sent to ${userId}: ${message}`);
  });

  // When a user disconnects, leave their room
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    // No need to manually remove from rooms, Socket.IO handles it
  });
});

// Store socket instance globally
app.set("io", io);

// Add this before server.listen
// sequelize.sync({ force: false })  // Set force: true to drop and recreate tables (use with caution)
//   .then(() => {
//     console.log("Database synced successfully.");
//   })
//   .catch((err) => {
//     console.error("Error syncing database:", err);
//   });


server.listen(5000, () => {
  console.log("Server running on port 5000");
  console.log("Swagger Docs available at http://localhost:5000/swagger");
});
