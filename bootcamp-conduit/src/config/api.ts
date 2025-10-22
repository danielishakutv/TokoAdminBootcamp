/**
 * API Configuration
 * Central place for all API-related configuration
 */

export const API_URL = import.meta.env.VITE_API_BASE_URL || "http://bcapi.patriots.ng";

export const API_ENDPOINTS = {
  // Auth
  auth: {
    signin: `${API_URL}/auth/signin`,
    signup: `${API_URL}/auth/signup`,
    logout: `${API_URL}/auth/logout`,
  },
  
  // Students
  students: `${API_URL}/admin/students`,
  
  // Courses
  courses: `${API_URL}/courses/`,
  
  // Announcements
  announcements: `${API_URL}/announcements`,
  
  // Assignments
  assignments: `${API_URL}/assignments/`,
  
  // Certificates
  certificates: `${API_URL}/certificates/`,
  
  // Overview
  overview: `${API_URL}/admin/overview`,
};

// Helper function for authenticated fetch requests
export const apiFetch = async (url: string, options: RequestInit = {}) => {
  return fetch(url, {
    ...options,
    credentials: 'include', // Always include cookies
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
};

export default API_URL;
