package com.speechnotes.repository;

import com.speechnotes.model.SpeechNote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SpeechNoteRepository extends JpaRepository<SpeechNote, Long> {
    
    // Find notes by language
    List<SpeechNote> findByLanguage(String language);
    
    // Find notes by confidence range
    List<SpeechNote> findByConfidenceGreaterThanEqual(Double confidence);
    
    // Find notes created after a certain date
    List<SpeechNote> findByCreatedAtAfter(LocalDateTime date);
    
    // Search notes by text content
    @Query("SELECT n FROM SpeechNote n WHERE LOWER(n.text) LIKE LOWER(CONCAT('%', :searchText, '%'))")
    List<SpeechNote> findByTextContaining(@Param("searchText") String searchText);
    
    // Get notes count by language
    @Query("SELECT n.language, COUNT(n) FROM SpeechNote n GROUP BY n.language")
    List<Object[]> countNotesByLanguage();
    
    // Get high quality notes count
    @Query("SELECT COUNT(n) FROM SpeechNote n WHERE n.confidence >= 80.0")
    Long countHighQualityNotes();
    
    // Get average confidence
    @Query("SELECT AVG(n.confidence) FROM SpeechNote n")
    Double getAverageConfidence();
}

