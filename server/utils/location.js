/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - Latitude of first point
 * @param {number} lon1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lon2 - Longitude of second point
 * @returns {number} Distance in miles
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959 // Radius of Earth in miles
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c

  return distance
}

/**
 * Convert degrees to radians
 */
function toRad(degrees) {
  return degrees * (Math.PI / 180)
}

/**
 * Get coordinates from location string (city, state or ZIP)
 * This is a simplified version - in production, you'd use a geocoding API
 */
export async function getLocationCoordinates(location) {
  // Common US tech hub coordinates (for demo purposes)
  const locations = {
    'boston, ma': { lat: 42.3601, lon: -71.0589 },
    'cambridge, ma': { lat: 42.3736, lon: -71.1097 },
    'worcester, ma': { lat: 42.2626, lon: -71.8023 },
    'springfield, ma': { lat: 42.1015, lon: -72.5898 },
    'providence, ri': { lat: 41.8240, lon: -71.4128 },
    'san francisco, ca': { lat: 37.7749, lon: -122.4194 },
    'new york, ny': { lat: 40.7128, lon: -74.0060 },
    'austin, tx': { lat: 30.2672, lon: -97.7431 },
    'seattle, wa': { lat: 47.6062, lon: -122.3321 }
  }

  const normalized = location.toLowerCase().trim()

  if (locations[normalized]) {
    return locations[normalized]
  }

  // If not found, return a default location (Boston)
  return { lat: 42.3601, lon: -71.0589 }
}
