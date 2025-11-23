import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";

const { setAccessToken, setIsAuth, setRefreshToken } = useAuthStore.getState();
const { setBuyerAccessToken, setIsBuyerAuth, setBuyerRefreshToken } =
  useBuyerAuthStore.getState();
export const baseURL = "http://localhost:3030/api/v1";
export const socketURL = "http://localhost:3030";
// Seller
export const axiosPrivateInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

//Buyer
export const axiosBuyerPrivateInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Open
export const axiosPublicInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

//Seller Intercepter
axiosPrivateInstance.interceptors.request.use(
  (request) => {
    const accessToken = useAuthStore.getState().accessToken;
    if (accessToken) {
      request.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosPrivateInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = useAuthStore.getState().refreshToken;
        const { data } = await axios.post(
          `${baseURL}/auth/seller/refresh-token`,
          {},
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        );
        const accessToken = data?.access_token;
        setAccessToken(accessToken);
        setIsAuth(true);

        axiosPrivateInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${accessToken}`;
        return axiosPrivateInstance(originalRequest);
      } catch (refreshError) {
        setRefreshToken(undefined);
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

//Buyer Intercepter
axiosBuyerPrivateInstance.interceptors.request.use(
  (request) => {
    const accessToken = useBuyerAuthStore.getState().buyerAccessToken;
    if (accessToken) {
      request.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosBuyerPrivateInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = useBuyerAuthStore.getState().buyerRefreshToken;
        const { data } = await axios.post(
          `${baseURL}/auth/buyer/refresh-token`,
          {},
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        );
        const accessToken = data?.access_token;
        setBuyerAccessToken(accessToken);
        setIsBuyerAuth(true);

        axiosPrivateInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${accessToken}`;
        return axiosBuyerPrivateInstance(originalRequest);
      } catch (refreshError) {
        setIsBuyerAuth(false);
        setBuyerAccessToken(null);
        setBuyerRefreshToken(null);
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);
