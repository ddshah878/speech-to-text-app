import React, { useState, useEffect } from 'react';
import './App.css';
import SpeechRecognition from './components/SpeechRecognition';
import LanguageSelector from './components/LanguageSelector';
import NotesList from './components/NotesList';
import ApiService from './services/apiService';

function App() {
  // State management
  const [notes, setNotes] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [error, setError] = useState('');
  const [interimText, setInterimText] = useState('');
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState(null);

  // Handle speech recognition results
  const handleTranscript = async (result) => {
    if (result.isFinal) {
      const noteData = {
        text: result.text.trim(),
        language: getLanguageName(selectedLanguage),
        confidence: Math.round(result.confidence || 85)
      };
      
      if (noteData.text) {
        setIsLoading(true);
        try {
          if (isBackendConnected) {
            const savedNote = await ApiService.createNote(noteData);
            setNotes(prevNotes => [savedNote, ...prevNotes]);
            await updateStats();
            console.log('📝 Note saved to backend:', savedNote.text);
          } else {
            const localNote = {
              id: Date.now().toString(),
              ...noteData,
              createdAt: new Date().toISOString()
            };
            setNotes(prevNotes => [localNote, ...prevNotes]);
            console.log('📝 Note saved locally:', localNote.text);
          }
        } catch (error) {
          console.error('❌ Failed to save note:', error);
          setError('Failed to save note. Saved locally instead.');
          
          const localNote = {
            id: Date.now().toString(),
            ...noteData,
            createdAt: new Date().toISOString()
          };
          setNotes(prevNotes => [localNote, ...prevNotes]);
        } finally {
          setIsLoading(false);
        }
      }
      
      setInterimText('');
    } else {
      setInterimText(result.text);
    }
  };

  // Handle speech recognition errors
  const handleError = (errorMessage) => {
    setError(errorMessage);
    setInterimText('');
    console.error('Speech recognition error:', errorMessage);
  };

  // Initialize speech recognition
  const { isListening, isSupported, startListening, stopListening } = SpeechRecognition({
    onTranscript: handleTranscript,
    onError: handleError,
    language: selectedLanguage
  });

  // Handle note deletion
  const handleDeleteNote = async (noteId) => {
    try {
      if (isBackendConnected) {
        await ApiService.deleteNote(noteId);
        await updateStats();
      }
      setNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
      console.log('🗑️ Note deleted:', noteId);
    } catch (error) {
      console.error('❌ Failed to delete note:', error);
      setError('Failed to delete note from server');
    }
  };

  // Handle note update
  const handleUpdateNote = async (noteId, updatedData) => {
    try {
      if (isBackendConnected) {
        const updatedNote = await ApiService.updateNote(noteId, updatedData);
        setNotes(prevNotes => 
          prevNotes.map(note => 
            note.id === noteId ? updatedNote : note
          )
        );
        await updateStats();
        console.log('✏️ Note updated:', noteId);
      } else {
        setNotes(prevNotes => 
          prevNotes.map(note => 
            note.id === noteId ? { ...note, ...updatedData } : note
          )
        );
      }
    } catch (error) {
      console.error('❌ Failed to update note:', error);
      setError('Failed to update note');
    }
  };

  // Update statistics
  const updateStats = async () => {
    try {
      if (isBackendConnected) {
        const statsData = await ApiService.getStats();
        setStats(statsData);
      }
    } catch (error) {
      console.error('❌ Failed to fetch stats:', error);
    }
  };

  // Get language display name
  const getLanguageName = (languageCode) => {
    const languageMap = {
      'en-US': 'English',
      'es-ES': 'Spanish',
      'fr-FR': 'French',
      'de-DE': 'German',
      'it-IT': 'Italian',
      'pt-BR': 'Portuguese',
      'ru-RU': 'Russian',
      'ja-JP': 'Japanese',
      'ko-KR': 'Korean',
      'zh-CN': 'Chinese',
      'hi-IN': 'Hindi',
      'ar-SA': 'Arabic'
    };
    return languageMap[languageCode] || 'English';
  };

  // Check backend connectivity and load notes on app start
  useEffect(() => {
    const checkBackendAndLoadNotes = async () => {
      try {
        await ApiService.healthCheck();
        setIsBackendConnected(true);
        console.log('✅ Backend connected');
        
        const existingNotes = await ApiService.getAllNotes();
        setNotes(existingNotes.reverse()); // Show newest first
        console.log(`📋 Loaded ${existingNotes.length} notes from backend`);
        
        await updateStats();
      } catch (error) {
        console.warn('⚠️ Backend not available, working in offline mode');
        setIsBackendConnected(false);
      }
    };
    
    checkBackendAndLoadNotes();
  }, []);

  // Clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎤 Multilingual Speech-to-Text Note Taker</h1>
        <p>Speak in any language and watch your words come to life!</p>
        
        {/* Status Bar */}
        <div className="status-bar">
          <span className={`status-indicator ${isBackendConnected ? 'connected' : 'offline'}`}>
            {isBackendConnected ? '🟢 Backend Connected' : '🔴 Offline Mode'}
          </span>
          {isLoading && <span className="loading">💾 Saving...</span>}
          {stats && (
            <span className="stats-indicator">
              📊 {stats.total} notes • {Math.round(stats.qualityPercentage)}% high quality
            </span>
          )}
        </div>

        {/* Error Messages */}
        {!isSupported && (
          <div className="error-message">
            ⚠️ Speech recognition not supported. Try Chrome or Edge.
          </div>
        )}
        
        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}

        {/* Language Selection */}
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
          disabled={isListening}
        />

        {/* Recording Controls */}
        <div className="recording-controls">
          <button 
            onClick={isListening ? stopListening : startListening}
            className={`mic-button ${isListening ? 'recording' : ''}`}
            disabled={!isSupported}
          >
            {isListening ? '⏹️ Stop Listening' : '🎤 Start Listening'}
          </button>
          
          {/* Live transcription display */}
          {isListening && (
            <div className="current-text">
              <p><strong>🎧 Listening in {getLanguageName(selectedLanguage)}...</strong></p>
              {interimText && (
                <p className="interim-text">"{interimText}"</p>
              )}
            </div>
          )}
        </div>

        {/* Notes List */}
        <NotesList
          notes={notes}
          onDeleteNote={handleDeleteNote}
          onUpdateNote={handleUpdateNote}
          isLoading={isLoading}
        />
      </header>
    </div>
  );
}

export default App;