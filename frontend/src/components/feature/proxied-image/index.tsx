import { BASE_API_URL } from "@/constant";
import React, { useState } from "react";

/**
 * Checks if the given URL is a local path.
 * @param {string} url
 * @returns {boolean}
 */
const isLocalPath = (url) => url?.startsWith("/") || url?.startsWith(".");

/**
 * ProxiedImage
 * Loads an image from a local path directly, or via a proxy for external URLs.
 * If loading fails, retries via proxy (if not already proxied), otherwise hides the image.
 *
 * @param {object} props
 * @param {string} props.src - The image source URL.
 * @param {string} props.alt - The alt text for the image.
 * @param {string} [props.className] - Optional className for styling.
 * @param {string} [props.baseApiUrl] - Optional override for the proxy base API URL.
 */
const ProxiedImage = ({ src, alt, className }) => {
  const [imgSrc, setImgSrc] = useState(() => {
    if (!src) return "";
    return isLocalPath(src)
      ? src
      : `${BASE_API_URL}/api/image-proxy?url=${encodeURIComponent(src)}`;
  });
  const [didProxy, setDidProxy] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const handleError = () => {
    if (!isLocalPath(src) && !didProxy) {
      setDidProxy(true);
      setImgSrc(
        `${BASE_API_URL}/api/image-proxy?url=${encodeURIComponent(src)}`
      );
    } else {
      setLoadError(true);
      console.warn(`Failed to load image: ${src}`);
    }
  };

  if (!src || loadError) return null;

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      draggable={false}
    />
  );
};

export default ProxiedImage;
