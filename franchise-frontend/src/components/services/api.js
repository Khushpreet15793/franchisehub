const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Remove the trailing /api to get the Laravel backend URL.
const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, '');


// Read the XSRF token from the browser cookie.
function getXsrfToken() {
    const cookie = document.cookie
        .split('; ')
        .find((item) => item.startsWith('XSRF-TOKEN='));

    return cookie
        ? decodeURIComponent(cookie.substring('XSRF-TOKEN='.length))
        : null;
}


// Request a CSRF cookie from Laravel Sanctum.
async function initializeCsrf() {
    const response = await fetch(
        `${BACKEND_BASE_URL}/sanctum/csrf-cookie`,
        {
            method: 'GET',
            credentials: 'include',
            headers: {
                Accept: 'application/json',
            },
        }
    );

    if (!response.ok) {
        throw new Error('Unable to initialize CSRF protection.');
    }
}


// Common API request function.
export async function apiRequest(endpoint, options = {}) {
    const method = (options.method || 'GET').toUpperCase();

    const requiresCsrf = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method);

    // Initialize CSRF protection before state-changing requests.
    if (requiresCsrf) {
        await initializeCsrf();
    }

    const xsrfToken = getXsrfToken();

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,

        credentials: 'include',

        headers: {
            Accept: 'application/json',

            ...(options.body ? {
                'Content-Type': 'application/json',
            } : {}),

            ...(requiresCsrf && xsrfToken ? {
                'X-XSRF-TOKEN': xsrfToken,
            } : {}),

            ...options.headers,
        },
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(
            result.message || 'Something went wrong.'
        );

        error.status = response.status;
        error.validationErrors = result.errors || {};

        throw error;
    }

    return result;
}
