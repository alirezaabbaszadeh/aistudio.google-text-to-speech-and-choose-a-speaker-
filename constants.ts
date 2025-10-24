
import { Voice, VoiceOption } from './types';

export const AVAILABLE_VOICES: Voice[] = [
  { id: VoiceOption.Kore, name: 'Kore', description: 'A clear, standard female voice.' },
  { id: VoiceOption.Puck, name: 'Puck', description: 'A friendly, upbeat male voice.' },
  { id: VoiceOption.Charon, name: 'Charon', description: 'A deep, authoritative male voice.' },
  { id: VoiceOption.Fenrir, name: 'Fenrir', description: 'A mature, resonant male voice.' },
  { id: VoiceOption.Zephyr, name: 'Zephyr', description: 'A soft, gentle female voice.' },
];

export const AUDIO_SAMPLE_RATE = 24000;
export const AUDIO_CHANNELS = 1;
