package com.speechnotes.service;

import com.speechnotes.model.SpeechNote;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class WebSocketService {
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    // Broadcast new note to all connected clients
    public void broadcastNewNote(SpeechNote note) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("type", "NEW_NOTE");
            message.put("data", note);
            
            messagingTemplate.convertAndSend("/topic/notes", message);
            System.out.println("📡 Broadcasted new note: " + note.getId());
        } catch (Exception e) {
            System.err.println("Error broadcasting new note: " + e.getMessage());
        }
    }
    
    // Broadcast note update
    public void broadcastNoteUpdate(SpeechNote note) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("type", "NOTE_UPDATED");
            message.put("data", note);
            
            messagingTemplate.convertAndSend("/topic/notes", message);
            System.out.println("📡 Broadcasted note update: " + note.getId());
        } catch (Exception e) {
            System.err.println("Error broadcasting note update: " + e.getMessage());
        }
    }
    
    // Broadcast note deletion
    public void broadcastNoteDelete(Long noteId) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("type", "NOTE_DELETED");
            message.put("data", Map.of("id", noteId));
            
            messagingTemplate.convertAndSend("/topic/notes", message);
            System.out.println("📡 Broadcasted note deletion: " + noteId);
        } catch (Exception e) {
            System.err.println("Error broadcasting note deletion: " + e.getMessage());
        }
    }
    
    // Broadcast live transcription (real-time speech)
    public void broadcastLiveTranscription(String userId, String text, boolean isFinal) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("type", "LIVE_TRANSCRIPTION");
            message.put("data", Map.of(
                "userId", userId,
                "text", text,
                "isFinal", isFinal,
                "timestamp", System.currentTimeMillis()
            ));
            
            messagingTemplate.convertAndSend("/topic/live-transcription", message);
        } catch (Exception e) {
            System.err.println("Error broadcasting live transcription: " + e.getMessage());
        }
    }
    
    // Broadcast statistics update
    public void broadcastStatsUpdate(Map<String, Object> stats) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("type", "STATS_UPDATE");
            message.put("data", stats);
            
            messagingTemplate.convertAndSend("/topic/stats", message);
            System.out.println("📡 Broadcasted stats update");
        } catch (Exception e) {
            System.err.println("Error broadcasting stats update: " + e.getMessage());
        }
    }
}

