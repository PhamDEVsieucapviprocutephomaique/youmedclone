import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api", // Django backend
});

// Tự động thêm token vào header mỗi request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Xử lý khi token hết hạn
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Nếu lỗi 401 (unauthorized) và chưa retry
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Gửi refresh token để lấy access token mới
        const refreshToken = localStorage.getItem("refresh_token");
        const res = await axios.post(`${API.defaults.baseURL}/token/refresh/`, {
          refresh: refreshToken,
        });

        // Lưu token mới và thử lại request
        localStorage.setItem("access_token", res.data.access);
        return API(originalRequest);
      } catch (err) {
        // Nếu refresh token fail -> logout
        logout();
        window.location.href = "/auth";
      }
    }
    return Promise.reject(error);
  }
);

export default API;
