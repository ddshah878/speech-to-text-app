import React, { useState } from 'react';
import './NotesList.css';

const NotesList = ({ notes, onDeleteNote, onUpdateNote, isLoading }) => {
  const [editingNote, setEditingNote] = useState(null);
  const [editText, setEditText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleEditStart = (note) => {
    setEditingNote(note.id);
    setEditText(note.text);
  };

  const handleEditSave = async (noteId) => {
    if (editText.trim()) {
      await onUpdateNote(noteId, { text: editText.trim() });
    }
    setEditingNote(null);
    setEditText('');
  };

  const handleEditCancel = () => {
    setEditingNote(null);
    setEditText('');
  };

  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.language.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatTimestamp = (timestamp) => {
    try {
      return new Date(timestamp).toLocaleString();
    } catch {
      return timestamp;
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return '#2ecc71';
    if (confidence >= 70) return '#f39c12';
    return '#e74c3c';
  };

  if (isLoading) {
    return <div className="notes-loading">Loading notes...</div>;
  }

  return (
    <div className="notes-container">
      <div className="notes-header">
        <h2>📝 Your Notes ({notes.length})</h2>
        
        {notes.length > 0 && (
          <div className="search-container">
            <input
              type="text"
              placeholder="🔍 Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        )}
      </div>

      {filteredNotes.length === 0 ? (
        <div className="no-notes">
          {searchTerm ? 
            `No notes found matching "${searchTerm}"` : 
            'No notes yet. Start recording to create your first note!'
          }
        </div>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map(note => (
            <div key={note.id} className="note-card">
              <div className="note-header">
                <div className="note-meta">
                  <span className="language-tag">{note.language}</span>
                  <span 
                    className="confidence-tag"
                    style={{ backgroundColor: getConfidenceColor(note.confidence) }}
                  >
                    {Math.round(note.confidence)}% confidence
                  </span>
                </div>
                
                <div className="note-actions">
                  <button 
                    onClick={() => handleEditStart(note)}
                    className="edit-btn"
                    title="Edit note"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => onDeleteNote(note.id)}
                    className="delete-btn"
                    title="Delete note"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className="note-content">
                {editingNote === note.id ? (
                  <div className="edit-container">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-textarea"
                      autoFocus
                    />
                    <div className="edit-actions">
                      <button 
                        onClick={() => handleEditSave(note.id)}
                        className="save-btn"
                      >
                        💾 Save
                      </button>
                      <button 
                        onClick={handleEditCancel}
                        className="cancel-btn"
                      >
                        ❌ Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="note-text">{note.text}</p>
                )}
              </div>

              <div className="note-footer">
                <span className="timestamp">
                  🕐 {formatTimestamp(note.createdAt || note.timestamp)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesList;



