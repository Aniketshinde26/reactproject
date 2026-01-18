const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const authenticateJWT = require("../middleware/authMiddleware");
const logger = require("../service/logger"); // Import Winston logger

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: API endpoints for managing products
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of products
 */
router.get("/",  async (req, res) => {
  logger.info("GET /products - Fetching all products");
  try {
    await productController.getAllProducts(req, res);
  } catch (error) {
    logger.error(`Error fetching products: ${error.message}`);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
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
 *                 example: "Laptop"
 *               price:
 *                 type: number
 *                 example: 50000
 *               categoryId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Product created successfully
 */
router.post("/", async (req, res) => {
  logger.info("POST /products - Creating a new product");
  try {
    await productController.createProduct(req, res);
  } catch (error) {
    logger.error(`Error creating product: ${error.message}`);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags: [Products]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product details
 */

 router.get("/:id", async (req, res) => {
    logger.info(`GET /products/${req.params.id} - Fetching product`);
    try {
      await productController.getProductById(req, res);
    } catch (error) {
      logger.error(`Error fetching product: ${error.message}`);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  });

  /**
   * @swagger
   * /products/{id}:
   *   put:
   *     summary: Update a product
   *     tags: [Products]
   *     security:
   *       - BearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *                 example: "Gaming Laptop"
   *               price:
   *                 type: number
   *                 example: 60000
   *               categoryId:
   *                 type: integer
   *                 example: 1
   *     responses:
   *       200:
   *         description: Product updated successfully
   *       404:
   *         description: Product not found
   */
  router.put("/:id",async (req, res) => {
    logger.info(`PUT /products/${req.params.id} - Updating product`);
    try {
      await productController.updateProduct(req, res);
    } catch (error) {
      logger.error(`Error updating product: ${error.message}`);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  });

  /**
   * @swagger
   * /products/{id}:
   *   delete:
   *     summary: Delete a product
   *     tags: [Products]
   *     security:
   *       - BearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       204:
   *         description: Product deleted successfully
   *       404:
   *         description: Product not found
   */
  router.delete("/:id", async (req, res) => {
    logger.warn(`DELETE /products/${req.params.id} - Deleting product`);
    try {
      await productController.deleteProduct(req, res);
    } catch (error) {
      logger.error(`Error deleting product: ${error.message}`);
      res.status(500).json({ success: false, message: "Internal Server Error" });
    }
  });

module.exports = router;
