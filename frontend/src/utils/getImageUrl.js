const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export function getImageUrl(path) {
  if (!path) return null;

  const cleanPath = String(path).trim();

  if (
    cleanPath === '' ||
    cleanPath.toLowerCase() === 'null' ||
    cleanPath.toLowerCase() === 'nan' ||
    cleanPath.toLowerCase() === 'undefined'
  ) {
    return null;
  }

  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://')) {
    return cleanPath;
  }

  return cleanPath.startsWith('/')
    ? `${TMDB_IMAGE_BASE_URL}${cleanPath}`
    : `${TMDB_IMAGE_BASE_URL}/${cleanPath}`;
}