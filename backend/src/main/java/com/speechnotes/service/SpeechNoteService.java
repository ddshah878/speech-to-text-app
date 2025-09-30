package com.speechnotes.service;

import com.speechnotes.model.SpeechNote;
import com.speechnotes.repository.SpeechNoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@Service
@Transactional
public class SpeechNoteService {
    
    @Autowired
    private SpeechNoteRepository repository;
    
    @Autowired
    private WebSocketService webSocketService;
    
    // Create a new speech note
    public SpeechNote createNote(SpeechNote note) {
        SpeechNote savedNote = repository.save(note);
        
        // Send real-time update via WebSocket
        webSocketService.broadcastNewNote(savedNote);
        
        return savedNote;
    }
    
    // Get all notes
    public List<SpeechNote> getAllNotes() {
        return repository.findAll();
    }
    
    // Get note by ID
    public Optional<SpeechNote> getNoteById(Long id) {
        return repository.findById(id);
    }
    
    // Update existing note
    public SpeechNote updateNote(Long id, SpeechNote updatedNote) {
        return repository.findById(id)
            .map(note -> {
                note.setText(updatedNote.getText());
                note.setLanguage(updatedNote.getLanguage());
                note.setConfidence(updatedNote.getConfidence());
                SpeechNote saved = repository.save(note);
                
                // Send real-time update
                webSocketService.broadcastNoteUpdate(saved);
                
                return saved;
            })
            .orElseThrow(() -> new RuntimeException("Note not found with id: " + id));
    }
    
    // Delete note
    public void deleteNote(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            
            // Send real-time update
            webSocketService.broadcastNoteDelete(id);
        } else {
            throw new RuntimeException("Note not found with id: " + id);
        }
    }
    
    // Search notes by text
    public List<SpeechNote> searchNotes(String searchText) {
        return repository.findByTextContaining(searchText);
    }
    
    // Get notes by language
    public List<SpeechNote> getNotesByLanguage(String language) {
        return repository.findByLanguage(language);
    }
    
    // Get high quality notes
    public List<SpeechNote> getHighQualityNotes() {
        return repository.findByConfidenceGreaterThanEqual(80.0);
    }
    
    // Get recent notes
    public List<SpeechNote> getRecentNotes(int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return repository.findByCreatedAtAfter(since);
    }
    
    // Get statistics
    public Map<String, Object> getStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        long totalNotes = repository.count();
        Long highQualityCount = repository.countHighQualityNotes();
        Double averageConfidence = repository.getAverageConfidence();
        List<Object[]> languageStats = repository.countNotesByLanguage();
        
        stats.put("total", totalNotes);
        stats.put("highQuality", highQualityCount != null ? highQualityCount : 0);
        stats.put("averageConfidence", averageConfidence != null ? Math.round(averageConfidence * 100.0) / 100.0 : 0.0);
        stats.put("qualityPercentage", totalNotes > 0 ? Math.round((double) highQualityCount / totalNotes * 100.0) : 0.0);
        
        // Language breakdown
        Map<String, Long> languages = new HashMap<>();
        for (Object[] row : languageStats) {
            languages.put((String) row[0], (Long) row[1]);
        }
        stats.put("languages", languages);
        
        return stats;
    }
}

