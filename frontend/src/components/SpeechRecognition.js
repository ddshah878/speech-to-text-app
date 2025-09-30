// Real Speech Recognition Component using Web Speech API
import { useState, useEffect, useRef } from 'react';

const SpeechRecognition = ({ onTranscript, onError, language = 'en-US' }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      
      // Create speech recognition instance
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      
      // Configure recognition settings
      recognition.continuous = true;        // Keep listening until stopped
      recognition.interimResults = true;    // Get results while speaking
      recognition.lang = language;          // Set selected language
      
      // Handle speech recognition results
      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        // Process all results
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          const confidence = event.results[i][0].confidence;
          
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        // Send transcript to parent component
        if (finalTranscript) {
          onTranscript({
            text: finalTranscript,
            confidence: event.results[event.results.length - 1][0].confidence * 100,
            isFinal: true
          });
        } else if (interimTranscript) {
          onTranscript({
            text: interimTranscript,
            confidence: 0,
            isFinal: false
          });
        }
      };
      
      // Handle errors
      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        onError(`Speech recognition error: ${event.error}`);
      };
      
      // Handle end of recognition
      recognition.onend = () => {
        setIsListening(false);
        console.log('Speech recognition ended');
      };
      
    } else {
      console.warn('Speech recognition not supported in this browser');
      onError('Speech recognition not supported in this browser');
    }
    
    // Cleanup
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript, onError, language]);

  const startListening = () => {
    if (recognitionRef.current && isSupported) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        console.log('🎤 Started listening...');
      } catch (error) {
        console.error('Error starting recognition:', error);
        onError('Failed to start speech recognition');
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      console.log('⏹️ Stopped listening');
    }
  };

  return {
    isListening,
    isSupported,
    startListening,
    stopListening
  };
};

export default SpeechRecognition;
