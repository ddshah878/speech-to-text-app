package com.speechnotes.controller;

import com.speechnotes.service.WebSocketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
public class WebSocketController {
    
    @Autowired
    private WebSocketService webSocketService;
    
    // Handle live transcription from clients
    @MessageMapping("/live-transcription")
    @SendTo("/topic/live-transcription")
    public Map<String, Object> handleLiveTranscription(@Payload Map<String, Object> message, SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        String text = (String) message.get("text");
        Boolean isFinal = (Boolean) message.get("isFinal");
        
        // Broadcast to all other clients
        webSocketService.broadcastLiveTranscription(sessionId, text, isFinal != null ? isFinal : false);
        
        return message;
    }
    
    // Handle client connection
    @MessageMapping("/connect")
    public void handleConnect(SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        System.out.println("🔗 Client connected: " + sessionId);
    }
    
    // Handle client disconnection
    @MessageMapping("/disconnect")
    public void handleDisconnect(SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        System.out.println("🔌 Client disconnected: " + sessionId);
    }
}

