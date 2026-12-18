const BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'}/support`;

const getHeaders = () => {
  const token = localStorage.getItem('bnx_auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = 'API request failed';
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      errorMessage = await response.text();
    }
    throw new Error(errorMessage);
  }
  return response.json();
};

export const supportService = {
  getFaqs: async () => {
    const response = await fetch(`${BASE_URL}/faqs`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  createTicket: async (data) => {
    const response = await fetch(`${BASE_URL}/tickets`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getTickets: async () => {
    const response = await fetch(`${BASE_URL}/tickets`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  getAllTickets: async (params = {}) => {
    const url = new URL(`${BASE_URL}/admin/tickets`);
    Object.entries(params).forEach(([key, value]) => {
      if (value && value !== 'all') {
        url.searchParams.append(key, value);
      }
    });
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  updateTicketStatus: async (id, status) => {
    const response = await fetch(`${BASE_URL}/admin/tickets/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },
};
