const products = require("../data/products");
const { getMultipleProductImages } = require("../services/unsplashService");

async function getProducts(req, res, next) {
  try {
    const productNames = products.map((product) => product.name);
    const productImages = await getMultipleProductImages(productNames);
    const imageMap = new Map(productImages.map((item) => [item.name, item.image]));

    const enrichedProducts = products.map((product) => ({
      ...product,
      image: imageMap.get(product.name),
    }));

    return res.status(200).json({
      success: true,
      count: enrichedProducts.length,
      data: enrichedProducts,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getProducts,
};
