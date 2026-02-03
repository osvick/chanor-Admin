// lib/response.ts

export type ApiSuccess<T> = {
  success: true;
  data: T;
};

export type ApiError = {
  success: false;
  message: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

/**
 * Helpers to enforce consistency
 */
export function ok<T>(data: T): ApiSuccess<T> {
  return {
    success: true,
    data,
  };
}

export function fail(message: string): ApiError {
  return {
    success: false,
    message,
  };
}
