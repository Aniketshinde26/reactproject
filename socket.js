// const { Server } = require("socket.io");

// const io = new Server(5000, {
//   cors: {
//     origin: "http://localhost:3000",  // Update if frontend URL is different
//   },
// });

// const userSockets = new Map(); // 🔥 Store userId -> socketId mapping

// io.on("connection", (socket) => {
//   console.log("New client connected:", socket.id);

//   // 🔹 Register user with socket ID
//   socket.on("registerUser", (userId) => {
//     userSockets.set(userId, socket.id);
//     console.log(`User ${userId} connected with socket ${socket.id}`);
//   });

//   // 🔹 Handle disconnection
//   socket.on("disconnect", () => {
//     for (let [userId, socketId] of userSockets.entries()) {
//       if (socketId === socket.id) {
//         userSockets.delete(userId);
//         console.log(`User ${userId} disconnected`);
//         break;
//       }
//     }
//   });
// });

// // 🔥 Function to send notifications only to the logged-in user
// const sendNotification = (userId, message) => {
//   const socketId = userSockets.get(userId);
//   if (socketId) {
//     io.to(socketId).emit("notification", message);
//     console.log(`Sent notification to user ${userId}:`, message);
//   }
// };

// module.exports = { io, sendNotification };
