// API Service - Handles communication between React frontend and Spring Boot backend

const API_BASE_URL = 'http://localhost:8080/api'; // Spring Boot server URL

class ApiService {
  
  // GET all notes from backend
  static async getAllNotes() {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const notes = await response.json();
      console.log('📋 Fetched notes from backend:', notes.length);
      return notes;
    } catch (error) {
      console.error('❌ Error fetching notes:', error);
      throw error;
    }
  }

  // POST - Create a new note in backend
  static async createNote(noteData) {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const savedNote = await response.json();
      console.log('📝 Note saved to backend:', savedNote.id);
      return savedNote;
    } catch (error) {
      console.error('❌ Error saving note:', error);
      throw error;
    }
  }

  // PUT - Update an existing note
  static async updateNote(noteId, noteData) {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${noteId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const updatedNote = await response.json();
      console.log('✏️ Note updated in backend:', noteId);
      return updatedNote;
    } catch (error) {
      console.error('❌ Error updating note:', error);
      throw error;
    }
  }

  // DELETE - Remove a note from backend
  static async deleteNote(noteId) {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${noteId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      console.log('🗑️ Note deleted from backend:', noteId);
      return true;
    } catch (error) {
      console.error('❌ Error deleting note:', error);
      throw error;
    }
  }

  // GET - Get statistics from backend
  static async getStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/stats`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const stats = await response.json();
      console.log('📊 Stats from backend:', stats);
      return stats;
    } catch (error) {
      console.error('❌ Error fetching stats:', error);
      throw error;
    }
  }

  // Health check - Test if backend is running
  static async healthCheck() {
    try {
      const response = await fetch('http://localhost:8080/health', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const health = await response.json();
      console.log('💚 Backend health check:', health.status);
      return health;
    } catch (error) {
      console.error('❤️ Backend health check failed:', error);
      throw error;
    }
  }
}

export default ApiService;
