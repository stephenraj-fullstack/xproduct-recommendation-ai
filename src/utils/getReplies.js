import sampleData from "../aiData/sampleData.json";
import productData from "../aiData/sampleProductData.json";

const FALLBACK = "Sorry, I did not understand your query!";

// Makes "JEANS 500-1000" and "Jeans 500 - 1000" count as the same text
function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s*-\s*/g, "-")
    .replace(/\s+/g, " ");
}

export function getReplies(text, selectedProduct) {
  const query = normalize(text);

  // Turn 1: the user names a product
  const product = sampleData.find((item) => normalize(item.question) === query);
  if (product) {
    return { replies: [product.response], product: product.question };
  }

  // Turn 2: the user gives a budget for the selected product
  const fullQuery = normalize(`${selectedProduct} ${text}`);
  const suggestion = productData.find((item) => {
    const question = normalize(item.question);
    return question === query || question === fullQuery;
  });
  if (suggestion) {
    return {
      replies: suggestion.response,
      product: selectedProduct,
      isComplete: true,
    };
  }

  return { replies: [FALLBACK], product: selectedProduct };
}