/**
 * Coordinates the header component, gallery rendering, Unsplash requests and
 * infinite-scroll state for the application.
 */
import { createGallery } from "./components/gallery/Gallery.js";
import { createHeader } from "./components/header/Header.js";
import { fetchImages, isUnsplashConfigured } from "./services/unsplashApi.js";
import {
  getCurrentPage,
  incrementCurrentPage,
  resetCurrentPage
} from "./state/galleryState.js";

/** Initializes the gallery, search interactions and infinite pagination. */
export function startApp() {
  const headerRoot = document.getElementById("header-root");
  const galleryRoot = document.getElementById("gallery-root");

  const header = createHeader({
    onSearch: handleSearch,
    onReset: handleReset
  });
  const gallery = createGallery();

  // Replacing the mount point keeps the sticky header at the body level.
  headerRoot.replaceWith(header);

  // This invisible sentinel sits after the gallery. When it approaches the
  // viewport, IntersectionObserver requests the next page of results.
  const loadMoreTrigger = document.createElement("div");
  loadMoreTrigger.classList.add("infinite-scroll-trigger");
  loadMoreTrigger.setAttribute("aria-hidden", "true");

  const status = document.createElement("p");
  status.setAttribute("role", "status");

  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "Reintentar";
  retry.hidden = true;
  retry.addEventListener("click", () => void retryRequest?.());

  galleryRoot.replaceChildren(gallery.element, status, retry, loadMoreTrigger);

  let activeQuery = ""; // Empty means the general "latest photos" feed.
  let retryRequest = null;
  let isLoading = false; // Prevents the observer from starting duplicate requests.
  let hasMoreImages = true; // False after Unsplash returns an empty page.
  let requestVersion = 0; // Identifies responses from an older search.
  let activeRequestController = null; // Lets a new search cancel the current request.

  // Begin loading before the user reaches the end of the current gallery.
  const loadMoreObserver = new IntersectionObserver((entries) => {
    if (!retryRequest && entries.some((entry) => entry.isIntersecting)) {
      void loadNextPage();
    }
  }, {
    rootMargin: "600px 0px"
  });

  void loadFirstPage("");

  function clearFeedback() {
    status.textContent = "";
    retry.hidden = true;
    retryRequest = null;
  }

  function showError(message, action) {
    status.textContent = message;
    retryRequest = action;
    retry.hidden = false;
  }

  /**
   * Starts a new search or restores the latest-photo feed for an empty query.
   * @param {string} query - Normalized text entered in the search field.
   * @returns {Promise<void>}
   */
  async function handleSearch(query) {
    await loadFirstPage(query);
  }

  /** Restores the initial latest-photo feed when the app logo is selected. */
  async function handleReset() {
    await loadFirstPage("");
  }

  /**
   * Replaces the current results with page one of a query.
   * @param {string} query - Search term, or an empty string for latest photos.
   * @returns {Promise<void>}
   */
  async function loadFirstPage(query) {
    // A new search/reset always starts a fresh result set at page one.
    activeQuery = query;
    resetCurrentPage();
    hasMoreImages = false;
    loadMoreObserver.unobserve(loadMoreTrigger);
    clearFeedback();
    if (!isUnsplashConfigured()) {
      status.textContent = "Falta configurar la clave de acceso de Unsplash.";
      return;
    }
    requestVersion += 1;

    const version = requestVersion;

    // Cancel pagination from the previous query so it cannot compete with or
    // append results into this new search.
    activeRequestController?.abort();
    const controller = new AbortController();
    activeRequestController = controller;
    isLoading = true;
    // Give immediate visual feedback while the API request is in progress.
    gallery.showLoading();

    try {
      const images = await fetchImages(activeQuery, getCurrentPage(), {
        signal: controller.signal
      });

      // Ignore an older response if the user searched or reset while it was loading.
      if (version !== requestVersion) {
        return;
      }

      gallery.renderImages(images);
      hasMoreImages = images.length > 0;
      if (hasMoreImages) {
        loadMoreObserver.observe(loadMoreTrigger);
      } else {
        status.textContent = "No se encontraron fotos.";
      }
    } catch (error) {
      if (version === requestVersion && error.name !== "AbortError") {
        console.error("Unable to load the first page of images:", error);
        gallery.renderImages([]);
        showError("No se pudieron cargar las fotos.", () => loadFirstPage(query));
      }
    } finally {
      // An older request must not unlock the loading guard of a newer request.
      if (version === requestVersion) {
        isLoading = false;
      }

      if (activeRequestController === controller) {
        activeRequestController = null;
      }
    }
  }

  /** Appends the next result page unless loading is active or exhausted. */
  async function loadNextPage() {
    // Avoid duplicate requests and stop after the API reaches its final page.
    if (!isUnsplashConfigured() || isLoading || !hasMoreImages) {
      return;
    }

    isLoading = true;
    const version = requestVersion;
    const nextPage = getCurrentPage() + 1;
    loadMoreObserver.unobserve(loadMoreTrigger);
    clearFeedback();
    const controller = new AbortController();
    activeRequestController = controller;

    try {
      const images = await fetchImages(activeQuery, nextPage, {
        signal: controller.signal
      });

      if (version !== requestVersion) {
        return;
      }

      if (images.length === 0) {
        // No results means pagination is complete, so observation can stop.
        hasMoreImages = false;
        loadMoreObserver.unobserve(loadMoreTrigger);
      } else {
        // Pagination appends; a first-page search replaces the gallery instead.
        gallery.renderImages(images, { append: true });
        incrementCurrentPage();
        loadMoreObserver.observe(loadMoreTrigger);
      }
    } catch (error) {
      if (version === requestVersion && error.name !== "AbortError") {
        console.error("Unable to load more images:", error);
        showError("No se pudieron cargar más fotos.", loadNextPage);
      }
    } finally {
      if (version === requestVersion) {
        isLoading = false;
      }

      if (activeRequestController === controller) {
        activeRequestController = null;
      }
    }
  }
}
