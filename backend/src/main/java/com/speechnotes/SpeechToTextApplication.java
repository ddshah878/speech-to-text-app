package com.speechnotes;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SpeechToTextApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(SpeechToTextApplication.class, args);
        System.out.println("\n🎤 Speech-to-Text Backend Started Successfully!");
        System.out.println("📡 API available at: http://localhost:8080");
        System.out.println("🗄️ H2 Database Console: http://localhost:8080/h2-console");
        System.out.println("🔗 WebSocket endpoint: ws://localhost:8080/ws");
    }
}
