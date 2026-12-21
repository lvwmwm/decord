// Module ID: 12253
// Function ID: 12254
// Name: MobileVoiceMessagePlaybackSpeedExperiment
// Dependencies: [1455, 2]

// Module 12253 (MobileVoiceMessagePlaybackSpeedExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-mobile-voice-message-playback-speed", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/voice_messages/experiments/MobileVoiceMessagePlaybackSpeedExperiment.tsx");

export const MobileVoiceMessagePlaybackSpeedExperiment = apexExperiment;
