// Application constants
export const APP_NAME = "NextJS 15 Best Practices";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION = "A clean and modular Next.js 15 application";

// API endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";
export const API_ROUTES = {
  USERS: `${API_BASE_URL}/users`,
  POSTS: `${API_BASE_URL}/posts`,
  AUTH: `${API_BASE_URL}/auth`,
} as const;

// Route paths
export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  DASHBOARD: "/dashboard",
} as const;

// Environment variables
export const IS_DEV = process.env.NODE_ENV === "development";
export const IS_PROD = process.env.NODE_ENV === "production";
export const IS_TEST = process.env.NODE_ENV === "test";

// Default values
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_DEBOUNCE_TIME = 300;