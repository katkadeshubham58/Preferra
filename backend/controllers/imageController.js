const {
  getProductImage,
  getMultipleProductImages,
} = require("../services/unsplashService");

async function getSingleProductImage(req, res, next) {
  try {
    const { productName } = req.params;

    if (!productName || !productName.trim()) {
      return res.status(400).json({
        success: false,
        error: "Product name is required",
      });
    }

    const image = await getProductImage(productName);

    return res.status(200).json({
      success: true,
      data: {
        name: productName,
        image,
      },
    });
  } catch (error) {
    return next(error);
  }
}

async function getBulkProductImages(req, res, next) {
  try {
    const { products } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Request body must include a non-empty products array",
      });
    }

    const invalidProduct = products.find(
      (product) => typeof product !== "string" || !product.trim()
    );

    if (invalidProduct !== undefined) {
      return res.status(400).json({
        success: false,
        error: "Each product must be a non-empty string",
      });
    }

    const images = await getMultipleProductImages(products);

    return res.status(200).json({
      success: true,
      count: images.length,
      data: images,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getSingleProductImage,
  getBulkProductImages,
};
