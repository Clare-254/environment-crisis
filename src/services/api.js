// API service for connecting to Django backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

class ApiService {
  // Events API
  async getEvents() {
    try {
      const response = await fetch(`${API_BASE_URL}/events/`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  async getEvent(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}/`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching event:', error);
      throw error;
    }
  }

  async createEvent(eventData) {
    try {
      const response = await fetch(`${API_BASE_URL}/events/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  }

  async updateEvent(id, eventData) {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating event:', error);
      throw error;
    }
  }

  async deleteEvent(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}/`, {
        method: 'DELETE',
      });
      return response;
    } catch (error) {
      console.error('Error deleting event:', error);
      throw error;
    }
  }

  // Media API
  async getMedia(eventId = null) {
    try {
      const url = eventId ? `${API_BASE_URL}/media/?event_id=${eventId}` : `${API_BASE_URL}/media/`;
      const response = await fetch(url);
      return await response.json();
    } catch (error) {
      console.error('Error fetching media:', error);
      throw error;
    }
  }

  async uploadMedia(mediaData) {
    try {
      const formData = new FormData();
      Object.keys(mediaData).forEach(key => {
        formData.append(key, mediaData[key]);
      });

      const response = await fetch(`${API_BASE_URL}/media/`, {
        method: 'POST',
        body: formData,
      });
      return await response.json();
    } catch (error) {
      console.error('Error uploading media:', error);
      throw error;
    }
  }

  // Categories API
  async getCategories() {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  // Search API
  async searchEvents(query) {
    try {
      const response = await fetch(`${API_BASE_URL}/events/search/?q=${encodeURIComponent(query)}`);
      return await response.json();
    } catch (error) {
      console.error('Error searching events:', error);
      throw error;
    }
  }

  // Analytics API
  async getEventStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/events/stats/`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching event stats:', error);
      throw error;
    }
  }
}

export default new ApiService();
