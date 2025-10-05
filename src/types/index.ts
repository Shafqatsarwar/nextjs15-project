// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  error?: string;
}

export interface PageProps {
  searchParams?: { [key: string]: string | string[] | undefined };
  params?: { [key: string]: string | string[] };
}

export interface MetadataProps {
  params: { [key: string]: string | string[] };
  searchParams: { [key: string]: string | string[] | undefined };
}