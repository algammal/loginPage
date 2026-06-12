import { ApiError } from "./errors";
export const handleApiError = (error: any) => {
      const status = error.response?.status;
      const message =
        error.response?.data?.message;

      switch (status) {
        case 400:
          throw new ApiError(
            message || "Bad request",
            400
          );

        case 401:
          throw new ApiError(
            "Invalid email or password",
            401
          );

        case 403:
          throw new ApiError(
            "Access denied",
            403
          );

        case 500:
          throw new ApiError(
            "Server error",
            500
          );

        default:
          throw new ApiError(
            message ||
              "Unexpected error",
            status
          );
      }
    }
