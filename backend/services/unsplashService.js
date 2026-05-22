const imageCache = require("../utils/cache");

const UNSPLASH_SEARCH_URL = "https://api.unsplash.com/search/photos";
const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80";
const GENERIC_TERMS = new Set([
  "pro",
  "max",
  "mini",
  "plus",
  "ultra",
  "smart",
  "premium",
  "collection",
  "bundle",
  "set",
  "edition",
  "retro",
  "heavy",
  "black",
  "white",
]);

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function getFallbackImage() {
  return process.env.FALLBACK_IMAGE_URL || DEFAULT_FALLBACK_IMAGE;
}

function buildSearchQueries(productName) {
  const trimmedName = productName.trim();
  const keywords = trimmedName
    .split(/[\s\-,"'()]+/)
    .map((word) => word.trim())
    .filter(
      (word) =>
        word.length > 2 &&
        !GENERIC_TERMS.has(word.toLowerCase()) &&
        !/^\d+$/.test(word)
    );

  const reducedName = keywords.slice(0, 4).join(" ");

  return [
    `${trimmedName} product`,
    reducedName ? `${reducedName} product photo` : "",
    reducedName ? reducedName : "",
  ].filter(Boolean);
}

async function getProductImage(productName) {
  if (typeof productName !== "string" || !productName.trim()) {
    throw createError("A valid product name is required", 400);
  }

  const normalizedName = productName.trim();

  // Check local pictures folder first
  const fs = require('fs');
  const path = require('path');
  const slug = normalizedName.toLowerCase().replace(/ /g, '-').replace(/\//g, '-').replace(/"/g, '').replace(/'/g, '');
  const localFileName = `${slug}.jpg`;
  const localFilePath = path.join(__dirname, '../../pictures', localFileName);
  
  if (fs.existsSync(localFilePath)) {
    return `http://localhost:5000/pictures/${localFileName}`;
  }

  const cachedImage = imageCache.get(normalizedName);

  if (cachedImage) {
    return cachedImage;
  }

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    const fallbackImage = getFallbackImage();
    imageCache.set(normalizedName, fallbackImage);
    return fallbackImage;
  }

  try {
    const queries = buildSearchQueries(normalizedName);

    for (const query of queries) {
      const searchParams = new URLSearchParams({
        query,
        per_page: "3",
        orientation: "squarish",
        content_filter: "high",
      });

      const response = await fetch(`${UNSPLASH_SEARCH_URL}?${searchParams.toString()}`, {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
          "Accept-Version": "v1",
        },
      });

      if (!response.ok) {
        throw new Error(`Unsplash API responded with status ${response.status}`);
      }

      const data = await response.json();
      const bestMatch = data?.results?.find((item) => item?.urls?.regular);

      if (bestMatch?.urls?.regular) {
        imageCache.set(normalizedName, bestMatch.urls.regular);
        return bestMatch.urls.regular;
      }
    }

    const fallbackImage = getFallbackImage();
    imageCache.set(normalizedName, fallbackImage);
    return fallbackImage;
  } catch (error) {
    console.error(`Unsplash fetch failed for "${normalizedName}":`, error.message);

    const fallbackImage = getFallbackImage();
    imageCache.set(normalizedName, fallbackImage);
    return fallbackImage;
  }
}

async function getMultipleProductImages(productList) {
  if (!Array.isArray(productList)) {
    throw createError("Product list must be an array", 400);
  }

  const images = await Promise.all(
    productList.map(async (productName) => ({
      name: productName,
      image: await getProductImage(productName),
    }))
  );

  return images;
}

module.exports = {
  getProductImage,
  getMultipleProductImages,
};
