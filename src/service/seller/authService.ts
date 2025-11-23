import { sellerDetails, sellerSignin, sellerSignup } from "../../api/auth";
import {
  axiosPrivateInstance,
  axiosPublicInstance,
} from "../../api/axios-config";

export const sellerAuthService = {
  async sellerLogin(requestBody: { email: string; password: string }) {
    const { data } = await axiosPublicInstance.post(sellerSignin, requestBody);
    return data;
  },
  async sellerSignup(requestBody: {
    fullName: string;
    email: string;
    password: string;
  }) {
    const { data } = await axiosPublicInstance.post(sellerSignup, requestBody);
    return data;
  },

  async getUserDetails() {
    const { data } = await axiosPrivateInstance.get(sellerDetails);
    return data?.seller;
  },
};
