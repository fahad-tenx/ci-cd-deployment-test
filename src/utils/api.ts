// Shared API utility - changes here should trigger both deployments
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

export class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`);
      const data = await response.json();
      
      return {
        data,
        status: response.status,
        message: response.ok ? 'Success' : 'Error'
      };
    } catch (error) {
      return {
        data: {} as T,
        status: 500,
        message: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async post<T>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      
      const data = await response.json();
      
      return {
        data,
        status: response.status,
        message: response.ok ? 'Success' : 'Error'
      };
    } catch (error) {
      return {
        data: {} as T,
        status: 500,
        message: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

export const apiClient = new ApiClient();