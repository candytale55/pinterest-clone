/** Handles configuration checks and photo requests to the Unsplash API. */
/* https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal */
/* https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams */


// Access the Unsplash Access Key from Vite's environment variables.
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const imagesPerPage = 16; // Number of images to fetch per page. 

// Safety check 
if (!UNSPLASH_ACCESS_KEY) {
  console.error("Unsplash Access Key is missing! Please set VITE_UNSPLASH_ACCESS_KEY in your .env file.");
}

/** @returns {boolean} if Unsplash access key is available. */
export function isUnsplashConfigured() {
  return Boolean(UNSPLASH_ACCESS_KEY);
}

/**
 * Fetches a page of search results from Unsplash
 * @param {string} query - Search text; an empty value requests latest photos.
 * @param {number} page - One-based result page.
 * @param {{signal?: AbortSignal}} options - Optional request cancellation signal.
 * @returns {Promise<Array>} Unsplash photo records.
 */
export async function fetchImages(query = "", page = 1, { signal } = {}) {
  const normalizedQuery = query.trim(); // Note: "" == falsy 
  /* Prepares the query parameters for the URL */
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(imagesPerPage),
  });


  // Default endpoint for fetching latest photos.
  let endpoint = "photos";

  // Change the endpoint to /search/photos if a query is provided
  if (normalizedQuery) {  // If there's a search query == true (see above)
    endpoint = "search/photos";
    params.set("query", normalizedQuery);
  } else {
    params.set("order_by", "latest");
  }

  const url = `https://api.unsplash.com/${endpoint}?${params}`;

  const response = await fetch(url, {
    signal,
    headers: {
      Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Unsplash returned HTTP ${response.status}`);
  }

  const data = await response.json();
  const images = normalizedQuery ? data.results : data;
  if (!Array.isArray(images)) {
    throw new Error("Unsplash returned an invalid photo list");
  }

  return images;
}
