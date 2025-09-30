package com.speechnotes.controller;

import com.speechnotes.model.SpeechNote;
import com.speechnotes.service.SpeechNoteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class SpeechNoteController {
    
    @Autowired
    private SpeechNoteService speechNoteService;
    
    // Get all notes
    @GetMapping
    public ResponseEntity<List<SpeechNote>> getAllNotes() {
        List<SpeechNote> notes = speechNoteService.getAllNotes();
        return ResponseEntity.ok(notes);
    }
    
    // Create new note
    @PostMapping
    public ResponseEntity<SpeechNote> createNote(@Valid @RequestBody SpeechNote note) {
        SpeechNote savedNote = speechNoteService.createNote(note);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedNote);
    }
    
    // Get note by ID
    @GetMapping("/{id}")
    public ResponseEntity<SpeechNote> getNoteById(@PathVariable Long id) {
        return speechNoteService.getNoteById(id)
            .map(note -> ResponseEntity.ok(note))
            .orElse(ResponseEntity.notFound().build());
    }
    
    // Update note
    @PutMapping("/{id}")
    public ResponseEntity<SpeechNote> updateNote(@PathVariable Long id, @Valid @RequestBody SpeechNote note) {
        try {
            SpeechNote updatedNote = speechNoteService.updateNote(id, note);
            return ResponseEntity.ok(updatedNote);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    // Delete note
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        try {
            speechNoteService.deleteNote(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    // Search notes
    @GetMapping("/search")
    public ResponseEntity<List<SpeechNote>> searchNotes(@RequestParam String q) {
        List<SpeechNote> notes = speechNoteService.searchNotes(q);
        return ResponseEntity.ok(notes);
    }
    
    // Get notes by language
    @GetMapping("/language/{language}")
    public ResponseEntity<List<SpeechNote>> getNotesByLanguage(@PathVariable String language) {
        List<SpeechNote> notes = speechNoteService.getNotesByLanguage(language);
        return ResponseEntity.ok(notes);
    }
    
    // Get high quality notes
    @GetMapping("/high-quality")
    public ResponseEntity<List<SpeechNote>> getHighQualityNotes() {
        List<SpeechNote> notes = speechNoteService.getHighQualityNotes();
        return ResponseEntity.ok(notes);
    }
    
    // Get recent notes
    @GetMapping("/recent")
    public ResponseEntity<List<SpeechNote>> getRecentNotes(@RequestParam(defaultValue = "24") int hours) {
        List<SpeechNote> notes = speechNoteService.getRecentNotes(hours);
        return ResponseEntity.ok(notes);
    }
    
    // Get statistics
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStatistics() {
        Map<String, Object> stats = speechNoteService.getStatistics();
        return ResponseEntity.ok(stats);
    }
}

