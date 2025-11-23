import {
  axiosBuyerPrivateInstance,
  axiosPrivateInstance,
  axiosPublicInstance,
} from "@/api/axios-config";
import {
  createCommentEndPoint,
  getAllCommentEndpoint,
  getAllCommentsForSeller,
  getCommentByIdEndpoint,
  replyToCommentEndpoint,
} from "@/api/comments";

export const commentService = {
  async getAllComments(id: string) {
    const { data } = await axiosPublicInstance.get(
      getAllCommentEndpoint.replace("{id}", id)
    );
    return data?.comments;
  },

  async getAllCommentForSeller() {
    const { data } = await axiosPrivateInstance.get(getAllCommentsForSeller);
    return data?.comments;
  },

  async getCommentById(id: string) {
    const { data } = await axiosPublicInstance.get(
      getCommentByIdEndpoint.replace("{id}", id)
    );
    return data?.comment;
  },

  async createComment(requestBody: { message: string }, id: string) {
    const { data } = await axiosBuyerPrivateInstance.post(
      createCommentEndPoint.replace("{id}", id),
      requestBody
    );
    return data;
  },

  async replyToComment(requestBody: { message: string }, id: string) {
    const { data } = await axiosPrivateInstance.post(
      replyToCommentEndpoint.replace("{id}", id),
      requestBody
    );
    return data;
  },
};
