/**
 * Utility functions for domain detection and routing
 */

export type SupportedDomain = 'perspectivity.co' | 'drishtikon.life' | 'localhost';

/**
 * Get the current domain type
 */
export const getCurrentDomain = (): SupportedDomain => {
  if (typeof window === 'undefined') {
    return 'localhost';
  }

  const hostname = window.location.hostname;
  
  if (hostname.includes('perspectivity.co')) {
    return 'perspectivity.co';
  } else if (hostname.includes('drishtikon.life')) {
    return 'drishtikon.life';
  } else {
    return 'localhost';
  }
};

/**
 * Check if we're running on a specific domain
 */
export const isDomain = (domain: SupportedDomain): boolean => {
  return getCurrentDomain() === domain;
};

/**
 * Get domain-specific configuration
 */
export const getDomainConfig = () => {
  const domain = getCurrentDomain();
  
  const configs = {
    'perspectivity.co': {
      name: 'Perspectivity',
      apiUrl: import.meta.env.VITE_APP_BASE_URL_PERSPECTIVITY,
      theme: 'perspectivity'
    },
    'drishtikon.life': {
      name: 'Drishtikon',
      apiUrl: import.meta.env.VITE_APP_BASE_URL_DRISHTIKON,
      theme: 'drishtikon'
    },
    'localhost': {
      name: 'Development',
      apiUrl: import.meta.env.VITE_APP_BASE_URL_LOCALHOST,
      theme: 'development'
    }
  };
  
  return configs[domain];
};

/**
 * Log current domain info (for debugging)
 */
export const logDomainInfo = () => {
  if (typeof window !== 'undefined') {
    const config = getDomainConfig();
    console.log('🌐 Domain Info:', {
      hostname: window.location.hostname,
      domain: getCurrentDomain(),
      config
    });
  }
};