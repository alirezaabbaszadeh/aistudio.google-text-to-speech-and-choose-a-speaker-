
export enum VoiceOption {
  Kore = 'Kore',
  Puck = 'Puck',
  Charon = 'Charon',
  Fenrir = 'Fenrir',
  Zephyr = 'Zephyr',
}

export interface Voice {
  id: VoiceOption;
  name: string;
  description: string;
}
