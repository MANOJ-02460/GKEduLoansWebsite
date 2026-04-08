const API_BASE_URL = 'https://gkgroups-loans.onrender.com/api';


async function apiCall(endpoint, options = {}) {
  try {
    // 1. Make the network request
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Accept': 'application/json',
        // Auto-add JSON content type if a body is provided
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });

    // 2. Safely parse the response based on its Content-Type
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    const result = isJson ? await response.json() : { message: await response.text() };

    // 3. Handle HTTP errors (like 400 Bad Request, 500 Server Error, etc.)
    if (!response.ok) {
      throw new Error(result.message || `Server Error: ${response.status}`);
    }

    // Success! Return the parsed payload
    return result;

  } catch (error) {
    // Log the error for debugging, then pass it up to the UI component
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}

// ============================================================================
// Endpoint Definitions
// Using our new helper above, these functions become incredibly simple and DRY!
// ============================================================================

/**
 * Sends a contact/inquiry message to the backend.
 * @param {Object} data - The form data object via the contact form.
 */
export const sendContactMessage = (data) => {
  return apiCall('/contacts', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/**
 * Fetches the list of all successful student testimonials.
 * Returns an empty array if it fails, preventing the UI from completely crashing.
 */
export const getTestimonials = async () => {
  try {
    return await apiCall('/testimonials', { method: 'GET' });
  } catch (error) {
    return []; // Graceful fallback
  }
};

/**
 * Submits a new student testimonial review to the backend.
 * @param {Object} data - Testimonial form values from the 'Share Your Story' modal.
 */
export const submitTestimonial = (data) => {
  return apiCall('/testimonials', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};
