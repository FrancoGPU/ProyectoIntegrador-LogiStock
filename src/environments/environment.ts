export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api', // URL del backend Java
  googleMapsApiKey: 'TU_GOOGLE_MAPS_API_KEY_AQUI',
  features: {
    useGoogleMaps: false, // Por defecto usamos OpenStreetMap
    enableAnalytics: false,
    debugMode: true,
    useMockData: true // 🎭 Habilitar datos mock para desarrollo
  }
};