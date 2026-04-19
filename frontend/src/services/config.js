<<<<<<< Updated upstream
const API_BASE_URL = "http://192.168.208.109:5000/api"; // ✅ MUST include /api and NO trailing slash
=======
const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ||
  process.env.API_BASE_URL ||
  "http://192.168.173.109:5000/api";
>>>>>>> Stashed changes

export default API_BASE_URL;
