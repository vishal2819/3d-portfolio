// Get the base URL for the application
export const getBaseUrl = () => {
  // Check if we're in production (Vercel)
  if (typeof window !== 'undefined') {
    // If we're in the browser, use the current origin
    return window.location.origin;
  }
  
  // Fallback for server-side rendering or local development
  return process.env.NODE_ENV === 'production' 
    ? 'https://3d-portfolio-vishal-ramteke.vercel.app'
    : 'http://localhost:5173';
};

// Resume file path
export const RESUME_URL = `${getBaseUrl()}/vishal_resume_2025.pdf`;
