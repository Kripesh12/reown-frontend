import {
  buyerSignin,
  buyerSignup,
  getUserDetails,
  verifyBuyerEmail,
} from "@/api/auth";

import {
  axiosBuyerPrivateInstance,
  axiosPublicInstance,
} from "@/api/axios-config";

export const buyerAuthService = {
  async verifyEmail(requestBody: { email: string }) {
    const { data } = await axiosPublicInstance.post(
      verifyBuyerEmail,
      requestBody
    );
    return data;
  },

  async buyerSignup(requestBody: {
    fullName: string;
    password: string;
    token: string;
  }) {
    const { data } = await axiosPublicInstance.post(buyerSignup, requestBody);
    return data;
  },

  async buyerLogin(requestBody: { email: string; password: string }) {
    const { data } = await axiosPublicInstance.post(buyerSignin, requestBody);
    return data;
  },

  async getBuyerDetails() {
    const { data } = await axiosBuyerPrivateInstance.get(getUserDetails);
    return data;
  },
};
