import { commentService } from "@/service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { handleError } from "../useApiErrorHandler";
import type { Comments } from "@/types/comments";

export function useGetAllComments(id: string) {
  return useQuery({
    queryKey: ["comments", id],
    queryFn: () => commentService.getAllComments(id),
    enabled: !!id,
  });
}

export function useGetAllCommentsForSeller() {
  return useQuery<Comments[]>({
    queryKey: ["seller-comments"],
    queryFn: commentService.getAllCommentForSeller,
  });
}

export function useGetCommentsById(id: string) {
  return useQuery({
    queryKey: ["comments", id],
    queryFn: () => commentService.getCommentById(id),
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestBody,
      id,
    }: {
      requestBody: { message: string };
      id: string;
    }) => commentService.createComment(requestBody, id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
    onError: handleError,
  });
}

export function useReplyToComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestBody,
      id,
    }: {
      requestBody: { message: string };
      id: string;
    }) => commentService.replyToComment(requestBody, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
    onError: handleError,
  });
}
