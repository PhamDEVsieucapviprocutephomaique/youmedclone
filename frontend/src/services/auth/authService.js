import axios from "axios";

const API_URL = "http://localhost:8000/api";
export const login = async (email, password) => {
  try {
    // Bước 1: Gửi thông tin đăng nhập để lấy token
    const tokenResponse = await axios.post(`${API_URL}/login/`, {
      email,
      password,
    });

    if (tokenResponse.data.access) {
      // Lưu token vào localStorage
      localStorage.setItem("access_token", tokenResponse.data.access);
      localStorage.setItem("refresh_token", tokenResponse.data.refresh);

      // Bước 2: Lấy thông tin user từ server
      const userId = tokenResponse.data.userid;
      const userResponse = await axios.get(`${API_URL}/users/${userId}/`, {
        headers: { Authorization: `Bearer ${tokenResponse.data.access}` },
      });

      // Lưu thông tin user vào localStorage
      localStorage.setItem("user", JSON.stringify(userResponse.data));

      // Trả về user data để component login sử dụng
      return userResponse.data;
    }
  } catch (error) {
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};
