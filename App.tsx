
import React, { useState, useRef, useCallback } from 'react';
import { VoiceOption } from './types';
import { AVAILABLE_VOICES, AUDIO_SAMPLE_RATE, AUDIO_CHANNELS } from './constants';
import { generateSpeech } from './services/geminiService';
import { decode, decodeAudioData } from './utils/audioUtils';

const SpeakerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.879 9.879a3 3 0 010 4.242m12.728 0a3 3 0 010-4.242M12 15a3 3 0 110-6 3 3 0 010 6z" />
    </svg>
);

const LoaderIcon = () => (
    <svg className="animate-spin h-5 w-5 mr-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


export default function App() {
  const [text, setText] = useState<string>("Hello, world! Welcome to the Gemini Text-to-Speech experience.");
  const [selectedVoice, setSelectedVoice] = useState<VoiceOption>(VoiceOption.Kore);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const handleGenerateSpeech = useCallback(async () => {
    if (!text.trim()) {
      setError("Please enter some text to generate speech.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const base64Audio = await generateSpeech(text, selectedVoice);

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
          sampleRate: AUDIO_SAMPLE_RATE,
        });
      }
      
      const audioContext = audioContextRef.current;
      await audioContext.resume();

      const decodedData = decode(base64Audio);
      const audioBuffer = await decodeAudioData(decodedData, audioContext, AUDIO_SAMPLE_RATE, AUDIO_CHANNELS);
      
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.start();

    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [text, selectedVoice]);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 border border-slate-700">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-sky-400">Gemini Voice TTS</h1>
            <p className="text-slate-400 mt-2">
              Transform your text into lifelike speech. Note: This uses pre-built voices, not your own.
            </p>
          </div>

          <div className="space-y-4">
            <label htmlFor="text-input" className="block text-sm font-medium text-slate-300">
              Enter Text
            </label>
            <textarea
              id="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type anything you want to hear..."
              className="w-full h-36 p-4 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200 resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-1/2">
               <label htmlFor="voice-select" className="block text-sm font-medium text-slate-300 mb-2">
                Select a Voice
              </label>
              <select
                id="voice-select"
                value={selectedVoice}
                onChange={(e) => setSelectedVoice(e.target.value as VoiceOption)}
                className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200"
              >
                {AVAILABLE_VOICES.map((voice) => (
                  <option key={voice.id} value={voice.id}>
                    {voice.name} - {voice.description}
                  </option>
                ))}
              </select>
            </div>
            <div className="w-full sm:w-1/2 self-end">
              <button
                onClick={handleGenerateSpeech}
                disabled={isLoading}
                className="w-full flex items-center justify-center p-3 bg-sky-600 hover:bg-sky-500 disabled:bg-sky-800 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <LoaderIcon />
                    Generating...
                  </>
                ) : (
                  <>
                    <SpeakerIcon />
                    Generate Speech
                  </>
                )}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
              <p>{error}</p>
            </div>
          )}

        </div>
        <footer className="text-center mt-6 text-slate-500 text-sm">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
}
