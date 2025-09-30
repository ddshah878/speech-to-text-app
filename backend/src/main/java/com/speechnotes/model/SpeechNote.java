package com.speechnotes.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import java.time.LocalDateTime;

@Entity
@Table(name = "speech_notes")
public class SpeechNote {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Text cannot be empty")
    @Column(columnDefinition = "TEXT")
    private String text;
    
    @NotBlank(message = "Language cannot be empty")
    private String language;
    
    @NotNull(message = "Confidence cannot be null")
    @Min(value = 0, message = "Confidence must be at least 0")
    @Max(value = 100, message = "Confidence cannot exceed 100")
    private Double confidence;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Constructors
    public SpeechNote() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    public SpeechNote(String text, String language, Double confidence) {
        this();
        this.text = text;
        this.language = language;
        this.confidence = confidence;
    }
    
    // JPA lifecycle methods
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
    
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    
    public Double getConfidence() { return confidence; }
    public void setConfidence(Double confidence) { this.confidence = confidence; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    // Business methods
    public boolean isHighQuality() {
        return confidence != null && confidence >= 80.0;
    }
    
    @Override
    public String toString() {
        return String.format("SpeechNote[id=%d, text='%s', language='%s', confidence=%.1f%%, created=%s]",
                id, text, language, confidence, createdAt);
    }
}
