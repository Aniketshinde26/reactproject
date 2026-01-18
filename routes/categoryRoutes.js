const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const logger = require("../service/logger"); // Import Winston logger
const authenticateJWT = require("../middleware/authMiddleware"); // Import JWT Middleware

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: API endpoints for managing categories
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of categories
 */
router.get("/",  async (req, res) => {
  logger.info(`GET /categories - Fetching all categories`);
  try{
  await categoryController.getAllCategories(req, res);
}catch(error){
  logger.error(`Error fetching products: ${error.message}`);
  res.status(500).json({success:false, message:"internal"})
}
});

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create a new category
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "New Category"
 *     responses:
 *       201:
 *         description: Category created successfully
 */
router.post("/",  async (req, res) => {
  logger.info(`POST /categories - Creating a new category`);
  await categoryController.createCategory(req, res);
});

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Get a category by ID
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           format: int64
 *     responses:
 *       200:
 *         description: Category details
 */
router.get("/:id",  async (req, res) => {
  logger.info(`GET /categories/${req.params.id} - Fetching category`);
  await categoryController.getCategoryById(req, res);
});

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Update a category
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           format: int64
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Category"
 *     responses:
 *       200:
 *         description: Category updated successfully
 */
router.put("/:id",  async (req, res) => {
  logger.info(`PUT /categories/${req.params.id} - Updating category`);
  await categoryController.updateCategory(req, res);
});

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Delete a category
 *     tags: [Categories]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           format: int64
 *     responses:
 *       204:
 *         description: Category deleted successfully
 */
router.delete("/:id",  async (req, res) => {
  logger.warn(`DELETE /categories/${req.params.id} - Deleting category`);
  await categoryController.deleteCategory(req, res);
});

module.exports = router;
