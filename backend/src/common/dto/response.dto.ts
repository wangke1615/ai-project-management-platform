export class ApiResponse<T = any> {
  code: number;
  message: string;
  data?: T;
  timestamp: string;

  static success<T>(data?: T, message = "成功"): ApiResponse<T> {
    return {
      code: 200,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  static error(code: number, message: string): ApiResponse {
    return {
      code,
      message,
      timestamp: new Date().toISOString(),
    };
  }
}

export class PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
