// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const RefreshToken = sequelize.define("RefreshToken", {
//     token: {
//         type: DataTypes.STRING,
//         allowNull: false,
//     },
//     userId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         references: {
//             model: "User", // Ensure this matches your user table name
//             key: "id",
//         },
//         onDelete: "CASCADE",
//     },
//     expiresAt: {
//         type: DataTypes.DATE,
//         allowNull: false,
//     }
// }, {
//     timestamps: true,
// });

// module.exports = RefreshToken;

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./Users");  // Import the User model directly

const RefreshToken = sequelize.define("RefreshToken", {
    token: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,  // Reference the User model directly
            key: "id",
        },
        onDelete: "CASCADE",
    },
    expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
    }
}, {
    timestamps: true,  // This ensures createdAt and updatedAt are automatically handled
});

module.exports = RefreshToken;
